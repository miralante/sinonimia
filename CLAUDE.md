# CLAUDE.md — AI agent workflow

## File index
This file has the same structure in every app of the suite. Sections marked
*fixed* keep their title, number and order, so an agent finds the same rule in
the same place everywhere. Only the product slots (About this project, the A.1 source table, What this is, Commands and Architecture) and the last section, **Project-specific rules**, hold this app's own content. Every other section has the same text in every app of the suite.

| Order | Section | Kind |
|---|---|---|
| 1 | CI/CD and browser tests | fixed |
| 2 | About this project | product slot: identity in one sentence, pointers to SPEC and technical |
| 3 | Other projects in the Apptonomia suite | fixed |
| 4 | Responsive design contract | fixed |
| 5 | Shared components: one definition (suite-wide) | fixed |
| 6 | Block A — Workflow: A.1 canonical sources, Scripts layout (suite-wide), A.2 mandatory workflow, A.3 external operations, A.4 out of scope, A.5 after every change; the A.1 table is a product slot | fixed |
| 7 | Block B — Suite-wide policies: B.1 to B.7 | fixed; the app adds only its own rules |
| 8 | Project-specific rules | app only, always last |

This file is the operational handbook for AI agents working in this
repository. It is intentionally short and stable; anything that grows
beyond a short rule belongs in the canonical sources listed in §A.1.

The document is split in two blocks:

- **Block A — Workflow** (§A.1 … §A.5): rules that govern *how* an
  agent edits this repo (canonical sources, mandatory workflow,
  external/destructive operations, scope of the file, triggers after every change).
- **Block B — Suite-wide policies** (§B.1 … §B.7): inherited rules
  from the Miralante metaproject that also apply here (service worker
  cache, language policy, accessibility pointer to `spec.md`,
  graphify, GEO/AEO/LLMO).

If two sections disagree, the more specific one wins: per-project
rules in Block A override the suite-wide rules in Block B for the
project at hand, and a rule about a specific topic wins over a
general one on the same block.

## CI/CD and browser tests
Use this repository's configured test commands. See the
[project CI/CD guide](CI-CD.md)
for the full test matrix, release steps, and Cloudflare deployment process.

## About this project
Sinonimia is an **easy-read dictionary for difficult words** — from public administration, justice and health, plus a smaller `conocimiento` ("general knowledge") section for everyday abstract or scientific vocabulary. Every entry is written to be understood on the first read, taking nothing for granted. It is one of the seven siblings of the Apptonomia suite.

## Other projects in the Apptonomia suite

This project is one of seven siblings. The rest of the suite (paths relative to this folder, all under `Miralante/`):

- **Apptonomia** — the metaproject root and the public landing at https://apptonomia.uk/, linking out to each sibling app. Folder: [`../apptonomia/`](../apptonomia/) · CLAUDE.md: [`../apptonomia/CLAUDE.md`](../apptonomia/CLAUDE.md)
- **Calculia** — math and logical reasoning with short, visual activities. Folder: [`../calculia/`](../calculia/) · CLAUDE.md: [`../calculia/CLAUDE.md`](../calculia/CLAUDE.md)
- **Ludia** — an extensible catalogue of eight games with rules, exercises and matches. Folder: [`../ludia/`](../ludia/) · CLAUDE.md: [`../ludia/CLAUDE.md`](../ludia/CLAUDE.md)
- **Memofun** — study flashcards for autonomous review, one idea per card. Folder: [`../memofun/`](../memofun/) · CLAUDE.md: [`../memofun/CLAUDE.md`](../memofun/CLAUDE.md)
- **Okeymoney** — personal finance and everyday financial autonomy, with a personal-finance simulator. Folder: [`../okeymoney/`](../okeymoney/) · CLAUDE.md: [`../okeymoney/CLAUDE.md`](../okeymoney/CLAUDE.md)
- **Routime** — everyday activities to train mind and daily-life skills between sessions. Folder: [`../routime/`](../routime/) · CLAUDE.md: [`../routime/CLAUDE.md`](../routime/CLAUDE.md)
- **Sinonimia** *(this project)* — easy-read dictionary of difficult words, with synonyms and ARASAAC pictograms. Folder: [`../sinonimia/`](../sinonimia/) · CLAUDE.md: [`../sinonimia/CLAUDE.md`](../sinonimia/CLAUDE.md)
- **Teclatlon** — touch typing on the physical computer keyboard, finger by finger. Folder: [`../teclatlon/`](../teclatlon/) · CLAUDE.md: [`../teclatlon/CLAUDE.md`](../teclatlon/CLAUDE.md)

