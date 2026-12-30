# Sinonimia — Technical Architecture

This is the technical reference for developers working on Sinonimia's
codebase. For *what* the product is, *who* it's for, and the content rules
every dictionary entry must follow, see [`product.md`](product.md)
(or [`../es/producto.md`](../es/producto.md)) — that document is the source of
truth for product and content decisions; this one is the source of truth
for how the system is built.

## Project language policy

This is a project-wide convention, not a one-off style choice:

- **English** for all technical language: code identifiers (function names,
  variable names), code comments, this document, `CLAUDE.md`, and any other
  engineering documentation.
- **Spanish and English** for the end-user product: the dictionary content
  itself (`assets/js/data.es.js`, `assets/js/data.en.js`) and the interface copy
  (`assets/js/i18n.js`), each in its own language.

In short: open the file in a text editor and it should read like an
English codebase; open the website and it should read like a Spanish or
English dictionary, depending on the language the visitor picked.

### Naming exceptions (read before renaming something)

**2026-09-17 update**: the dictionary schema field names and the
`"palabra"` URL path segment — both listed as deliberate Spanish
exceptions in earlier versions of this section — were renamed to
English (`word`, `definition`, `image`, `synonyms`, `searchAliases`, `example`,
`exampleSynonym`, and route segment `word`; `situacion` was kept, see
below) across `assets/js/data.es.js`, `assets/js/data.en.js`, `assets/js/app.js`, and every
tool under `scripts/ingest/pipeline/` that reads or writes those
fields. `scripts/checks/check.js`, `scripts/content/content-status.js`, and
`doc/*/spec.md` / `CONTRIBUTING.md` / `CONTRIBUTING.es.md` were updated
to match. **Old links**: a link with the language in the hash (`#/<lang>/…`) opens the same screen once, in the `?lang=` form (`route()`). Shapes that never existed in the code, such as `palabra`, are not mapped.

A few identifiers are still Spanish words and are **staying that way on
purpose**, because they are shared data contracts, not implementation
details:

- **The `situacion` dictionary schema field** and its nine valid values
  (`tramites`, `salud`, `vida-diaria`, `finanzas`, `vivienda`, `trabajo`,
  `legal`, `tecnologia`, `seguridad`, `educacion`, `conocimiento`) in
  every entry of `assets/js/data.<lang>.js`. Unlike the other field names, this
  one was deliberately left alone in the 2026-09-17 rename above.
- **HTML `id`/`class` attributes and their CSS selectors that are still
  Spanish** (e.g. `.header`, `.tarjetas`'s sibling static-chrome
  classes, `.filters`, `.a11y-*`) — shared literally between
  `index.html`, `assets/css/styles.css`, and the string literals `assets/js/app.js`
  passes to `getElementById` / `className`. Some of these (the dynamic,
  JS-injected ones: `.card`, `.detail-image`, `.game-option`, etc.) were
  renamed to English in the same 2026-09-17 pass; the static structural
  chrome classes were not touched.
- **`localStorage` key names** (e.g. `sinonimia:locale`,
  `sinonimia-aprendidas-<lang>`) — a persisted data contract; renaming
  would silently discard anyone's already-saved progress.
- **The `"game"` URL path segment** in the hash router (`#/game`)
  — deliberately not translated per language, so the route shape stays
  identical for every language. This is a routing token, not user-facing
  text. (The sibling `"palabra"` segment was renamed to `"word"` in the
  2026-09-17 pass — see the note above.)

Everything else — function names, local variables, parameters, and every
comment in `assets/js/app.js`, `assets/js/i18n.js`, `assets/js/data.*.js`, `assets/css/styles.css`, and
`scripts/checks/check.js` — is English. That includes the `I18N` object's keys
in `assets/js/i18n.js` (e.g. `heroLabel`, `searchPlaceholder`, `topic_tramites`):
they are English identifiers like the rest of the code, referenced
verbatim in `index.html`'s `data-i18n="..."` attributes and in
`assets/js/app.js`'s `t("...")` calls — only their *values* are per-language,
matching the convention used in the sibling project apptonomia. If you're
adding new code, follow that; if you're touching one of the exceptions
above, touch it everywhere it's used or not at all.

## System overview

Sinonimia is a static site: plain HTML, CSS, and vanilla JavaScript, no
build step, no bundler, no framework, no runtime dependencies. It runs by
opening `index.html` in a browser or serving the folder with any static
file server. `scripts/checks/check.js` (Node, zero dependencies) is the only
tooling in the repo, and it only runs at commit/CI time — it never runs in
the browser.

