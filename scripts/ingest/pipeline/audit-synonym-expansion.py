#!/usr/bin/env python3
"""Create sense-scoped synonym suggestions from MCR (Spanish) and OEWN (English).

This is a review generator, not an importer. It only proposes additional lemmas
from a source synset that contains the headword and at least one of the entry's
existing synonyms. Tied senses are narrowed to words shared by every top-scoring
synset. Review the output before editing dictionary content.

Downloads expected under scripts/download/:
  omw-1.4.zip                         (MCR Spanish WordNet 3.0 component)
  english-wordnet-2025.xml.gz         (Open English WordNet 2025)

Usage: python scripts/ingest/pipeline/audit-synonym-expansion.py [--out path]
"""
from __future__ import annotations

import argparse
import gzip
import json
import re
import subprocess
import sys
import unicodedata
import xml.etree.ElementTree as ET
import zipfile
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DOWNLOADS = ROOT / "scripts" / "download"
DEFAULT_OUT = ROOT / "scripts" / "ingest" / "wip" / "synonym-expansion-candidates.json"
STOP = set("a an and as at be by for from in into is it of on or that the to was were with".split())


def norm(value: str) -> str:
    value = unicodedata.normalize("NFD", str(value or ""))
    value = "".join(ch for ch in value if unicodedata.category(ch) != "Mn")
    value = value.casefold().replace("_", " ")
    value = re.sub(r"[^\w\s-]", " ", value, flags=re.UNICODE)
    return re.sub(r"\s+", " ", value).strip()


def source_group(lemmas: list[str], gloss: str = "") -> dict:
    clean = sorted({lemma.strip() for lemma in lemmas if lemma and lemma.strip()}, key=str.casefold)
    return {"lemmas": clean, "gloss": gloss}


def spanish_groups() -> dict[str, dict]:
    archive = DOWNLOADS / "omw-1.4.zip"
    groups: dict[str, list[str]] = defaultdict(list)
    with zipfile.ZipFile(archive) as zf:
        text = zf.read("omw-1.4/mcr/wn-data-spa.tab").decode("utf-8")
    for line in text.splitlines():
        if not line or line.startswith("#"):
            continue
        parts = line.split("\t")
        if len(parts) >= 3 and parts[1] == "lemma":
            groups[parts[0]].append(parts[2])
    return {synset: source_group(lemmas) for synset, lemmas in groups.items()}


def english_groups() -> dict[str, dict]:
    archive = DOWNLOADS / "english-wordnet-2025.xml.gz"
    root = ET.parse(gzip.open(archive, "rb")).getroot()
    lexicon = next(node for node in root if node.tag.endswith("Lexicon"))
    groups: dict[str, list[str]] = defaultdict(list)
    glosses: dict[str, str] = {}
    for node in lexicon:
        if node.tag.endswith("LexicalEntry"):
            lemma_node = next((c for c in node if c.tag.endswith("Lemma")), None)
            if lemma_node is None:
                continue
            lemma = lemma_node.attrib.get("writtenForm", "")
            for sense in node:
                if sense.tag.endswith("Sense") and sense.attrib.get("synset"):
                    groups[sense.attrib["synset"]].append(lemma)
        elif node.tag.endswith("Synset"):
            definition = next((c.text or "" for c in node if c.tag.endswith("Definition")), "")
            glosses[node.attrib["id"]] = definition
    return {
        synset: source_group(lemmas, glosses.get(synset, ""))
        for synset, lemmas in groups.items()
    }


def load_dictionaries() -> dict[str, list[dict]]:
    js = r"""
const fs=require('fs'),path=require('path'),vm=require('vm');
const ctx={SinonimiaDictionary:{defineIndex(language,number,rows){
  (this.rows[language] ||= []).push(...rows);
},rows:{}}};
ctx.globalThis=ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('assets/js/dictionary-data.js','utf8'),ctx);
for(const lang of ['es','en']) for(const shard of ctx.SINONIMIA_DICTIONARY_DATA.languages[lang].index){
  vm.runInContext(fs.readFileSync(path.resolve(shard.file),'utf8'),ctx,{filename:shard.file});
}
const out={};
for (const lang of ['es','en']) {
  const decisions=JSON.parse(fs.readFileSync(`scripts/ingest/pipeline/decisions/synonym-additions-${lang}.json`,'utf8'));
  const additions=new Map();
  for(const d of decisions) additions.set(d.entry,[...(additions.get(d.entry)||[]),...(d.add||[])]);
  out[lang]=(ctx.SinonimiaDictionary.rows[lang]||[]).map(row=>({
  // Hidden aliases are accepted synonym routes. Count them as existing seeds
  // and do not propose them again just because they are not displayed.
  id:row[0], word:row[1], definition:row[2],
  synonyms:[...(row[3]||[]), ...(row[7]||[]), ...(additions.get(row[0])||[])],
  exampleSynonym:''
  }));
}
process.stdout.write(JSON.stringify(out));
"""
    result = subprocess.run(["node", "-e", js], cwd=ROOT, check=True, capture_output=True,
                            text=True, encoding="utf-8")
    return json.loads(result.stdout)


def index_groups(groups: dict[str, dict]) -> dict[str, set[str]]:
    index: dict[str, set[str]] = defaultdict(set)
    for synset, data in groups.items():
        for lemma in data["lemmas"]:
            index[norm(lemma)].add(synset)
    return index


def definition_overlap(definition: str, gloss: str) -> float:
    tokens = lambda text: {
        token for token in re.findall(r"[\w-]+", norm(text))
        if len(token) >= 4 and token not in STOP
    }
    left, right = tokens(definition), tokens(gloss)
    return round(len(left & right) / len(left | right), 3) if left and right else 0.0


