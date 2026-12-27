# Languages — extending Sinonimia to more languages

> **Policy**: Sinonimia is a multilingual dictionary. Spanish (`es`) and
> English (`en`) are the two **defaults** shipped today, and the
> architecture is designed so that adding a third — or fourth — language
> requires **no changes at all to `assets/js/app.js`**. This document is the
> step-by-step for extending to a new language (and for keeping an
> existing one healthy).
>
> **Other language**: [Español](../es/idiomas.md)
>
> See [`product.md`](product.md) for *what* Sinonimia is and the content rules
> every entry must follow; see [`technical.md`](technical.md) for the
> full code architecture. This document is the third pillar: it assumes
> you've read both, and only documents the cross-cutting rules that
> govern multi-language support.

---

## 1. Policy

Sinonimia's content policy is "as many languages as there are
contributors willing to keep them healthy". Today the dictionary ships
in Spanish and English; the architecture makes the cost of adding a
new language almost entirely editorial (write the words, translate the
UI), not engineering — that's a deliberate design choice.

What this policy is **not**:

- It is **not** "auto-translate one language from another". Each
  language's dictionary is written from scratch in that language,
  picking the words that are genuinely hard **in that language** (see
  "Why we don't translate word-for-word" in [`product.md`](product.md)'s
  "Process for expanding content").
- It is **not** "translate the UI and call it a day". A new language
  needs a real glossary of words in it; the dictionary is the product,
  not the chrome around it.
- It is **not** "symmetric". A language may legitimately have words that
  don't exist in any other (a bureaucratic term unique to one
  country's administration), and a Spanish/English word may have no
  equivalent in the new language at all. `traduccion` is optional and
  one-to-many.

## 2. Why the architecture already supports it

`assets/js/app.js` is intentionally **language-agnostic**. Concretely:

- `AVAILABLE_LANGUAGES = SinonimiaDictionary.languages` — every language
  listed in the generated `assets/js/dictionary-data.js` is automatically a
  working language.
- `translate(language, key, variables)` looks up `I18N[language][key]`
  with Spanish → English → raw-key fallback, so the UI never breaks
  because a key is missing in one language.
- The hash router carries only the route: `#/` (the list), `#/word/<id>`, `#/game`, `#/game/word`, `#/game/frase` and `#/game/unir`. The language is never in the hash. A link to another language is `?lang=<code>#/word/<id>`, and an old `#/<lang>/…` link opens once in the `?lang=` form.
- Search, the alphabet filter, the topic filter, word-of-the-day,
  "Surprise me", both games, the progress bar, and the
  "write-your-own-sentence" feature are all driven by
  `activeDictionary = SinonimiaDictionary.entries(currentLanguage)`. None of them
  special-case `es` or `en`.
- `localStorage` is automatically namespaced per language (`…-aprendidas-<lang>`,
  `…-juego-aciertos-<lang>`, `…-mis-frases-<lang>`), so a new
  language starts with a clean slate and never collides with another.
- `scripts/checks/check.js` runs over **every** language in a single pass:
  adding a new language extends the same checks automatically.

What this means: a new language is a content + UI-copy exercise, not
a refactor. The only files you may need to **edit** are listed in
section 3; the only files you may need to **create** are listed in
section 4. Nothing in `assets/js/app.js`, `assets/css/styles.css`, or `scripts/`
changes.

## 3. Files that must change when adding a language

The order matters — the validator (`scripts/checks/check.js`) is the last
gate, and it fails if any of these steps is missed.

### 3.1 `assets/js/strings.<code>.js` — UI copy

There is one file per language: `strings.es.js` and `strings.en.js`. This guide
calls the texts of all of them `I18N`. To add a third:

1. Copy `strings.en.js` (or `strings.es.js`) as `strings.<code>.js`, with the
   ISO 639-1 code of the new language (e.g. `ca`, `gl`, `eu`, `fr`, `pt`, `de`).
