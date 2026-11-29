#!/usr/bin/env python3
"""Find rejected words that could route to an existing entry as search aliases.

Candidates must share a WordNet synset with the headword and at least one
existing synonym, match a rejected word, avoid headword collisions, and have a
single destination entry. This writes a review report; it never edits the
dictionary or approves aliases.
"""
from __future__ import annotations

import argparse
import json
import re
import runpy
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
BASE_AUDIT = ROOT / "scripts" / "ingest" / "pipeline" / "audit-synonym-expansion.py"
DEFAULT_OUT = ROOT / "scripts" / "ingest" / "wip" / "rejected-search-alias-candidates.json"


def norm(value: str) -> str:
    value = unicodedata.normalize("NFD", str(value or ""))
    value = "".join(ch for ch in value if unicodedata.category(ch) != "Mn")
    value = value.casefold().replace("_", " ")
    value = re.sub(r"[^\w\s-]", " ", value, flags=re.UNICODE)
    return re.sub(r"\s+", " ", value).strip()


def review_language(lang: str, audit: dict, entries: list[dict], groups: dict) -> tuple[list[dict], dict]:
    rejected_file = ROOT / "scripts" / "ingest" / "pipeline" / "filters" / f"rejected-words-{lang}.txt"
    rejected_lines = [line.strip() for line in rejected_file.read_text(encoding="utf-8").splitlines() if line.strip()]
    rejected_forms: dict[str, set[str]] = defaultdict(set)
    for form in rejected_lines:
        rejected_forms[norm(form)].add(form)

    proposals, source_stats = audit["review_language"](lang, entries, groups)
    matched: dict[str, list[dict]] = defaultdict(list)
    for proposal in proposals:
        key = norm(proposal["candidate"])
        if key in rejected_forms:
            candidate = dict(proposal)
            candidate["rejectedForms"] = sorted(rejected_forms[key], key=str.casefold)
            matched[key].append(candidate)

    eligible = []
    ambiguous = []
    blocked = {"headwordCollision": 0, "alreadySynonymElsewhere": 0}
    for key, options in sorted(matched.items()):
        destinations = {option["entryId"] for option in options}
        if len(destinations) != 1:
            ambiguous.append({"rejectedForms": sorted(rejected_forms[key], key=str.casefold),
                              "destinations": sorted(destinations), "candidates": options})
            continue
        option = options[0]
        if option["existingHeadwordCollisionIds"]:
            blocked["headwordCollision"] += 1
            continue
        if option["alreadyUsedAsSynonymElsewhere"]:
            blocked["alreadySynonymElsewhere"] += 1
            continue
        eligible.append(option)

    summary = {
        "rejectedWordCount": len(rejected_forms),
        "synsetExpansionCandidateCount": len(proposals),
        "rejectedWordsMatchingCandidates": len(matched),
        "uniqueDestinationCandidates": len(eligible),
        "ambiguousDestinations": len(ambiguous),
        "blocked": blocked,
        "sourceAudit": source_stats,
    }
    return eligible, {"summary": summary, "ambiguous": ambiguous}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("lang", choices=("es", "en", "all"), nargs="?", default="all")
    parser.add_argument("--out", default=str(DEFAULT_OUT))
    args = parser.parse_args()

    for filename in ("omw-1.4.zip", "english-wordnet-2025.xml.gz"):
        if not (ROOT / "scripts" / "download" / filename).is_file():
            parser.error(f"missing scripts/download/{filename}; see audit-synonym-expansion.py")

    audit = runpy.run_path(str(BASE_AUDIT))
    selected = ("es", "en") if args.lang == "all" else (args.lang,)
    entries_by_lang = audit["load_dictionaries"]()
    results = {}
    candidates = []
    loaders = {"es": audit["spanish_groups"], "en": audit["english_groups"]}
    for lang in selected:
        entries = entries_by_lang[lang]
        data, details = review_language(lang, audit, entries, loaders[lang]())
        candidates.extend({"language": lang, **candidate} for candidate in data)
        results[lang] = details

    destination = Path(args.out).resolve()
    destination.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "method": "rejected word + headword and existing-synonym shared synset; unique destination; manual review required",
        "results": results,
        "candidates": candidates,
    }
    destination.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"out": str(destination), "summaries": {
        lang: details["summary"] for lang, details in results.items()
    }}, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, KeyError, ValueError, json.JSONDecodeError) as exc:
        import sys
        print(f"audit-rejected-search-aliases: {exc}", file=sys.stderr)
        raise SystemExit(1)