```
index.html          markup for every view + data-i18n hooks
assets/css/styles.css       all styling (custom properties for theming)
assets/js/i18n.js           interface copy, per language
assets/js/data.<lang>[.<shard>].js dictionary SOURCE shards (edited by people/ingestion, not loaded by the browser)
assets/js/dictionary-manifest.js ordered source shard manifest + hashes (tooling only)
assets/js/dict.<lang>.idx.<n>.js  GENERATED light index shards (what the list/search/games need)
assets/js/dict.<lang>.det.<kkk>.js GENERATED detail chunks (examples, alt text, translation links)
assets/js/dictionary-data.js    GENERATED runtime manifest of every dict.* file with its ?v= hash
assets/js/dictionary-loader.js  loader: SinonimiaDictionary.loadIndex / loadDetail
scripts/build/build-dictionary-data.js  regenerates assets/js/dict.* and assets/js/dictionary-data.js
assets/js/app.js            the entire client app (router, rendering, state)
img/<arasaac-id>.png pictograms
scripts/checks/check.js   the CI/local validation script
```

## Hosting

It is in [`CI-CD.md`](../../CI-CD.md): how it is published, the headers and the cache.

### What this means for code

- **No server-side runtime.** No Worker, no Functions, no edge
  handlers. Every feature you add has to run in the browser, or be
  pre-computed at content-edit time and shipped in a static file.
  This is why the validation pipeline, the content census, the
  pictogram search, and the translation injector are all `node
  scripts/*.js` invoked locally/CI, not server endpoints.
- **No env vars, no secrets at runtime.** The app makes no
  server-side calls; `OPENSYMBOLS_SECRET` (used by
  `scripts/content/search-pictogram.js` to talk to OpenSymbols) is only
  read from the developer's shell environment at content-edit time.
- **Cache is content-addressed by path, not hash.** HTML is cached
  per the default (so users see updates on reload); dictionary shards,
  CSS and images are cached for a year with `immutable`. Every generated
  file is listed in `assets/js/dictionary-data.js` with a `?v=` value equal to its
  first ten SHA-256 characters. Before the first render `assets/js/app.js` fetches
  only the active language's light index; a word's example sentences come
  from a small detail chunk fetched when the word is opened or played;
  `404.html` loads no dictionary at all (it only needs the language list).
  The application never depends on a fixed number of data files. If an
  index shard would approach the host's per-file limit, lower
  `INDEX_ROWS_PER_SHARD` in `scripts/build/build-dictionary-data.js`; do not put
  the whole dictionary back into a single file.

## Browser support

Sinonimia targets **evergreen desktop browsers** (Chrome, Edge,
Firefox) **plus Safari on macOS and iOS/iPadOS**. iPad is the most
common device in the project's intended occupational-therapy
settings, and iPhone users get only Safari by default — Safari
support is therefore not optional, it's part of the definition of
"works".

## The content, interface and logic split

- **`assets/js/i18n.js`** holds `I18N.<lang>` objects with only UI copy: button
  labels, headings, status messages. It is not dictionary content.
  `translate(language, key, variables)` looks up a key for a language,
  falling back to Spanish and then to the raw key if missing, and does
  simple `{placeholder}` substitution.
- **Dictionary data layers.** The people-edited source stays in
  `assets/js/data.<lang>[.<shard>].js` (listed, with hashes, in
  `assets/js/dictionary-manifest.js`; the ingestion pipeline and
  `scripts/content/content-status.js` read it). The browser never loads it.
  **`scripts/build/build-dictionary-data.js`** derives from it, per language:
  *index shards* `assets/js/dict.<lang>.idx.<n>.js` (rows of
  `[id, word, definition, synonyms, imageId, topic, searchAliases?,
  hiddenAliases?]`) and *detail chunks*
  `assets/js/dict.<lang>.det.<kkk>.js` (`[imageAlt, exampleWord, exampleText,
  synonymWord, synonymText, translationLinks?]` keyed by id; an entry lives
  in chunk `fnv1a(id) % 128`, computed identically by the builder and the
  loader). Translation links are resolved at build time (explicit
  `traduccion` first, unique-shared-pictogram fallback second), so showing
  "see it in English" never requires the other language's dictionary.
  **`assets/js/dictionary-data.js`** lists every generated file with its `?v=`
  hash. **`assets/js/dictionary-loader.js`** exposes `SinonimiaDictionary`:
  `loadIndex(language)` (all index shards in parallel, then builds the
  entries) and `loadDetail(language, entries)` (only the chunks those entries
  need, merged into the entries as `example`, `exampleSynonym`,
  `image.alt`, `translations`). Adding a language or splitting an existing
  one changes source data and the generated files, not `assets/js/app.js` or
  page-specific code. **After ANY change to a `assets/js/data.*.js` file run
  `node scripts/build/build-dictionary-data.js`, then bump `VERSION` in `sw.js`**
  (`assets/js/dictionary-data.js` is in `FILES`); `scripts/checks/check.js` fails when the
  generated files are stale.