2. Change the code in its `App.i18n.register(…, "<code>")`, load the file next to
   the other two in every page that has them, and add the code to the constants
   of `assets/js/i18n.js`: `SUPPORTED_LOCALES`, `LOCALE_TAGS` and `NATIVE_NAMES`.
3. Translate **every key** — don't leave any string in another
   language. The validator checks key-parity, not value parity, but a
   half-translated UI is worse than no translation at all.
4. Add a `languageName_<code>` key: this is the human-readable name
   the new language uses for itself in the **"Ver en {idioma}:
   {palabra}"** cross-language link. Today:
   - `languageName_es: "español"`
   - `languageName_en: "inglés"`
   For a new `strings.ca.js`: `languageName_ca: "català"`. Add it to **every
   existing file** too — that's how the cross-language chip reads the
   target language's *own* name for itself instead of a fallback.
5. Adjust `htmlLang` to the new language's locale. This drives the
   `<html lang="…">` attribute set by `assets/js/app.js`'s boot path, which
   screen readers and search engines rely on.
6. If the language reads right-to-left (e.g. `ar`, `he`, `fa`),
   document here that `assets/css/styles.css` needs a `dir="rtl"` rule for
   `<html>` in that language — this is the one piece of CSS that
   genuinely varies per language, and the only one `scripts/checks/check.js`
   doesn't catch automatically.

### 3.2 `assets/js/data.<code>.js` — the dictionary

New file. The shape of an entry is documented in
[`technical.md`](technical.md) under "Dictionary entry shape", and the
comment at the top of `assets/js/data.es.js` lists every field with an
example. Two rules specific to multi-language content:

- **`situacion` is a shared key across every language.** Pick from
  `tramites`, `salud`, `vida-diaria`, `finanzas`, `vivienda`,
  `trabajo`, `legal`, `tecnologia`, `seguridad`, `educacion`. These ten
  categories are the **IADL areas** (see [`product.md`](product.md)), the framework
  occupational therapy uses for adult-life autonomy — they are not a
  domain taxonomy, and they don't change with the language. If a
  category is genuinely missing for the new language's culture, do
  **not** invent a new one for a handful of words; see "When to add a
  new `situacion`" in [`product.md`](product.md) for the threshold (a real
  handful of words that justifies it, and a `topic_<key>` label added
  in **every** `I18N` block in the same commit).
- **`traduccion` is optional.** When set, it's the authoritative
  cross-language link. When absent, the shared-pictogram fallback in
  `assets/js/app.js` (each `imagen.id` is unique within each language, so two
  entries with the same pictogram link) picks the link. Because
  ARASAAC has only one "money" / "document" / "pen" pictogram, the
  fallback resolves only a fraction of cross-links — for most entries
  in a third language, you'll want to write `traduccion` by hand in
  both directions (`<code>` entries pointing at `es`/`en` ids, and
  `es`/`en` entries pointing back at the new `<code>` ids where
  equivalents exist).

The header of each data file also says so explicitly — read it before
adding the first entry.

### 3.3 `index.html` — script tag, language button, meta tags

Two additions, in this order (the manifest and loader must run before
`app.js`):

1. Add the language's ordered data shard(s) to
   `assets/js/dictionary-manifest.js`. The first shard creates
   `DICCIONARIOS.<code>` and later shards append with `concat`; each `src`
   must carry the ten-character content hash. Then run
   `node scripts/build/build-dictionary-data.js`: it generates the `dict.*` files
   and `assets/js/dictionary-data.js`, which `assets/js/dictionary-loader.js` reads,
   so pages do not gain one hardcoded script tag per shard. If a shard nears the
   host's per-file limit, split it and add the new file to the manifest.