## Responsive design contract
Follow the Apptonomia suite standard: real mobile viewport, fluid container
padding, no horizontal overflow, and flexible grids that collapse to one
column when cards no longer have comfortable reading width. Controls must
fit the viewport, preserve usable touch targets, and avoid fixed heights or
large empty vertical zones. Check 320px, 375px, 768px and desktop before
shipping a layout change.

## Shared components: one definition (suite-wide)
The rule is defined once in [the Shared components section of the Apptonomia CLAUDE.md](../apptonomia/CLAUDE.md#shared-components-one-definition-suite-wide):
a component used by two pages is defined once, in the app's shared stylesheet, and never copied into a page's own stylesheet.
Each app names its own shared stylesheet, if it has one, in its Project-specific rules.

## Block A — Workflow

### A.1 Canonical sources

The canonical source for each topic prevails on that topic. If two
documents conflict, do not turn `CLAUDE.md` into a copy of both:
cross-check the code and fix the outdated doc in its canonical
location.

| Topic | Canonical source |
|---|---|
| Product, audience, accessibility rules, non-negotiable principles | *(accessibility rules, non-negotiable principles (Sinonimia: easy-read writing rules, gamification, PWA rules))* [`doc/en/SPEC.md`](doc/en/SPEC.md) ↔ [`doc/es/SPEC.md`](doc/es/SPEC.md) |
| Project roles (user, support, build) and who reads what first | *((user, support, build) and who reads what first)* [`doc/en/roles.md`](doc/en/roles.md) ↔ [`doc/es/roles.md`](doc/es/roles.md) |
| Architecture, structure, APIs, tests, deploy | *(structure, activity anatomy, APIs, contracts, tests, deploy (Sinonimia: dictionary schema, gamification mechanics, identifiers kept in Spanish))* [`doc/en/technical.md`](doc/en/technical.md) ↔ [`doc/es/tecnico.md`](doc/es/tecnico.md) |
| Internationalization | *(App.i18n core, formatting, recipe to add a third language; Sinonimia: language-agnostic `js/app.js`)* [`doc/en/I18N.md`](doc/en/I18N.md) ↔ [`doc/es/I18N.md`](doc/es/I18N.md) |
| Human contribution flow | [`CONTRIBUTING.md`](CONTRIBUTING.md) ↔ [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) |
| Cloudflare deploy and CI | *(service worker cache contract (network-first with cache fallback))* [`CI-CD.md`](CI-CD.md) |
| AI agent operational flow | `CLAUDE.md` (this file) |

#### What this is

Sinonimia is a static, dependency-free plain-language dictionary. It
explains hard/technical words (bureaucratic, legal, health) using
short "lectura fácil" (easy-read) definitions, a synonym repeated
inside the same example sentence, and a pictogram. See
[`doc/en/SPEC.md`](doc/en/SPEC.md) (or [`doc/es/SPEC.md`](doc/es/SPEC.md))
for the full product definition — target audience, the easy-read
writing rules that every definition/example must follow, the
multi-language architecture, and the rules that govern the
gamification features. Read it before adding or editing dictionary
content; it is the source of truth, not this file.

One rule from `SPEC.md` worth surfacing here because it's easy to
break by accident when editing UI copy: the project's real objective
is occupational-therapy support for people with intellectual
disability, but **nothing user-facing may say so** — not in
`index.html`, not in any `I18N` string in `js/i18n.js`, in any
language. That framing only belongs in maintainer-facing docs
(`doc/*/SPEC.md`, this file, `CONTRIBUTING.md` /
`CONTRIBUTING.es.md`, `README.md` / `README.es.md`).
`scripts/checks/check.js` enforces this with a blocklist scan over
`index.html` and `js/i18n.js` — it does not scan `js/data.*.js`, since
a dictionary entry about an actual disability-related bureaucratic
term (e.g. a disability-certificate procedure) would be legitimate
content, not a violation.

## Scripts layout (suite-wide)

The layout of `scripts/` is defined once, in the [Scripts layout section of the Apptonomia CLAUDE.md](../apptonomia/CLAUDE.md#scripts-layout-suite-wide):
the standard folders, the npm script names, what may stay at the root of `scripts/`, and how the canonical kit is synced.
Change that section, not a copy here.

#### Commands

There is no app build step or runtime dependency. The root `package.json`
contains development and CI test tooling only; the app remains static
HTML/CSS/JS.

- **Preview**: open `index.html` directly in a browser, or serve the
  folder with any static server. Everything runs client-side.
- **Validate before pushing**: `npm run lint`, the lint gate that CI runs
  on every PR (`.github/workflows/validate.yml`). It includes
  `scripts/checks/check.js`. What each check covers is in
  `doc/en/technical.md`, section *Validation* (mirror `doc/es/tecnico.md` §10).
- **Planning content**: do not open `js/data.<lang>.js` (1 MB+ per language)
  to plan entries. Use `node scripts/content/content-status.js --detail`, with
  `--categoria <topic>` and `--lang <es|en>` to scope it, as described in
  `doc/en/technical.md`, section *Growing the content*.
- **Pictograms**: search with `node scripts/content/search-pictogram.js "<term>" <lang>`.
  Set `OPENSYMBOLS_SECRET` or `OPENSYMBOLS_TOKEN` in the environment and never
  commit either. Licences and credits are in `doc/en/technical.md`, section *Pictograms*.

#### Architecture

**See [`doc/en/technical.md`](doc/en/technical.md) for the full
technical reference** — the file-by-file breakdown, the routing/state
model, the dictionary entry shape, the ARASAAC pictogram system, and
the gamification system. It also documents the project's language
policy (English for code/comments, Spanish/English for product
content) and the specific identifiers that are deliberately kept in
Spanish (dictionary schema field names, HTML/CSS identifiers,
`localStorage` keys, URL route segments) — read that list before
renaming anything, since those are shared data contracts, not stray
leftovers.

Quick orientation: `js/app.js` is a single IIFE holding the whole
client app (hash router, rendering, accessibility controls, both
games). It's intentionally language-agnostic — it only ever reads
`activeDictionary` (`= DICCIONARIOS[currentLanguage]`) and calls
`t(key)`, never a hardcoded string or a hardcoded language's data
file. `js/i18n.js` is UI copy only, `js/dictionary-manifest.js` plus
the `js/data.<lang>[.<shard>].js` files are the actual dictionary content,
and `doc/en/SPEC.md` (or
`doc/es/SPEC.md`) holds the non-negotiable content/UX rules
(easy-read writing rules, "never gate content behind a game", etc.).

### A.2 Mandatory workflow
This repo may receive changes from the user and from several parallel
sessions. Read the affected source files before editing; never
overwrite in-flight work — re-read the file and reconcile if it
changed since your last read. Update the canonical source for the
topic, not a copy in `CLAUDE.md`. Keep `i18n` parity per the I18N
docs.

#### A.2.1 Session start

Run before any modification:

```bash
git status --short
git log --oneline -3
npm run lint
```

Keep uncommitted changes that are not yours (A.3 covers destructive
ops). If `npm run lint` already fails, find out whether the failure
belongs to the in-flight work before adding new changes.

#### A.2.2 Before editing

1. Classify the task with the canonical-sources table in §A.1.
2. Read the relevant sections and the affected code files.
3. For UI, content, or activities, always check `SPEC.md` §3–§4 and
   `technical.md` §5.
4. Closed project plan lives in `git log`. The canonical doc to use
   depends on the topic, not on an external roadmap.

#### A.2.3 Before finishing

1. Always run `npm run lint` (and `npm run lint:markup`). The full list of triggers is in §A.5.1.
2. If this project ships a service worker (see §B.1): bump `VERSION`
   in `sw.js` whenever a cached file changes, and add any new file to
   `FILES`. Run `node scripts/checks/check-version-bump.js` to verify the
   bump is consistent.
3. **The CI gate `cache-bump` in `.github/workflows/validate.yml` will
   fail the PR if step 2 is missed** — so step 2 is enforced
   automatically on every push. Do not treat the local
   `node scripts/checks/check-version-bump.js` run as optional: it is the
   only check that runs *before* push and the only one that prints
   the file list you'd be forgetting to bump.
4. Report only verifications you actually ran; flag remaining manual
   tests (e.g. a real browser walk through a wizard, or a WebKit
   check).

### A.3 External and destructive operations
- A deploy (even to a temporary Cloudflare Pages preview) is a
  network operation: request explicit approval before running it.
  Deploy commands are in the project's technical guide.
- Never publish, push, or open/close external resources without an
  explicit request or authorization.
- Never delete or revert changes from the user or another session to
  simplify your task; integrate them or explain the conflict.

### A.4 Out of scope for this file
Do not add here: product principles, accessibility rules, project
structure, activity anatomy, APIs/recipes, taxonomy, roadmap or
changelogs. Those belong to the §A.1 sources. Detailed change
history lives in Git; `CLAUDE.md` must stay brief, operational,
and stable.

---
**Size and placement.** This file holds what an agent must know on every task: the project's identity, its commands, its non-negotiable rules and pointers to the canonical sources. A procedure, a content ruleset or a reference table longer than about 40 lines does not belong here. It moves to the project's technical or internal guide, in both languages, and this file keeps a pointer plus only the rules that must be seen before every action (for example a hard prohibition). Review the file when a section grows past that size.

### A.5 After every change: triggers and development practices
Every change, however small, runs the triggers that match it before it is
reported as done. Report only the checks you actually ran (§A.2.3).

#### A.5.1 Triggers

| If the change… | Then, before reporting it done |
|---|---|
| touches any source file | run `npm run lint` and the tests that cover that file; read the diff once more |
| changes a file listed in `sw.js` `FILES`, or adds one | bump `VERSION`, add the new shipped file to `FILES`, run `node scripts/checks/check-version-bump.js` (§B.1) |
| changes user-visible text | change every supported locale in the same change and run the i18n check (§B.2); keep the easy-read and public-wording rules (§B.3) |
| changes behaviour, a rule or the data format | update the canonical doc first (SPEC or technical, both languages), then the code; never write the rule into this file |
| adds, moves or renames a file, folder or script | update the links that point to it and the Scripts layout if a script moved |
| changes a shared file copied from elsewhere (engines, shared components, checks) | edit the canonical source and run its sync script; never edit the copy by hand |
| changes the data a derived file is built from | rebuild the derived files with their script and run the manifest check |
| changes dependencies or server config (`package.json`, `wrangler`, `_headers`, `_redirects`) | run the lint and ask before any deploy (§A.3) |
| is documentation only | check the links; no code gate is needed |

#### A.5.2 Development practices

- **Naming.** Identifiers, comments and commit messages are in English
  (§B.2). Files and folders are lowercase kebab-case. A translated mirror keeps
  the stem of its canonical file (the pairs are listed in §A.1). Name things for
  what they are, not for the task that created them.
- **Commits.** Commit only when the user asks. Group the changes into coherent
  commits: one feature, one fix, one documentation update or one dependency
  bump each. Do not mix unrelated changes. A generated file goes in the same
  commit as the source change that produced it. Write the subject in the
  imperative, up to 72 characters, and explain the why in the body when it is
  not obvious.
- **Scope.** Keep each change minimal and on target. No refactors or
  reformatting in code the task does not touch.
- **Gates.** Never skip a hook or a gate (`--no-verify`, a disabled check). If a
  gate fails, fix the cause or report it; do not work around it.
- **Parallel work.** Read a file again before editing it, reconcile with any
  change made since you read it, and never overwrite work that is not yours (§A.2).
- **Secrets.** Never commit credentials, tokens or keys. Use environment
  variables and check `.gitignore` before adding a file.
- **Push and deploy.** Push and deploy only with explicit approval (§A.3).

## Block B — Suite-wide policies
> These rules apply to every app of the Miralante suite. The full
> canonical version lives in the metaproject's
> [`apptonomia/CLAUDE.md`](../apptonomia/CLAUDE.md) and
> [`apptonomia/doc/en/guia-de-cumplimiento.md`](../apptonomia/doc/en/guia-de-cumplimiento.md).
> Mirror only the bullets that are non-obvious or that a new
> contributor would otherwise miss.

### B.1 Service worker cache
This project ships a service worker. **Behavior**: `sw.js` is **network-first for every file in `FILES`** (a deploy reaches readers on their next visit). The cache answers only when the network is unreachable, so the app still works offline.

**The cache is silent and persistent**. The developer sees a
change on a hard refresh, but users with the PWA installed keep
seeing the old version until either the SW itself is refreshed or
the cache is purged. The only reliable way to refresh the
deployed app after a new deploy is to bump `VERSION` in `sw.js`:
the browser installs a new worker only when `sw.js` changes, the
new `VERSION` is a new cache filled from the network
(`cache: 'reload'`), and `activate` deletes the old caches.

**Rule — bump `VERSION` on every commit that touches any cached
file** (i.e. anything in `FILES` / `ARCHIVOS`, or a new file that
should be cached):

- Edit `sw.js` and increment the `VERSION` literal (for example `app-v3` → `app-v4`).
- Add any new file to `FILES` / `ARCHIVOS` at the same time.
- Run `node scripts/checks/check-version-bump.js` to verify the bump is
  consistent with the changes.

Bump liberally rather than conservatively. The cost of bumping is
one integer; the cost of not bumping is "the deployed app keeps
serving the old version after a deploy". Full contract:
[`CI-CD.md`](CI-CD.md) § "Cache contract".

### B.2 Language policy

- **Project language: English (`en`).** Code, identifiers, comments, commit messages and dictionary keys are in English. `en` is also the default UI language and the fallback when a key is missing or the detected locale is unsupported.
- **Content language: Spanish (`es`).** Spanish is the source of truth for the content (copy, lessons, activities, didactic text). The English version exists because the project is multilingual, and it must keep parity with Spanish.
- **UI**: multilingual. Every visible string must exist in both `es` and `en`; UI text lives in `strings.<locale>.js` (or the equivalent locale files) and is never hardcoded in `app.js` or `index.html`.
- **Product changes apply to all locales by default**: any change to product content must be applied to every supported locale, at minimum `es` and `en`. Never ship a product change that exists only in one language.
- Full policy (App.i18n core, number/time formatting, recipe to add a locale): [`doc/en/I18N.md`](doc/en/I18N.md) ↔ [`doc/es/I18N.md`](doc/es/I18N.md) and [`doc/en/technical.md`](doc/en/technical.md) §6.

### B.3 Accessibility and public-facing wording
**Interface rule (agents):** never write "discapacidad intelectual" or "intellectual disability" in anything the end user sees or hears: UI, strings, about and legal pages, voice, alt text, activity content. Use only the euphemism "usuario/persona tipo" there. The full term may appear in internal documents.

The canonical source for UNE 153101 / easy-read, WCAG AA + AAA
baseline, and the public-facing "usuario/persona tipo" euphemism is
[`doc/en/spec.md`](doc/en/spec.md) §3.3 / §3.4 / §3.6 / §5 (mirror
[`doc/es/spec.md`](doc/es/spec.md)). Per `§A.1`, those are the
authoritative documents for product, audience and accessibility
rules — `CLAUDE.md` does not duplicate them here. The cross-project
compliance checklist lives in
[`../apptonomia/doc/en/guia-de-cumplimiento.md`](../apptonomia/doc/en/guia-de-cumplimiento.md) ↔
[`../apptonomia/doc/es/guia-de-cumplimiento.md`](../apptonomia/doc/es/guia-de-cumplimiento.md).

### B.4 graphify
This project has a knowledge graph at `graphify-out/` with god nodes,
community structure, and cross-file relationships.

- For codebase questions, first run `graphify query "<question>"`
  when `graphify-out/graph.json` exists. Use `graphify path "<A>"
  "<B>"` for relationships and `graphify explain "<concept>"` for
  focused concepts. These return a scoped subgraph, usually much
  smaller than `GRAPH_REPORT.md` or raw grep output.
- If `graphify-out/wiki/index.md` exists, use it for broad
  navigation instead of raw source browsing.
- Read `graphify-out/GRAPH_REPORT.md` only for broad architecture
  review or when `query`/`path`/`explain` do not surface enough
  context.
- After modifying code, run `graphify update .` to keep the graph
  current (AST-only, no API cost).

### B.5 GEO, AEO and LLMO (suite-wide reference)
This project follows the suite-wide GEO/AEO/LLMO layers defined in
[`../apptonomia/doc/en/guia-de-cumplimiento.md` §7](../apptonomia/doc/en/guia-de-cumplimiento.md#7-geo-aeo-and-llmo-search--answer-engine--and-llm-visibility)
↔ [`../apptonomia/doc/es/guia-de-cumplimiento.md` §7](../apptonomia/doc/es/guia-de-cumplimiento.md#7-geo-aeo-y-llmo-presencia-en-buscadores-answer-engines-y-llms)
and summarised in [`../apptonomia/CLAUDE.md` §B.5](../apptonomia/CLAUDE.md#b5-geo-aeo-and-llmo-search--answer-engine--and-llm-visibility):

- **GEO** — six `<meta name="DC.*">` rendered by `apptonomia/scripts/build/build-head.js`
  from `app.config.json > dc*` (geography-agnostic, Dublin Core).
- **AEO** — `FAQPage` JSON-LD injected into the existing `@graph` by
  `apptonomia/scripts/build/build-head.js`, with 3–5 `{question, answer}` pairs sourced
  from `app.config.json > faq[]`. No visible FAQ block on the landing.
- **LLMO** — `/llms.txt` at the project root, linked from `<head>`
  via `<link rel="alternate" type="text/markdown">`, generated by
  `apptonomia/scripts/build/build-llms-txt.js` from `app.config.json > llms*`. Plus a
  known-AI-crawler allowlist (GPTBot, ClaudeBot, CCBot, Google-Extended,
  Applebot-Extended, PerplexityBot, anthropic-ai, cohere-ai, Claude-Web)
  in `robots.txt`.

When the app adopts `app.config.json` + `apptonomia/scripts/build/build-head.js`, add
the four gates (Dublin Core count, `FAQPage` node, `llms.txt`
existence, AI-crawler UA list) to `scripts/checks/check.js`: the scaffold's
check.js does not carry them yet, because a new app has no SEO head. The
canonical source for the policy is the metaproject's guide §7.

### B.6 Stars (shared engine)
If the app shows stars, use the shared engine `assets/js/stars-engine.js` (`window.ApptonomiaStars`). Its rules are the same in every app: an achievement at every multiple of 10, and the next goal is the nearest multiple of 5 above the total. Do not copy the logic. The file is identical in every app and the metaproject maintains it: `node apptonomia/scripts/suite/sync-stars-engine.js --apply`.

Keep the phrases in the app's locale strings and render the goal line with `ApptonomiaStars.goal(el, total, strings)`. Where the app keeps its last celebrated total, pass that storage key to `ApptonomiaStars.useStorageKey(key)` so the ⚙️ drawer's reset clears it too. Add a `.stars-goal` class (display block, slightly smaller) to the app's shared stylesheet.

The achievement screen uses the phrase `core.starEarned` ("You earned a star!") as its congratulation. Define it in the locale strings.

### B.7 Rewards (common policy)
If the app gives rewards, it follows this policy. An app without rewards says so in its Project-specific rules.

Every app follows the same general rewards policy; only what is rewarded and the milestones differ. The full policy is in [`apptonomia/doc/en/spec.md` §2.6](../apptonomia/doc/en/spec.md#26-rewards-one-common-policy-per-app-particularities). In short:

- Stars for completed activities. Stars are never subtracted (engine, B.6).
- Achievements are milestones calculated from saved progress, from the app's own catalogue passed to `ApptonomiaAchievements.create`.
- No pressure: no timers, day streaks, deadlines, lives or losses.
- No comparison between people.
- A new achievement is announced once, when the activity ends, with a neutral notice. There is no page to chase them.
- Saved only on the device, with the date of the first time.
- Shared engine: `assets/js/achievements-engine.js` (`window.ApptonomiaAchievements`), a byte-identical copy of `apptonomia/scripts/suite/achievements-engine.js`. Keep the copies in sync with `node apptonomia/scripts/suite/sync-achievements-engine.js --apply`.

## Project-specific rules

### Other canonical sources (this app)

| Topic | Canonical source |
|---|---|
| Activity catalog | [`doc/en/activities.md`](doc/en/activities.md) ↔ [`doc/es/actividades.md`](doc/es/actividades.md) |
| Coverage and therapeutic guidance | [`doc/en/team.md`](doc/en/team.md) ↔ [`doc/es/equipo.md`](doc/es/equipo.md) |
| Roadmap and closed product decisions | Git only: every PR leaves a message; reconstruct with `git log`. |
| Contents / TOC | [`doc/en/CONTENTS.md`](doc/en/CONTENTS.md) ↔ [`doc/es/CONTENIDOS.md`](doc/es/CONTENIDOS.md) |
| Doc index | [`doc/en/index.md`](doc/en/index.md) ↔ [`doc/es/indice.md`](doc/es/indice.md) |
| Quick guide | [`doc/en/quick-guide.md`](doc/en/quick-guide.md) ↔ [`doc/es/guia-rapida.md`](doc/es/guia-rapida.md) |

Rules that only this app has. Keep them short: a long procedure or ruleset moves to the technical or internal guide, in both languages (§A.4).

### Shared components (this app)

This app has no shared component of its own yet.

### Scripts layout notes

This app's folders outside the standard set: `scripts/download/` and `scripts/ingest/`.

### Working rules specific to Sinonimia

This repo may receive changes from the user and from several parallel sessions. For activity changes, follow `technical.md` §9 **and read [`creating-elements-guide.md`](doc/en/creating-elements-guide.md) first** (didactic, gamification, persuasion and neuromarketing techniques for our audience). For word-candidate sources and search methods, use [`doc/en/sources-guide.md`](doc/en/sources-guide.md) / [`doc/es/guia-fuentes.md`](doc/es/guia-fuentes.md). If a guide rule conflicts with `technical.md`, `technical.md` wins. Update the catalogs and guides it names.

Keep uncommitted changes that are not yours (A.3 covers destructive ops). If `check.js` already fails, find out whether the failure belongs to the in-flight work before adding new changes.

Before editing, for a new dictionary term:

- Check for a duplicate in Sinonimia first, then validate every candidate against RAE/DLE (Spanish) or Collins (English), as specified in [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) / [`CONTRIBUTING.md`](CONTRIBUTING.md). This is a required ingestion gate: do not add a word without a verifiable dictionary entry.
- Reject conjugated verb forms (keep only infinitives or base forms), invented or invalid words, demonyms, and any entry whose definition is inaccurate for the verified sense.
- Check possible word families with `scripts/ingest/pipeline/audit-lexical-families.js`. A shared root is only a review signal. Merge a derivation only when it adds no useful distinct concept, and keep its lookup form as a search alias, not a teaching synonym.

Before finishing:

1. Always run `node scripts/checks/check.js`.
2. Before pushing, run the CI checks that apply to the change: `npm run lint:markup`, `npm run test:ingest-eol`, `npm run test:ui`, `npm run test:crawl`, `npm run test:sw`, `npm run test:sw-redirects`, `npm run test:offline`, and `node scripts/checks/check-version-bump.js`. Do not push if a required check fails. The full gate list is in [`CI-CD.md`](CI-CD.md).
3. Report only verifications you actually ran; flag remaining manual tests.

### Scratch scripts and the repo root

The repo root only holds files that are part of the shipped site or tracked docs. Exploration scripts (batch search of ARASAAC for candidate terms, dumps of corpus entries, fallback prototypes) go in [`scripts/ingest/explore/`](scripts/ingest/README.md), named `<topic>_<purpose>.js` with no leading dot. Never write `.tmp_*.js`, `scratch.js` or any throwaway `.js`/`.sh` directly under the repo root, even if you plan to delete it in the same session. The full rule is in [`scripts/ingest/README.md`](scripts/ingest/README.md).

`scripts/ingest/README.md`, `PROGRESS.md` and the reusable `pipeline/` (including its rejection registers) are versioned. `batches/`, `fixes/`, `explore/`, `repair/` and `wip/` are local working areas and stay gitignored. Agents may update the tracked workflow when a task calls for it. They must not add, edit or move batch inputs or active review state unless the user explicitly asks for batch work.

### Token discipline during batch ingestion

When the user asks for batch work, only three steps may spend tokens: deciding which candidate words to accept, writing their `definicion` / `sinonimos` / `ejemplo` / `ejemploSinonimo` / `alt`, and visually verifying an ARASAAC pictogram before trusting it. Every other step (scraping, filtering, deduping, slugifying an `id`, searching or downloading pictograms, appending to `js/data.<lang>.js`, injecting `traduccion` links, bumping `?v=` or `sw.js` `VERSION`) must run through a script: reuse one under `scripts/ingest/pipeline/`, or extend one with a minimal flag. Full rule: [`scripts/ingest/README.md`](scripts/ingest/README.md), section "Token discipline".

### Service worker and generated dictionary (this app)

The dictionary the browser loads is **generated** (`js/dict.*`, `js/dictionary-data.js`) from the `js/data.*.js` sources. After any change to a source shard, run `node scripts/build/build-dictionary-data.js` and then bump `VERSION`; `check.js` fails on stale output. Those files live in a separate, hash-keyed `sinonimia-data` cache that a `VERSION` bump does not wipe, and they are downloaded in full in the background for offline use (see [`doc/en/technical.md`](doc/en/technical.md), "Offline copy"). `node scripts/browser/smoke-offline.js` verifies it.

### Languages (this app)

- **UI**: multilingual. Default locales are **Spanish (`es`)** and **English (`en`)**. The UI default is `en` (`js/i18n.js`). Spanish is the source of truth for the content. The architecture is language-agnostic: `js/app.js` never reads a hardcoded language's data file. It goes through `DICCIONARIOS[currentLanguage]` and `t(key)`, so adding a third language requires **no changes to `js/app.js`** (see [`doc/en/I18N.md`](doc/en/I18N.md) or [`doc/es/I18N.md`](doc/es/I18N.md)).
- **Technical code**: UI text lives in `js/i18n.js` (one `I18N.<lang>` block per language). Dictionary content lives in `js/dictionary-manifest.js` and its ordered `js/data.<lang>[.<shard>].js` files. Identifiers that are deliberately kept in Spanish are listed in `doc/en/technical.md` (dictionary schema field names, `localStorage` keys, URL route segments). Read that list before renaming anything, because those are shared data contracts.
- **Dictionary product changes** (entries, examples, pictograms, accessibility labels) must reach both `es` and `en`. Never ship a dictionary change that exists only in one language.
- **Self-test**: search the new string or data shape in the `es` files, then in the `en` files. If one side has no mirror, the change is not done. `scripts/checks/check.js` enforces key parity of `t()` keys in `js/i18n.js` but not translation quality or dictionary parity, so proofread both.

### Public-facing wording (this app)

The canonical source for UNE 153101 / easy-read, the WCAG AA + AAA baseline and the public-facing "usuario/persona tipo" euphemism is [`doc/en/SPEC.md`](doc/en/SPEC.md) §3.3 / §3.4 / §3.6 / §5 (mirror [`doc/es/SPEC.md`](doc/es/SPEC.md)).

### GEO, AEO and LLMO (this app)

- **LLMO**: `/llms.txt` at the project root, linked from `<head>` via `<link rel="alternate" type="text/markdown">`, generated by `apptonomia/scripts/build/build-llms-txt.js` from `app.config.json > llms*`. Plus a known-AI-crawler allowlist (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, PerplexityBot, anthropic-ai, cohere-ai, Claude-Web) in `robots.txt`.

`scripts/checks/check.js` enforces the four gates (Dublin Core count, `FAQPage` node, `llms.txt` existence, AI-crawler UA list). The canonical source for the policy is the metaproject's guide §7.

### Stars and rewards (this app)

**Stars (B.6)**: if the app shows stars, use the shared engine `js/stars-engine.js` (`window.ApptonomiaStars`). In this app the engine is in `js/`, not `assets/js/`, as the suite's sync script maps it. Its rules are the same in every app: an achievement at every multiple of 10, and the next goal is the nearest multiple of 5 above the total. Do not copy the logic. The file is identical in every app and the metaproject maintains it: `node apptonomia/scripts/suite/sync-stars-engine.js --apply`.

**Rewards (B.7)**: the common policy is in [`apptonomia/doc/en/spec.md` §2.6](../apptonomia/doc/en/spec.md#26-rewards-one-common-policy-per-app-particularities). In this app, achievements are milestones from saved progress, defined in the catalogue (`js/achievements.js`). The shared engine is `js/achievements-engine.js` (`window.ApptonomiaAchievements`), a byte-identical copy of `apptonomia/scripts/suite/achievements-engine.js`. Sync it with `node apptonomia/scripts/suite/sync-achievements-engine.js --apply`.

Known deviations, see `doc/en/technical.md` §9: the badge grid is on `about-app/`, and a new achievement is not announced yet.

### File-shard contract

Static applications must not assume that a growing data set fits in one published file. When a file approaches its host's per-file limit, split the ordered data into `*.1.js`, `*.2.js` or named shards, list them in the project's manifest, list them in the service-worker cache manifest when one is present, and load them before application code. Each shard must remain a separately cacheable asset. Validation must check that every shard is referenced exactly once and that its cache-busting hash matches its content. This contract applies to dictionaries and to any other large static data set across the Apptonomia suite.

### Asset version tokens (`?v=`): generated dictionary manifests only

Assets are served `Cache-Control: no-cache, must-revalidate` (see `_headers`), so HTML and static files carry no `?v=`. The only tokens left are the content hashes in the generated `js/dictionary-data.js` and `js/dictionary-manifest.js`. Never hand-edit them: run `node scripts/build/build-dictionary-data.js` after changing a dictionary shard. `node scripts/checks/check.js` fails when they are stale.
