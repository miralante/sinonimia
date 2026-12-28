# Contributing to Sinonimia

> 🌐 **Other languages:** [Español](CONTRIBUTING.es.md)
>
> **Part of the [Miralante](https://apptonomia.uk) suite** —
> Sinonimia is one of eight sibling projects (Apptonomia, Calculia,
> Ludia, Memofun, Okeymoney, Routime, Sinonimia, Teclatlon) that share the
> same workflow, the same accessibility rules and the same code of
> conduct. This repo ships **Sinonimia** itself.

Thanks for your interest in contributing. This guide covers the GitHub
workflow we follow across the suite, the project roles, and the small
set of recipes that keep every sibling consistent.

---

## 🔀 GitHub workflow

```text
1. 🔍 Search or create an issue (in Spanish or English)
2. 💬 Comment and agree on scope
3. 🌿 Create a branch (fork if you don't have push access)
4. ✏️  Make changes following the recipes below
5. 📤 Open a Pull Request (PR) referencing the issue
6. 👀 Wait for review (at least 1 from a maintainer)
7. ✅ Merge when approved
```

**Issue labels** (used to classify incoming work):

| Label | Meaning |
|---|---|
| `UX` | Usability or experience improvement |
| `content` | Texts, translations, accessibility copy |
| `bug` | Reproducible error in behaviour |
| `tech` | Technical implementation, refactor |
| `docs` | Documentation changes |
| `good first issue` | Suitable for a first contribution |

### Branch conventions

- `feat/<slug>` — new features
- `fix/<slug>` — bug fixes
- `docs/<slug>` — documentation-only changes
- `content/<slug>` — content-only changes (definitions, examples, pictograms)
- `i18n/<code>` — translation to a language (e.g. `i18n/ca`, `i18n/gl`)

### Commits

- Message in **English** (repo convention), summary in imperative.
- One thing per commit — large commits can be asked to be split.
- If you close an issue, include `Closes #123` at the end.
- The subject is 72 characters at most; the `commit-msg` hook rejects longer ones.

Before your first commit, run `npm run setup:hooks`. The pre-commit hook
checks the CRLF-safe dictionary editing regression; CI runs the same check.

---

## 👥 Project roles

Sinonimia has **two differentiated roles** in its community (unlike
most siblings that have a dedicated support role):

| # | Role | Reads what first |
|---|---|---|
| 1 | 👤 **End user** | The app — never this file. |
| 3 | 💻 **Contributor** (content or code) | This file, plus `doc/en/product.md`, `doc/en/technical.md`, and `CLAUDE.md`. |

> Technical decisions live with the contributor role, **not because
> the end user is ignored, but because that is each role's domain.**
> Product, content, language and UI design decisions **are tested and
> validated with end users whenever possible**, and their feedback is
> the primary source for improvement.

---

## 📝 What you can contribute

- **Add a new word** with its definition, synonym, two examples, and
  a pictogram (see `doc/en/product.md` for the easy-read rules).
- **Add a new language** (full or partial coverage).
- **Review the wording** of existing entries (easy-read style, tone,
  accuracy).
- **Cross-link translations** between languages with the `traduccion`
  field.
- **Bug fixes** — anything that breaks in any supported browser.
- **Security headers / CSP** — tightening the policy in `_headers`.

For batch additions (10+ new words at once) the workflow still
applies; see [`scripts/ingest/README.md`](scripts/ingest/README.md)
for the maintainer's pipeline.

---

## 🌐 Recipes

### Copy fix / new word

1. Read `doc/en/product.md` — it isn't optional. It contains the
   easy-read rules, the multi-language architecture, and the
   non-negotiable product constraints.
2. Search the entire dictionary for that language with
   `node scripts/content/content-status.js --detalle --lang <es|en> | rg -i --fixed-strings "<word>"`.
   **Check both headwords and synonym lists**: the word may be recorded in
   either place, so do not assume it is missing because it is not a headword.
   **Caution:** the report also contains definitions and examples, and a text
   search may find the word inside a longer word. Confirm that the match is
   the complete word and appears as a headword or synonym; review its meaning.
   A word found only as a synonym still does not have its own entry.
3. Review possible overlaps with entries in the relevant category by running
   `node scripts/content/content-status.js --detalle --categoria <topic> --lang <es|en>`.
   Also review the families suggested by
   `node scripts/ingest/pipeline/audit-lexical-families.js <es|en>
   --word <headword> --out <path.json>`. If the candidate shares a root with an existing
   entry, compare its sense and use: the root is a review signal, not a
   merge decision. For a redundant variant, keep one entry and record
   removed forms as aliases in `search-alias-merges-<language>.json`; keep
   a separate entry when it teaches a useful distinct concept.
4. Before adding it, validate every new word against that language's
   external dictionary: [RAE/DLE](https://dle.rae.es/) for `es` (pass
   the word as the search term), or [Collins English
   Dictionary](https://www.collinsdictionary.com/dictionary/english)
   for `en`, passing the word in the path
   `https://www.collinsdictionary.com/dictionary/english/<word>`.
   Confirm that the headword or a recognized variant exists and that
   its sense matches the proposed use. This is an admission
   requirement, not just a writing reference. Reject conjugated verb
   forms (keep only the corresponding infinitive/base form), invented
   or invalid words with no verifiable entry, and demonyms even when
   listed. If no entry is found, reject the candidate; correct and
   recheck only if it was a typo. Do not copy the external definition.
5. Edit `assets/js/data.<lang>.js` and fill in its fields following the spec.
   Its definition must match the verified sense; correct an inaccurate
   definition before insertion. If it cannot be made accurate, do not
   add the entry.
6. `ejemplo.palabra` and `ejemploSinonimo.palabra` must appear verbatim
   inside `ejemplo.texto` and `ejemploSinonimo.texto` (site
   highlighting depends on it).
7. Check the other language's dictionary for a clear counterpart. If it
   exists, link both entries by id with `traduccion`, adding the reciprocal
   link to the existing entry if needed. Add a counterpart entry only if it
   independently qualifies as difficult in that language.
8. Search OpenSymbols first with `node scripts/content/search-pictogram.js` and
   configured credentials (`OPENSYMBOLS_SECRET` or `OPENSYMBOLS_TOKEN`).
   Use ARASAAC only if OpenSymbols has no suitable image or is unavailable;
   follow the license and update the credits when needed.
9. Run `node scripts/build/build-dictionary-data.js` (it regenerates the
   index and detail files the browser actually loads), bump `VERSION`
   in `sw.js`, then run `node scripts/checks/check.js` to verify everything
   resolves and nothing generated is stale.

### New language

See `doc/en/i18n.md` for the full step-by-step (a new `I18N` block, a
new `assets/js/data.<lang>.js`, its `<script>` tag, a button). `assets/js/app.js`
doesn't need to be touched: it already works with any language
listed in `assets/js/dictionary-data.js`.

### Accessibility fix

Read `doc/en/spec.md` §2 first — non-negotiable product constraints
live there (buttons ≥ 64×64 px, WCAG AA contrast with AAA as the
design target, easy-read copy, no-pressure feedback). Anything that
breaks them will be rejected.

### Adding or tightening a security header

Headers live in `_headers`. The CSP is intentionally tight
(`script-src 'self'`, no inline scripts; JSON-LD is data and does not
require `unsafe-inline`). Tightening is welcome; loosening almost
never is — open an issue first.

---

## ✅ Checklist before opening a PR

- [ ] `node scripts/checks/check.js` passes locally.
- [ ] If you added or changed words, **every supported locale** is
      still in lock-step (or you noted the gap explicitly).
- [ ] Pictograms are credited (`footerCreditsHtml` in `assets/js/i18n.js`
      mentions their bank, license, and author).
- [ ] You tested in at least one real desktop browser (Chrome /
      Firefox / Safari).
- [ ] You did not add any new runtime dependency — vanilla HTML / CSS /
      JS only.
- [ ] You did not loosen the CSP in `_headers` without an issue.

---

## 🚫 What this repo does NOT accept

- **Loosening the CSP** (`script-src 'self'` stays strict).
- **New runtime dependencies** — vanilla HTML / CSS / JS only.
- **Analytics / telemetry / third-party calls of any kind.**
- **Personal data** of any kind.
- **Gating content behind a game** — see `doc/en/product.md`.
- **A SPA, a router, or a build step.**

---

## 📞 Communication

- **Issues** → main channel for proposals, bugs, questions.
- **Pull Request reviews** → for review of specific changes.

---

## 📜 Code of conduct

This project follows [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
Participating means accepting it.

---

## 🙏 Thanks

Thanks for devoting time to a tool that helps people understand the
world a little more clearly.