2. The language is no longer added with a button: the page mounts the shared
   dropdown in `<div id="locale-picker"></div>` and declares the languages in
   its `locale-picker-config.js`.
   `<button type="button" class="lang-btn" data-lang="<code>" aria-pressed="false"><FLAG/NATIVE LABEL></button>`.
   - The button label is the **endonym** (the language's name for
     itself), not "Catalan" or "Spanish" — `Català`, `Español`,
     `English`, `Português`. This is the convention used by the
     existing buttons.
   - Don't translate `data-lang`: it's the URL token, and route
     segments are deliberately not translated (see
     [`technical.md`](technical.md) — "Naming exceptions").

The `<html lang>` attribute is set dynamically by `assets/js/app.js` from
`I18N[currentLanguage].htmlLang`, so it doesn't need to be hardcoded
in the HTML.

### 3.4 `about/index.html` and `legal/index.html` — dual-language blocks

These pages are built as parallel `data-lang-block="<code>"` blocks
(one per language), not via `I18N`. They ship their own `about.js`,
which:

- Reads `?lang=…` from the URL to deep-link to a specific language,
  with an `if (requested === "es" || requested === "en")` whitelist
  at the top.
- Sets `<html data-lang="<code>">` and toggles which
  `data-lang-block` is visible via CSS (`[data-lang-block]` rules at
  the bottom of `assets/css/styles.css`, scoped to `.page-about` /
  `.page-privacy`).

When adding a language:

1. **Whitelist the new code in `about.js`**: extend the `if`
   condition so `?lang=<code>` is accepted and the `data-lang`
   attribute is set on `<html>`. Without this, deep links to the new
   language silently fall back to whatever was already on `<html>`.
2. **Add `data-lang-block="<code>"` parallel blocks**: for every
   element that currently has `data-lang-block="es"` and
   `data-lang-block="en"` (headings, paragraphs, buttons, footer
   note), add a third block in the new language. Visibility is
   controlled by CSS attribute selectors keyed on the root's
   `data-lang`, so the new block will automatically appear when the
   new language is picked.
3. **Add the title and the screen reader names**, which cannot go in
   blocks: `data-title-<code>` on `<html>` and `data-aria-<code>` on
   every element that has `data-aria-es`.
4. Same applies to `legal/index.html`.

This is the **only** page family that uses `data-lang-block` instead
of `I18N`; everything else goes through the central `t()` helper.
Don't move the about pages to `I18N` as part of adding a language —
keep the convention as it is, and just add a parallel block plus
the whitelist entry.

### 3.5 `assets/js/prepaint.js` — pre-paint language

`prepaint.js` is the suite's shared script, copied byte for byte from `apptonomia/scripts/suite/prepaint.js`. It runs synchronously from `<head>` before the first paint, so an English-speaking user does not briefly see Spanish content. It sets `<html lang>` and, when its tag configures them, the document title and meta description. Its settings are data attributes on its own `<script>` tag: `data-storage-key`, `data-locales`, `data-default`, `data-hash-locale`, and `data-title-<locale>` and `data-description-<locale>`. The script holds no copy of the strings: the engine (`assets/js/i18n.js`) translates the page when it loads.

When adding a language:

1. Add the code to `data-locales` on the `prepaint.js` tag of `index.html` and of every page that carries it, in the order you want. On `index.html`, also add `data-title-<code>` and `data-description-<code>` with the same text as `I18N.<code>`. If they drift, the title and meta description flash between the pre-paint and the post-`app.js` versions. `scripts/checks/check.js` does not enforce that match.
2. Add the new code to the `AVAILABLE` array — otherwise
   `resolveLang()` will silently fall back to the default for
   matching browser locales and hash routes.

### 3.6 Other touchpoints

- **`404.html`**: contains the same `data-lang-block` blocks for ES
  and EN. Add a third block in the new language.
- **`README.md`** and **`README.es.md`**: when the dictionary reaches
  the threshold described in
  [`product.md`](product.md) → "Process for expanding content", add a
  short "Try it" sentence in the new language.