- **Offline copy.** `sw.js` keeps two caches: the shell (`FILES`, tied to
  `VERSION`) and `sinonimia-data`, which holds the generated dictionary
  files keyed by their content-hash URL and is **never wiped by a `VERSION`
  bump** — a release that does not change the dictionary downloads none of it
  again, and a content batch downloads only the files whose hash changed.
  The worker learns the file list from `assets/js/dictionary-data.js`
  (`importScripts`). A few seconds after the first render (and never when
  the browser asks to save data or the connection is 2G) the page sends
  `{type: 'warm-dictionary'}`; the worker then downloads every index shard
  and detail chunk of both languages, four at a time, active language and
  indexes first, reports progress (`dictionary-offline` messages, shown in
  the footer `#offline-status`) and finally drops files of older dictionary
  versions. Pictograms (`img/<id>.png`, ~40 MB in total, ids listed in
  `assets/js/dictionary-data.js`) live in their own `sinonimia-img` cache, also
  untouched by `VERSION` bumps. They are stored as they are viewed; the
  whole set is downloaded **only when the person accepts** the footer offer
  (`#offline-images`, which states the size). The choice is kept in
  `localStorage` (`sinonimia-offline-images`) and later visits only complete
  what is missing; the offer never appears under data-saver. Offline,
  anything not stored yet shows the `offlineMissing` message instead of
  failing silently. `node scripts/browser/smoke-offline.js` proves the whole flow in
  a real browser (cold load fetches only one index, network cut, reload,
  word, game and language switch all work, nothing re-downloaded).
  The full step-by-step for a new language — including the `data-locales` and `data-title-<code>` attributes of the `prepaint.js` tag, the `about.js` whitelist and the
  parallel `data-lang-block` blocks on `about/*` and `404.html`, and
  the `languageName_<lang>` key that has to be added in **every**
  existing `I18N` block — is in [`languages.md`](languages.md) (or
  [`../es/idiomas.md`](../es/idiomas.md) in Spanish). That document is
  the canonical "how to add a language" reference; the product.md and
  technical.md sections are the short summaries.
- **`assets/js/app.js`** is a single IIFE containing the router, rendering, indexes,
  games, and application state. The search logic is encapsulated in
  **`assets/js/app-search.js`**, which receives state and indexes through getters.
  Neither module hardcodes a UI string or reads a specific language's data —
  both use `activeDictionary` (`= SinonimiaDictionary.entries(currentLanguage)`) and `t(key)`.

## Routing and view state

Hash-based, no History API: `#/`, `#/word/<id>`, `#/game`, `#/game/word`, `#/game/frase` and `#/game/unir`. The language is not in the hash: the engine reads it (`App.i18n.locale()`: `?lang=`, then the saved choice, then the browser). `route()` parses the hash, opens an old `#/<lang>/…` link once in the `?lang=` form, loads the language's index if needed, then
dispatches to one of the render functions. Exactly one of `#vista-lista` /
`#vista-detalle` / `#vista-juego` is unhidden at a time via `showView(name)`.
There's no virtual DOM and no diffing: every render function does
`innerHTML = ""` on its container and rebuilds it from scratch.

`currentLanguage` drives everything downstream: `buildIndexes()` rebuilds
the active dictionary's lookup tables (`entryById`, `entryByName` — the
latter used to cross-link a synonym to its own dictionary entry) whenever
the language changes. All persisted state (discovery progress, game score,
user-written sentences) is namespaced per language in `localStorage`, since
the two dictionaries are unrelated content — see the key names in
`product.md`'s architecture section.

## Dictionary entry shape

Every entry has: `id`, `word`, `image: {id, alt}`, `definition`,
`synonyms[]`, `example: {word, text}`, `exampleSynonym: {word,
text}`, `situacion`, and optionally `translation` and `searchAliases[]`.
Every field is
English (2026-09-17 rename — see the Naming exceptions section above)
except `situacion` itself, which stays Spanish on purpose. `situacion`
is one of eleven values shared across every language (`tramites`,
`salud`, `vida-diaria`, `finanzas`, `vivienda`, `trabajo`, `legal`,
`tecnologia`, `seguridad`, `educacion`, `conocimiento`) — it's a
filter key, not display text; its label per language lives in
`assets/js/i18n.js` as `topic_<situacion>`. The `word` field *inside*
`example` / `exampleSynonym` is the exact inflected/agreed form used
in that sentence (not necessarily the dictionary headword) — that's
what `createHighlightedSentence()` and `createSentenceWithBlank()`
search for, to highlight or blank it out.
`searchAliases[]` contains redundant derived forms that route to this entry;
it is separate from synonyms and is not used as a game answer.
`hiddenAliases[]` is computed by `apply-hidden-aliases.js` when the dictionary
is built; never write it by hand. It holds the synonyms of
`synonym-additions-<language>.json` that the easy-read version
(`data.<language>.manual-examples.js`) leaves out of `synonyms`. The search finds
the entry by them, but the entry never shows them. Words with an entry of their
own are left out.