def load_exclusions(lang: str) -> dict[tuple[str, str], dict]:
    path = ROOT / "scripts" / "ingest" / "pipeline" / "decisions" / f"synonym-exclusions-{lang}.json"
    if not path.is_file():
        return {}
    decisions = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(decisions, list):
        raise ValueError(f"{path}: expected a JSON array")
    exclusions = {}
    for decision in decisions:
        if (not isinstance(decision, dict) or not decision.get("entry") or
                not decision.get("candidate") or not str(decision.get("reason", "")).strip()):
            raise ValueError(f"{path}: every exclusion requires entry, candidate, and reason")
        key = (str(decision["entry"]), norm(decision["candidate"]))
        if key in exclusions:
            raise ValueError(f"{path}: duplicate exclusion for {key[0]}/{key[1]}")
        exclusions[key] = decision
    return exclusions


def review_language(lang: str, entries: list[dict], groups: dict[str, dict]) -> tuple[list[dict], dict]:
    by_lemma = index_groups(groups)
    headwords: dict[str, list[str]] = defaultdict(list)
    existing: dict[str, set[str]] = {}
    established_synonyms = {norm(synonym) for entry in entries for synonym in entry["synonyms"]}
    for entry in entries:
        headwords[norm(entry["word"])].append(entry["id"])
        existing[entry["id"]] = {norm(x) for x in entry["synonyms"]}

    proposals: list[dict] = []
    stats = {"entryCount": len(entries), "entriesWithHeadwordInSource": 0,
             "entriesWithSenseSeed": 0, "entriesWithCandidates": 0,
             "candidateCount": 0, "headwordCollisions": 0}
    for entry in entries:
        word_key = norm(entry["word"])
        head_senses = by_lemma.get(word_key, set())
        if not head_senses:
            continue
        stats["entriesWithHeadwordInSource"] += 1
        seeds = {norm(s) for s in entry["synonyms"] if norm(s)}
        example_seed = norm(entry.get("exampleSynonym", ""))
        if example_seed:
            seeds.add(example_seed)
        scores: dict[str, set[str]] = {}
        for seed in seeds:
            for synset in head_senses & by_lemma.get(seed, set()):
                scores.setdefault(synset, set()).add(seed)
        if not scores:
            continue
        stats["entriesWithSenseSeed"] += 1
        best = max(len(matched) for matched in scores.values())
        selected = [synset for synset, matched in scores.items() if len(matched) == best]
        candidate_sets = []
        for synset in selected:
            candidate_sets.append({norm(lemma): lemma for lemma in groups[synset]["lemmas"]
                                   if norm(lemma) != word_key and norm(lemma) not in existing[entry["id"]]})
        shared = set.intersection(*(set(c) for c in candidate_sets)) if candidate_sets else set()
        if len(selected) > 1:
            candidates = [(key, candidate_sets[0][key]) for key in sorted(shared)]
        else:
            candidates = [(key, candidate_sets[0][key]) for key in sorted(candidate_sets[0])]
        if not candidates:
            continue
        stats["entriesWithCandidates"] += 1
        seed_ids = sorted({seed for synset in selected for seed in scores[synset]})
        for key, display in candidates:
            collisions = headwords.get(key, [])
            collision_ids = [cid for cid in collisions if cid != entry["id"]]
            if collision_ids:
                stats["headwordCollisions"] += 1
            source_synsets = [s for s in selected if key in {norm(x) for x in groups[s]["lemmas"]}]
            glosses = sorted({groups[s]["gloss"] for s in source_synsets if groups[s]["gloss"]})
            proposals.append({
                "language": lang, "entryId": entry["id"], "word": entry["word"],
                "definition": entry["definition"], "matchedExistingSynonyms": seed_ids,
                "candidate": display, "sourceSynsets": source_synsets,
                "sourceGlosses": glosses,
                "definitionGlossOverlap": max((definition_overlap(entry["definition"], g) for g in glosses), default=None),
                "existingHeadwordCollisionIds": collision_ids,
                "alreadyUsedAsSynonymElsewhere": key in established_synonyms,
            })
    exclusions = load_exclusions(lang)
    raw_candidate_count = len(proposals)
    kept = [proposal for proposal in proposals
            if (proposal["entryId"], norm(proposal["candidate"])) not in exclusions]
    matched_exclusions = raw_candidate_count - len(kept)
    stats["rawCandidateCount"] = raw_candidate_count
    stats["reviewedExclusionCount"] = len(exclusions)
    stats["matchedReviewedExclusionCount"] = matched_exclusions
    stats["pendingCandidateCount"] = len(kept)
    stats["candidateCount"] = raw_candidate_count
    return kept, stats


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", default=str(DEFAULT_OUT))
    args = parser.parse_args()
    for filename in ("omw-1.4.zip", "english-wordnet-2025.xml.gz"):
        if not (DOWNLOADS / filename).is_file():
            parser.error(f"missing {DOWNLOADS / filename}; see script header for source URL")
    dictionaries = load_dictionaries()
    proposals = []
    summaries = {}
    for lang, loader in (("es", spanish_groups), ("en", english_groups)):
        data, stats = review_language(lang, dictionaries[lang], loader())
        proposals.extend(data)
        summaries[lang] = stats
    output = {"method": "same-synset plus at least one existing synonym seed; explicit exclusions are omitted",
              "summaries": summaries, "candidates": proposals}
    destination = Path(args.out).resolve()
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"out": str(destination), "summaries": summaries}, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (OSError, KeyError, ET.ParseError, zipfile.BadZipFile, subprocess.CalledProcessError, json.JSONDecodeError) as exc:
        print(f"audit-synonym-expansion: {exc}", file=sys.stderr)
        raise SystemExit(1)