- **`doc/en/product.md`** / **`doc/es/producto.md`** and **`doc/en/technical.md`** /
  **`doc/es/tecnico.md`**: add a one-line note in the multi-language
  section pointing at this document, if the existing text is updated.

## 4. Files that don't change

Worth listing explicitly, because "what does NOT need to change" is
where the architecture decision shows up:

- **`assets/js/app.js`** — never. If you find yourself wanting to edit it
  for a new language, that's a bug in this document, not in
  `app.js`. Read it again.
- **`assets/css/styles.css`** — except for the RTL caveat in 3.1 step 6.
  The language selector, the topic pills, the search box, the games,
  and the typography rules are language-agnostic.
- **`scripts/checks/check.js`** — it iterates over `Object.keys(I18N)` and
  `Object.keys(DICCIONARIOS)` automatically. It will, however,
  **flag** a new language that doesn't satisfy the existing checks
  (every entry has a unique id, a valid `situacion`, a pictogram file,
  examples that match the headword). A red CI is expected on the
  first commit of a new language; iterate until it's green.
- **`scripts/content/content-status.js`** — counts words per `situacion` per
  language. A new language starts at 0; the script will suggest the
  nine categories in order of need.
- **The CSP in `_headers`** — no language-specific sources.
- **Routing / URL grammar** — route tokens (`word`, `game`) are
  not translated on purpose. URLs stay
  `#/word/<id>` for every language.

## 5. Cross-language linking — `traduccion` and the pictogram fallback

`assets/js/app.js` resolves cross-language links in two passes; both are
documented in detail in [`technical.md`](technical.md) under
"Dictionary entry shape → `traduccion`: linking the same concept
across languages". The summary relevant to a new language:

1. **Pass 1 (preferred)**: an entry's `traduccion.<code>` field lists
   the `id`s in the target language that mean the same concept. For
   a Spanish word with several valid Catalan translations, use an
   **array** of ids (`translation: { ca: ["foo", "bar"] }`).
2. **Pass 2 (fallback)**: if `traduccion` doesn't mention a
   language, fall back to "both entries share a unique pictogram".
   This works only when each language has exactly one entry per
   pictogram; ARASAAC has only one "money" pictogram, so it can't
   resolve many entries on its own.

In a new language, the typical sequence when adding a word is:

1. Decide on the headword and `situacion`.
2. Look up the equivalent (if any) in `es` and `en` by id, and add
   `translation: { es: "<id>", en: "<id>" }` to the new entry.
3. Add `translation: { <code>: "<new-id>" }` to the existing `es`/`en`
   entries so the link works in **both** directions. A link only
   written on one side is half a link.
4. Only if the new word genuinely has no equivalent in `es` or `en`
   (a culture-specific term) skip this step — and don't invent an
   artificial equivalence to fill the gap.

## 6. Per-language persistence and why it's automatic

`localStorage` keys are namespaced by language code (`…-<lang>`),
because the three things the app saves — discovered words, game
correct-answer counts, "your own sentence" per word — are content of
that specific dictionary, not of the user. The namespacing is
hardcoded in `assets/js/app.js` and uses `currentLanguage` as the suffix.
Practical consequences:

- A user with progress in `es` and `en` who switches to a new `ca`
  starts at zero in `ca`. That's correct: they haven't discovered
  any Catalan words yet.
- Renaming the language code (`ca` → `cat`) silently loses the saved
  progress for that language. Don't rename a code after launch — the
  URL token, the `I18N` key, the `DICCIONARIOS` key, the data-file
  name, the `<script>` tag's filename, the `data-lang` attribute,
  and the `localStorage` suffix are **all the same string**, and
  they're all persisted state contracts.

## 7. The cross-language UX: switching language loses the word

`assets/js/app.js`'s router intentionally goes back to the **list view** in
the new language when you switch languages, instead of trying to
translate the word you were looking at. This is a design choice, not
a bug:

- A given headword often doesn't exist in the other language.
- The two dictionaries aren't aligned 1:1 (English may have a word
  Spanish doesn't, and vice versa).
- "Translate this word" is exactly what the user was using the site
  to avoid.

The cross-language link on each word's detail page is the
**explicit** way to jump to the equivalent entry in another language;
the language switcher is for "I want to browse in a different
language". Keep the distinction.

## 8. Adding a new `situacion` category across languages

Cross-listing because it's a multi-language decision:

- See [`product.md`](product.md) → "Process for expanding content" for the
  threshold (a real handful of words, not two or three stray ones).
- The new key is added to the same `situacion` field in **every**
  language's data file's entries that justify it, and a
  `topic_<key>` label is added in **every** `I18N` block, all in the
  same commit. The ten existing keys (`tramites`, `salud`,
  `vida-diaria`, `finanzas`, `vivienda`, `trabajo`, `legal`,
  `tecnologia`, `seguridad`, `educacion`) are the AIVD framework — they apply to
  every language because they describe adult-life areas, not
  cultural concepts. A new key is only justified if it's also an
  AIVD-shaped area.

## 9. When NOT to add a new language

Adding a language is cheap code-wise but real editorial work. Don't
do it if:

- You're just translating the UI for marketing reasons: the
  dictionary is the product. A language with 5 entries isn't
  useful, and below the 8-word-per-category threshold that
  [`product.md`](product.md) sets, the topic filter is full of empty boxes.
- The "language" is actually a regional variant of an existing one
  (es-ES vs. es-MX): keep it in the same dictionary. The
  per-language progress storage is per *language*, not per locale,
  precisely so we don't fragment that way.
- You can't write the easy-read rules for it: if the source language
  doesn't have a plain-language convention analogous to UNE
  153101:2018 EX or Inclusion Europe, the content can't satisfy the
  editorial rules and the dictionary will read like jargon dressed
  up. Wait until the rules exist.

## 10. Reference: a complete checklist

For the person who just said "let's add Catalan":

1. `node scripts/content/content-status.js` — see the current per-language
   per-category counts.
2. Create `assets/js/data.ca.js` with the first ~20 entries in `ca`,
   following the easy-read rules of [`product.md`](product.md) →
   "Design principle: easy-read language".
3. Create `assets/js/strings.ca.js` and register it, as in 3.1 (copy `en`, translate
   every key, set `htmlLang: "ca"`, add `languageName_ca: "català"`).
4. Add `languageName_ca` to `strings.es.js` and `strings.en.js` too.
5. Add the ordered Catalan shard(s) to `assets/js/dictionary-manifest.js`; do not
   add a page-specific data-script tag. The loader handles every manifest
   entry before the app starts, and add a language selector button.
6. In `about/index.html` and `legal/index.html`, add parallel
   `data-lang-block="ca"` blocks for every existing dual block, and
   extend the `if (requested === "es" || requested === "en")`
   whitelist in `about.js` to include `"ca"`.
7. In `404.html`, add the `ca` text for the message and the three
   buttons.
8. Add the new code to `data-locales` on the `prepaint.js` tags, as in 3.5.
9. Find pictograms: `node scripts/content/search-pictogram.js "<term>" ca`
   for each new entry (it auto-falls-back to ARASAAC if
   OpenSymbols has no Catalan hits).
10. Add `traduccion` fields in **both directions** between the new
    entries and their `es`/`en` equivalents.
11. Run `node scripts/checks/check.js` — fix anything red.
12. Run `node scripts/content/content-status.js --detail` — confirm the
    category counts are no longer below 8 for `ca` in the
    categories you filled.
13. Update `README.md` / `README.es.md` "Try it" section with a
    Catalan sentence.
14. Open the page, click the new language button, and read three
    random entries out loud — if any one sounds like a translated
    legal text, rewrite it. Easy-read doesn't translate.

That's the whole procedure. `assets/js/app.js` doesn't appear once in the
list, and that's the point.