`id` is the only field required to be unique — `word` isn't, on purpose:
a homograph (two unrelated meanings sharing one word, e.g. "pensión" —
retirement pay / a guesthouse) is modeled as two ordinary entries with the
same `word` and different `id`/`situacion`/`definition` (see "Palabras
con doble significado" in `product.md`). `entryByName` in `assets/js/app.js`
(keyed by normalized `word`, used to cross-link a synonym to its own
entry and to pick the two games' multiple-choice options) reflects this:
it maps a name to an **array** of entries rather than overwriting, so a
second entry with the same `word` never silently shadows the first.
Synonym cross-links that resolve to more than one entry render a link per
match instead of guessing; `pickDistractorEntries` additionally excludes
any entry whose `word` matches the target's, so a homograph's twin can
never appear as a same-looking distractor option in either game.

### `translation`: linking the same concept across languages

```js
translation: { en: "pension-payment" }                     // one equivalent
translation: { en: ["pension-payment", "retirement-work"] } // several EN words for one ES concept
```

`translation` is an **optional** object keyed by language code (the field
itself was named `traduccion` before the 2026-09-17 rename — the batch
tooling under `scripts/ingest/pipeline/` still uses `traduccion` as the
*batch-file* authoring key and translates it to `translation` on
insert, so hand-authored batch files keep the Spanish key). Its values
are the `id` of the equivalent entry in that language — a single string
for one-to-one links, or an array for one-to-many links (a Spanish word
with several valid English translations, or several Spanish words that
all map to the same English word). When set, `translation` is the
authoritative cross-language link; when not set, the shared-pictogram
fallback described in the next section applies.

When editing content, if an equivalent headword exists in the other language,
both entries should include the equivalent ids in `translation`. Keep the
link reciprocal when adding a relationship; use an array on the record that
links to multiple entries.

Synonym deduplication runs when the dictionary is loaded and built.
`scripts/ingest/pipeline/decisions/synonym-merges-<language>.json` records
approved editorial merges. The process adds the removed headword and its
synonyms to the canonical entry's `synonyms[]`, then omits the duplicate from
the generated index. The UI keeps the searched alias as the displayed title
and links to the same `id`. Matches from `audit-synonym-duplicates.js` are
candidates; confirm that they express the same sense before adding a merge.
Incorrect synonym links and related editorial corrections are recorded in
`synonym-corrections-<language>.json`.
Redundant derived forms use a separate path:
`search-alias-merges-<language>.json` stores the canonical id, removed ids,
and every approved search form. The builder moves those forms into
`searchAliases[]`, includes them in the search index, and displays them apart
from synonyms on the entry page. Games do not treat them as equivalent
answers. `audit-lexical-families.js` suggests suffix-based groups for review;
it never edits data or makes decisions. Every source form that would disappear
(headword, search alias, and synonyms) must be explicitly listed in `forms`, so
merging cannot silently drop search routes.

When a query exactly matches one unique search alias, the result card and
detail page use the searched form as the title and identify the canonical
headword. The link keeps the canonical `id`. If an alias is ambiguous, results
use each entry's headword so readers can distinguish the concepts.

Run `node scripts/ingest/pipeline/audit-lexical-families.js en --out
<path.json>` (or `es`) to create the review report. An approved decision has
this shape:

```json
{
  "canonical": "confirm-id",
  "reason": "The derived form adds no distinct concept in this context.",
  "aliases": [{ "id": "confirmer-id", "forms": ["confirmer"] }]
}
```

The alias must have a reviewed definition and must not collide with another
headword. `forms` must list every form that will disappear from the removed
entry, including any that currently appear as synonyms.

Exact matches for a headword, synonym, or search alias take priority over partial matches
inside definitions and other phrases.

Why is this field needed when ARASAAC pictograms already link concepts
across languages? Because ARASAAC has only one "money" pictogram, one
"document" pictogram, one "pen" pictogram, etc., and the dictionary has
many unrelated words that share each of those — so the unique-pictogram
fallback can only resolve a fraction of the entries. `translation` is
where the human editor disambiguates the rest. `scripts/checks/check.js`
checks the shape (object keyed by language code, values are strings or
arrays of strings) and that every referenced id exists in the target
language's dictionary.

## Pictograms: OpenSymbols-first, with per-bank credits

Every entry's `imagen.id` is a numeric pictogram id. Images are stored and
served locally as `img/<id>.png` (not hotlinked). Most current pictograms
come from **[ARASAAC](https://arasaac.org)**, the public bank maintained by
the Government of Aragón and authored by Sergio Palao. A search result from
OpenSymbols can also come from another bank, such as The Noun Project or
Twemoji. Two entries in the same or different languages can share an
`imagen.id` when they use the same concept image.

ARASAAC's license (CC BY-NC-SA) requires attribution and forbids commercial
use without ARASAAC's permission. Other banks have their own terms. Keep the
bank, author, and license details for each selected image in the page footer
(`footerCreditsHtml` in `assets/js/strings.es.js` and `assets/js/strings.en.js`).

**Finding a pictogram**: run `node scripts/content/search-pictogram.js "<term>" es`.
It tries **[OpenSymbols](https://www.opensymbols.org)** first — an
aggregator that queries ARASAAC, Sclera, Mulberry, and other open-licensed
banks behind one API, searchable directly in Spanish (`locale=es`) — using
a personal, free "shared secret" (requested at
https://www.opensymbols.org/api) read from the `OPENSYMBOLS_SECRET`
environment variable. Never commit that secret.

```
OPENSYMBOLS_SECRET=xxxx node scripts/content/search-pictogram.js "corregir un error" es
```

If you already have a short-lived access token (the JSON the secret
exchange returns, e.g. `{"access_token": "temp::...", "expires": "..."}`),
pass it as `OPENSYMBOLS_TOKEN` instead — the script skips the exchange
step and uses the token directly. Useful when the token was generated
ahead of time by another tool:

```
OPENSYMBOLS_TOKEN=temp::... node scripts/content/search-pictogram.js "corregir un error" es
```

**The script automatically falls back to ARASAAC's own public API** (no
key needed, `searchArasaac()` in the script) whenever OpenSymbols isn't
usable: neither `OPENSYMBOLS_SECRET` nor `OPENSYMBOLS_TOKEN` is set, the
OpenSymbols token/search request fails (bad secret, network error, rate
limit, service down), or OpenSymbols returns zero results for the term.
That fallback is why the script also works with no setup at all:

```
node scripts/content/search-pictogram.js "corregir un error" es
```

Either path only lists candidates (bank, license, author, image URL) for a
human to review; nothing is downloaded or picked automatically.

**Multi-license caveat**: an OpenSymbols result can come from a bank with a
different license (e.g. Sclera is CC BY-NC, Mulberry is CC BY-SA — check each
result's `license` and `author` fields). Keep the footer credits accurate as
images are added. Don't add an image without recording its bank, author, and
license in the same change.

Whichever path finds it, check `img/` first — the concept you need might
already be there.

**The order of assignment: library, category, default generic**. Some words —
mostly abstract legal/financial/administrative terms (*tributario*,
*vencimiento*, *hipotecar*) — have no non-schematic pictogram in ARASAAC,
full stop. Confirm this before falling back, don't assume it: try the
word itself, its `sinonimos`, and a couple of synonyms of the definition
against `search-pictogram.js` (OpenSymbols + ARASAAC). Verified by hand
across a real batch: of 18 terms with zero ARASAAC hits, 16 also
returned zero OpenSymbols results across every bank it aggregates — for
this class of word, there is often genuinely nothing to find, in any
bank.

When that's confirmed, don't leave the entry on whatever image the
ingest pipeline happened to have on hand — that's how earlier batches
ended up with entries pointing at a specific cathedral or a Christmas
Yule log for a finance term, which is worse than an honestly generic
icon. The image is always assigned in the same order, and
[`scripts/content/pictogram-fallbacks.js`](../../scripts/content/pictogram-fallbacks.js)
is the only place where that order is resolved:

1. **Library**: a real pictogram from ARASAAC (searched directly on
   `api.arasaac.org`, with OpenSymbols as the cross-check). It is only
   accepted when the term matches one of the pictogram's own keyword tags
   exactly: a match on a fragment of the term produces confidently wrong
   pictures, and that is the rule `search-pictogram.js` and
   `fix-generic-images.js` both apply.
2. **Category**: the deliberate generic of the entry's own category, from
   [`scripts/content/category-pictogram-defaults.js`](../../scripts/content/category-pictogram-defaults.js).
3. **Default generic**: the generic image of
   [`scripts/content/generic-pictogram-default.js`](../../scripts/content/generic-pictogram-default.js),
   for the categories that have no generic of their own.

Two rules come with that order, and both of them come from entries that came
out wrong:

- **A generic id is never a library hit.** The category generics are real
  ARASAAC pictograms, and some of them are also the exact match for a word of
  the dictionary: 12260 is the `seguridad` generic and ARASAAC also returns
  it for "protection". Accepting that id as a library hit does not give the
  word's own picture, it gives the generic of another category, so
  `fix-generic-images.js` drops those ids before it decides.
- **A generic never replaces a real pictogram.** The pass only improves: an
  entry that already has a picture that is not a generic keeps it. The
  generated index is one step behind the shards, so the write phase checks
  what the shard really holds before it writes.
- **A filler picture is not a picture.** 34557 (ARASAAC's "person" figure) was
  written as a filler in the editorial corrections, so hundreds of entries
  about fires, contracts or medicines showed a person, with an alt text that
  described the word instead of the drawing. Those ids live in
  `PLACEHOLDER_IDS`
  ([`scripts/content/pictogram-fallbacks.js`](../../scripts/content/pictogram-fallbacks.js)),
  and the entry is decided again as if it had no picture at all: library,
  then category, then the default generic. A filler id is never accepted as a
  library hit either.

The category generics are these:

| category | pictogram id | concept (es) | concept (en) |
| --- | --- | --- | --- |
| `tramites` | 21802 | documentos para hacer un trámite | documents for a procedure |
| `salud` | 2467 | atención médica | medical care |
| `vida-diaria` | 7024 | una palabra del diccionario | a dictionary word |
| `finanzas` | 8506 | billetes de dinero | banknotes |
| `vivienda` | 2317 | una vivienda | a home |
| `trabajo` | 11457 | trabajo y empleo | work and employment |
| `legal` | 11291 | un asunto legal | a legal matter |
| `tecnologia` | 11459 | tecnología | technology |
| `seguridad` | 12260 | protección, seguridad | protection and safety |
| `educacion` | 8098 | educación | education |
| `conocimiento` | 2450 | información y conocimiento | information and knowledge |
| `sociedad` | 8693 | sociedad | society |
| `personas` | 34559 | persona | person |
| `naturaleza` | 20389 | naturaleza, medio ambiente | environment, nature |
| `historia` | 39843 | época, periodo | era, period |
| `arte` | 2360 | cuadro | painting, picture |
| `comida` | 4610 | comida, alimentos | food |
| `deportes` | 7010 | deporte, deportes | sport, sports |
| `comunicacion` | 2586 | teléfono, móvil | mobile phone, cellphone |
| `religion` | 3118 | iglesia, templo | church, temple |
| `juegos` | 9813 | juguetes | toys |
| `ciencia` | 8119 | experimento | experiment |
| `transporte` | 2339 | coche, automóvil | car, auto |
| `convivencia` | 6241 | vecinos, vecindario | neighbours, neighbourhood |
| `ideas` | 6019 | tener una idea, inventar | have an idea, invent |
| `literatura` | 11258 | escritor | writer |
| `musica` | 11311 | música | musician, instrumentalist |
| `idioma` | 3345 | hablar, conversar | speak, talk |
| `emociones` | 11476 | sentimientos | feelings |
| `tiempo` | 22631 | tiempo | time |
| `relaciones` | 8488 | amistad | friendship |
| `familia` | 2392 | familia | family |
| `cuerpo` | 2728 | cuerpo | body |
| `materiales` | 7127 | herramientas | tools |
| `regional` | 5505 | mapa | map |
| `agricultura` | 38079 | agricultura, cultivo | agriculture, farming |
| `construccion` | 35859 | construcción | building, construction |
| `ropa` | 7233 | ropa | clothes |
| `guerra` | 12256 | guerra | war |
| `energia` | 23823 | batería | battery |
| `electricidad` | 2285 | bombilla | light bulb |
| `matematicas` | 10260 | clase de matemáticas | maths class, mathematics |
| `tauromaquia` | 2595 | toro | bull |
| `accion` | 32067 | acción | action, actions |
| `celebrations` | 7099 | fiesta, celebración | party, celebration |
| `politica` | 6631 | votar | vote |

The default generic is 7107 (a picture, claiming nothing about the word), for
the categories that have no generic of their own.

The dictionary grew its category vocabulary by hand over hundreds of ingest
rounds, so the same category shows up in several spellings: the Spanish and
the English name (`salud` / `health`), with and without the accent (`música` /
`musica`), hyphenated and spaced (`vida-diaria` / `vida diaria`).
[`scripts/content/category-pictogram-aliases.js`](../../scripts/content/category-pictogram-aliases.js)
maps them to the canonical categories of the table, so an entry in `music` and
an entry in `música` show the same picture.

**The pass that hands the pictures out**.
`node scripts/ingest/pipeline/picto-review/audit-generic-images.js` counts the
entries still on a generic image (their own category's, another category's, or
the default one) and reports the categories with no generic of their own.

`node scripts/ingest/pipeline/picto-review/fix-generic-images.js [es|en|all]`
walks those entries and applies the order above: it searches the library and,
when there is nothing, falls back to the category and then to the default
generic. It runs in two phases, because they cost very different amounts:
`--phase=decide` searches the banks and records a decision for every entry
(the slow part), `--phase=apply` writes those decisions into the source
shards. It is resumable — it records what it did with every entry in
`scripts/ingest/wip/generic-images-state.jsonl`, so a second run picks up
exactly where the first stopped, and a search that failed is decided again
on the next run. Before writing, it checks that the shard is
still a valid script with the same entries; a rewrite that breaks something
leaves the file untouched and says so.

An OpenSymbols result from another bank (Mulberry, Sclera, Tawasol) is never
applied on its own: its id belongs to that bank's own id space and would
collide with ARASAAC's, which is the one the app stores as `img/<id>.png`.
Those candidates go to `scripts/ingest/wip/generic-images-review.md`, for
whoever can review them to apply them by hand, with their credits. Because
that cross-check cannot change an assignment and its search endpoint is far
slower than ARASAAC's (measured: ~6.7 s per search against ~0.12 s), it is
opt-in: `--opensymbols` adds it to a decide pass, and it is meant to be run
over the entries that fell back to a category pictogram, as a second pass.

**The entries whose picture is written somewhere else.**
The apply phase rewrites the picture where it is written, which works when the
entry writes its id inside its own object (`{id:"x",…,image:{id:…,alt:…}}`).
Some entries do not: the picture lives in a shared helper (`add("x",…)`), it is
inherited from another entry (`image:{...other.image}`), it is set in an update
map keyed by the id (`{"x":{…,image:{…}}}`), or the update does not mention the
picture at all and the entry keeps the one it was born with. In those cases
the rewriter cannot reach the field, and the entry keeps its generic picture.
`node scripts/ingest/pipeline/picto-review/apply-image-overrides.js` closes
them: it writes the decided picture in an explicit block, appended to the last
shard that mentions the entry, so the block runs after every write of that
entry. The block is marked with a sentinel comment, so the pass can be run
again and it rewrites its own block instead of piling blocks up, keeping the
entries it already held. The entries the dictionary adds on top of the shards
— the editorial corrections and the rebase overlay — are written by the apply
phase itself, in the same files.

**The pass never leaves an entry worse than it found it.**
Two rules make that true, and both of them come from entries that came out
wrong: a generic id of the project is never a library hit, and a generic never
replaces a real pictogram (see the order of assignment above). The census of
the pass — the list of entries that are on a generic image — is taken from the
sources loaded in order (`loadProductionDictionaries`), not from the generated
index: the index is one step behind the shards, and a census taken from the
index mistakes the entries that already have a real pictogram for the ones
that have none, and the pass writes a generic over them. Before writing, the
apply phase checks which picture the entry really has in the shard, and when
that picture is not a generic, it leaves it alone.

`node scripts/ingest/pipeline/picto-review/repair-generic-images.js [es|en|all]`
repairs the entries that already ended up that way: it decides them again with
the fixed rule (`--step=decide`), writes the result into the shards, the
editorial corrections and the rebase overlay (`--step=apply`), and closes the
override block (`--step=override`). It compares the picture every entry shows
now with the one it showed in HEAD, both read from the same sources
(`scripts/ingest/explore/effective-images.js`), not from the generated index.

## Gamification

Word-of-the-day, "surprise me", a discovery progress bar, a free-text
"write your own sentence" box, and two multiple-choice games
(`renderWordGame`, `renderSentenceGame`, reached through `renderGameMenu`)
all live in `assets/js/app.js`, all read from `activeDictionary`, and none of them
special-case a language. `product.md` documents the rules that constrain
any future gamification (never hide content behind an interaction, never
make a game punitive) — read it before adding a third game.

Achievements: the storage, the unlock date and the rule that an achievement is never taken
away come from the shared engine `assets/js/achievements-engine.js` (`window.ApptonomiaAchievements`), a
byte-identical copy of `apptonomia/scripts/suite/achievements-engine.js`. `assets/js/achievements.js`
keeps only Sinonimia's six rules, the progress they read (`check`) and the notice text. `assets/js/app.js`
calls `checkAchievements` at every progress event, and `registerGameAnswer` passes the answer streak
on every game answer. Most achievements are derived from progress already saved, so earlier progress
counts too. The key `sinonimia-logros` keeps the `{ id: timestamp }` shape it had before the
migration. "Clear my data" erases the achievements with the rest of the `sinonimia-` prefix.

Each achievement is announced once, when it is earned, as the suite policy says
([`spec.md`](spec.md) §2.6), and no page lists them:

- `placeAchievementNotice` puts the empty notice (`#achievement-notice`, `role="status"`) in the view:
  under the title of the word or under the result of the game. `announceAchievements` writes the
  text (`achievementNew`) a moment later, so a screen reader reads it.
- An achievement earned together with a sentence star shows in the celebration screen, because that
  screen covers the word.
- Credit for earlier progress, at start-up or on a language change, is not announced.

## Validation (`scripts/checks/check.js`)

Zero-dependency Node script, run locally and in CI
(`.github/workflows/validate.yml`) on every push/PR. It checks, in order:
JS syntax of every file; CSS brace balance; that every dictionary entry has
a unique id, a valid `situacion`, an `imagen.id` with a matching file under
`img/`, and `example`/`ejemploSinonimo` whose `palabra` is a real
(accent-insensitive) substring of their own `texto`; that every `t()` key
`assets/js/app.js` uses exists in every `I18N` language block; that every DOM id
`assets/js/app.js` looks up with `getElementById` exists in `index.html`; that
the source manifest lists every shard exactly once and each `?v=` value
matches that shard's content hash; that the generated `assets/js/dict.*` files and
`assets/js/dictionary-data.js` are exactly what `scripts/build/build-dictionary-data.js`
produces from the source (no stale, missing or hand-edited file) and that the
loader and the builder pick the same detail chunk for every id; that
any `traduccion` field on an entry is well-formed (object keyed by
language code, values are strings or arrays of strings) and references
ids that exist in the target language's dictionary; and that neither
`index.html` nor `assets/js/i18n.js` contains any of a blocklist of
disability/therapy-related terms (the user-facing product's non-negotiable
rule from `product.md` — `assets/js/data.*.js` is deliberately exempt, since a
disability-related bureaucratic term could be a legitimate future entry).

The checks of the dictionary (its entries, the hash of each shard and the
generated files) are in `scripts/checks/dictionary-check.js`. They take
minutes, so a pass is recorded in the `.git` folder and they are skipped while
the files they read, the code included, are the same. CI always runs them, and
so does `node scripts/checks/check.js --all`. A new file that these checks read
must be added to `INPUTS` in that script.

## Growing the content (`scripts/content/content-status.js`)

A second zero-dependency script, separate from validation: it reports word
counts per `situacion` category and per language, flags categories below
the 8-word threshold, and (with `--detail`, optionally scoped with
`--categoria <topic>` and `--lang <es|en>`) lists every existing headword
with its synonyms, definición and example, so a new entry doesn't
duplicate a concept or recycle an illustrative scenario already covered —
all without opening the megabyte-plus `assets/js/data.<lang>.js` files directly.
It's the bookkeeping half of content growth — it deliberately does
not draft definitions, since that requires the editorial judgment described
in `product.md`'s "Process for expanding content", which this script's
output feeds into.

Read the script before changing the data-file format: it encodes the
invariants that format relies on, in executable form.

## Accessibility

Text size, theme and high contrast are not implemented in the app: they are
painted by the shared settings drawer (`assets/js/locale-picker.js`, the ⚙️ in the
header, same component as the other 7 suite apps), which writes
`data-a11y-text`, `data-theme` and `<html>`'s `font-size` and persists
everything under `sinonimia:locale:accessibility`. High contrast is a third
theme (`data-theme="contrast"`), not a class of its own — so the app must not
add its own text-size or contrast buttons next to the gear, because two paths
to the same setting end up producing two different themes. Dynamic UI regions
(`#results-info`, the "your sentence saved" notice, game feedback) use
`aria-live="polite"`; focus is moved to the new view's heading on every
navigation (`h2.focus()`).

## Hidden routes

### `/about/`

Public-facing presentation of the project, aimed at organizations,
funders, journalists, and new contributors who want to understand what
Sinonimia is without opening the source code. Five sections: the
project's origin (including the occupational-therapy/intellectual-
disability context that `index.html` never names), the six non-negotiable
principles (easy-read language, synonym repetition, ARASAAC pictograms,
non-punitive gamification, multi-language architecture, sober technology),
how the site is built (static, no backend, `localStorage` only, GNU AGPL v3.0 +
CC BY-SA 4.0), the current dictionary stats per IADL area, and how to
help. The footer links back to the dictionary (`../index.html`).

**No public link points at it**: not from `index.html`, not from
`README.md`/`README.es.md`, not from anywhere in `doc/`. It's reached only
by typing the URL, and carries `<meta name="robots" content="noindex,
nofollow">`. Keep it up to date, in both languages, whenever the word
counts or the design principles change — but never add end-user-facing
text there in a way that implies it's linked from the product; that page
is not for the person using the dictionary.

<!-- suite:technical:begin -->
## C. Common technique of the suite

This block is the same in every app and is locked: it is changed in
`apptonomia/doc/templates/doc/en/technical.md` and replicated. What an app does differently is in the rest of
this document, with the reason.

### C.1 The shape

- Every app is a **static site**: HTML, CSS and JavaScript with no frameworks and no build step. The root of
  the repository is what gets published.
- **Every page is a real address.** Navigation uses `<a>` links. The inner screens of a single-page app follow
  the contract in `apptonomia/doc/en/single-page-app.md`.
- `about/`, `legal/`, `celebration/` and `404.html` have the same shape in all of them. There is no settings
  page: the settings and the data deletion are in the gear drawer.
- The type of the app is `shape`, in `app.config.json`; `check-shape.js` checks what it requires.

### C.2 The shared code

- A component that two apps use is defined **once** in `apptonomia/scripts/suite/` and copied. The copy is never
  edited by hand: `scripts/checks/suite.lock.json` holds its record and the lint fails if it changes.
- There are two kinds of copy: the whole file, and the block between the `suite:<name>:begin` and
  `suite:<name>:end` markers. What is outside the markers belongs to the app.
- Scripts are classic and hang from `window.App`. The load order is part of the contract: first the core, then
  the texts, then the data and last the logic.

### C.3 Data on the device

- Only `localStorage`, `sessionStorage` or IndexedDB. No server, no accounts and no cookies.
- Every key carries the app's own prefix. The deletion is limited to that prefix;
  `localStorage.clear()` is never used, because it would delete data of others.
- What is saved and what is not is decided in [`spec.md`](spec.md) §2.4.

### C.4 What is not done

| No | Why |
|---|---|
| Run-time dependencies. `package.json` only has test tools | The app has to keep working without maintenance |
| Resources from other domains: CDN, fonts, analytics or APIs | Privacy and offline use |
| ES modules (`<script type="module">`) | The app can be opened from `file://` |
| Merging `about/` or `legal/` into `index.html` | It was tried and withdrawn: it broke the navigation |
| Interface text inside the HTML or the logic | It goes in `strings.<locale>.js` |
| Repeating `i18n.md` or `CI-CD.md` here | Two copies end up saying different things |

### C.5 Browsers

The current versions of Chrome, Edge, Firefox and **Safari, on iPhone and iPad too**. A feature Safari does not
have needs an alternative that does the same.

### C.6 Before calling a change done

`npm run lint` while editing and `npm run validate` before integrating. Then open in the browser what was
touched.
<!-- suite:technical:end -->
