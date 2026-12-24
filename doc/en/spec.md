# SPEC.md — Product definition

> **This document defines WHAT Sinonimia is, WHO it's for, and why.**
>
> To know HOW the application is built (architecture, files), see
> [`technical.md`](technical.md).

---

## Who it's for

Sinonimia is a dictionary for **anyone who runs into a difficult word** in
a piece of paperwork, an official letter, or a doctor's appointment. It's
written to be understood on the first read, taking nothing for granted.

It makes no distinction about who uses it or why: the word "usufruct" or
"cephalalgia" is equally hard to understand the first time, whoever reads
it. Designing for first-read comprehension makes the site clearer for
everyone, not only for those who need it most.

It is not a general dictionary of synonyms. It mainly covers **difficult or
technical words** (from public administration, justice, and health) and
explains them so they can be understood on the first read. A smaller
`conocimiento` ("general knowledge") category also covers everyday
abstract/scientific vocabulary (science, geography, weather, learning
verbs) that isn't paperwork-specific but is still hard to understand on
first read — see [`technical.md`](technical.md)'s "Dictionary entry shape"
for the full list of `situacion` values.

## Objective and origin (internal context)

Sinonimia was born as a support tool in **occupational therapy**, designed
specifically to help **people with intellectual disability** **learn
vocabulary**. That is the project's real objective and the reason behind
almost all of its design rules: easy-read language isn't a style
preference, it's the requirement
that makes the tool serve its purpose; gamification is light and never
punitive because the therapeutic context demands it; pictograms exist
because they're the standard visual support in augmentative communication.

This is context information for whoever maintains or contributes to the
project — it explains the "why" behind the rules below. It doesn't change
the previous section ("Who it's for"): from the point of view of whoever
uses the site, the text stays deliberately universal and names no group,
so that nobody feels singled out or excluded. A specific therapeutic
objective and inclusive public wording aren't contradictory: they're the
same design decision seen from the inside and from the outside.

See also [`roles.md`](roles.md) for who participates in the project and
how.

### Mandatory rule: zero mentions in the user-facing product

**No text the end user sees may mention, directly or indirectly,
intellectual disability, occupational therapy, minors, children, or
equivalent expressions** ("cognitive difficulties", "special needs",
"different abilities", "underage", etc.). This includes everything
visible in the site's interface: `index.html` (titles, meta description,
static text), the `assets/js/i18n.js` text in every language (buttons, labels,
messages, icon alt text), and the footer. The reason is exactly the one
from the previous section: that nobody who uses the site feels singled
out, inferior, or discriminated against by what the site says about
them.

Where it applies and where it doesn't:

- **It applies** to everything the end user sees on the site:
  `index.html`, `assets/js/i18n.js`, and `about/privacidad.html` (the privacy
  page is user-facing even though it's unlinked — anyone who lands on
  it is a visitor). It does **not** apply to `about/index.html`: that
  is the project's own presentation, which explains its origin and
  internal context — the same exemption that applies to the §2 "Audience"
  section below.
- **It doesn't apply** to the dictionary content (`assets/js/data.<lang>.js`). If a
  difficult word related to disability, age, or any other group as a
  bureaucratic procedure is added in the future (for example a
  disability-certificate procedure, permanent-disability benefits,
  emancipation of minors), it's explained with total normality, just
  like any other word — the goal there is to define the word, not to
  describe whoever looks it up.
- **It doesn't apply** to the project's internal documentation (this
  document, [`../../CLAUDE.md`](../../CLAUDE.md),
  [`../../CONTRIBUTING.md`](../../CONTRIBUTING.md),
  [`../../README.md`](../../README.md), `roles.md`): those files are read
  by whoever maintains or contributes to the project, not by the end user,
  and that's exactly where the project's real objective must be explained
  (see the previous section).
`about/privacidad

This rule is checked automatically: `node scripts/checks/check.js` fails if any
of those terms show up in `index.html`, `assets/js/i18n.js`, or `about/*.html`.

### Public-facing wording: "usuario/persona tipo" euphemism

**Interface rule (for agents and people):** the end user has an intellectual disability. The words "discapacidad intelectual" and "intellectual disability" must not appear in any text the user can see or hear: UI, `strings.*.js`, `about/` and `legal/` pages, settings, error messages, visible titles and metadata, alt text, text-to-speech and activity content. Those surfaces use only the euphemism "usuario/persona tipo". Apply this whenever product is created or changed; internal documentation uses the real term.

**Product orientation:** the product is built for people with intellectual disability. Every decision on content, navigation, reading and accessibility is first judged by whether that person can understand and use it autonomously.

When presenting the project to **the general public** (press, talks, public
READMEs that anyone can read, the metaproject landing at `apptonomia.uk`,
etc.) the term **"discapacidad intellectual" / "intellectual disability"**
must not be used as a way to describe the audience of the app — even when
the surrounding text would otherwise be public. The accepted euphemism for
that audience in those surfaces is **"usuario/persona tipo"** (plural
"usuarios/personas tipo"), used as a generic profile marker, not as a label for
any real person.

Where the euphemism applies and where it doesn't:

- **Applies** to any text that anyone outside the project can read without
  authentication: `README.md`, `README.es.md`, the portal at
  `apptonomia.uk`, public talks, social media copy, press notes, marketing
  material. In these surfaces, refer to the audience as "el/la usuario/a
  tipo" or "los usuarios/personas tipo" of the app.
- **Does NOT apply** to internal documentation (`CLAUDE.md`,
  `doc/en/spec.md`, `doc/es/spec.md`, `technical.md`, `roles.md`,
  `CONTRIBUTING.md`, `CONTRIBUTING.es.md`) — those files are read by
  maintainers and contributors, and **"discapacidad intellectual" /
  "intellectual disability" remains the canonical term there**, because
  the project needs an explicit, unambiguous explanation of its real
  objective for whoever maintains it.
- **Does NOT apply** to dictionary content (`assets/js/data.*.js`): a dictionary
  entry about a real bureaucratic concept (a disability certificate, a
  permanent-disability benefit, etc.) names the concept as it is named in
  the real world — that is content, not labelling of an audience.
- **Does NOT apply** to the UI of the site itself: the rule above
  continues to forbid **any** mention, including "usuario/persona tipo", in
  `index.html` / `assets/js/i18n.js` / `about/privacidad.html`. The euphemism
  is for the outside world, not for what the visitor reads on the site.

Rationale: presenting the project's real objective in maintainer docs is
useful and necessary; presenting it in marketing or landing surfaces is
neither necessary nor respectful of the audience — "usuario/persona tipo" lets
public material describe what the app is for (who the typical profile
is) without publicly naming a clinical group.

## Design principle: easy-read language

All of Sinonimia's content is written following **easy-read** guidelines,
the Spanish standard UNE 153101:2018 EX, and Inclusion Europe's European
guidelines. This isn't a style detail: it's the main criterion, and it
overrides any other (including technical accuracy). If a definition is
correct but hard to understand, it's badly written.

Rules that apply to **every new word** added to `assets/js/data.<lang>.js`:

1. **One idea per sentence.** No sentences with relative clauses, chained
   commas, or several ideas at once.
2. **Very short sentences.** 10-12 words per sentence, max. The full
   definition: 2 sentences at most.
3. **Familiar words.** If explaining a difficult word requires another
   difficult word, swap it for an everyday one.
4. **No avoidable abstractions.** "A paper" is better than "a document";
   "it hurts" is better than "it produces pain"; "it's not serious" is
   better than "it does not present severity".
5. **No metaphors, no irony, no double negatives.**
6. **Active, concrete voice.** Clear subject, clear verb.
7. **The example rules.** The example sentence must be a real, everyday
   situation (a bureaucratic errand, a doctor's visit, a message that
   arrives at home), never an abstract case.
8. **Repetition with a synonym is the explanation, not decoration.** The
   same sentence is repeated, changing only the difficult word for the
   simple one, so it's understood through context, not through the
   definition.

Before saving a new word, read it out loud: if it sounds like legal or
clinical text, it needs to be rewritten.

## Design principle: the Socratic method in the games

When someone fails one of the two games, Sinonimia never just tells them
they're wrong: it redirects them to look again at the hint, the word, or
the example sentence, so they reason out the answer on the next attempt
instead of guessing at random. The game guides the reasoning toward the
answer; it never hands it over directly.

This is rule 4 of the gamification section below (failure message: never
"Wrong!", always an invitation to re-read the hint or the sentence, as
`wordGameIncorrect` already does in `assets/js/i18n.js`). Any new failure
message added to the games, in any language, must follow the same pattern.

## Words with a double meaning

Some difficult words are also homonyms: the same word has two meanings
that have nothing to do with each other (for example Spanish "pensión" —
retirement pay, or a cheap guesthouse). Sinonimia treats these as **two
ordinary entries**, each with its own `id` and its own `situacion`, and
both deliberately use the same text in `palabra` (it isn't disambiguated
by adding something like "Pensión (money)" to the `palabra` field: each
entry is already distinguished by its `definition` and by the topic pill
on its detail page, the same way a paper dictionary numbers senses instead
of inventing a different headword for each one).

This is safe because `assets/js/app.js`'s internal index (`entryByName`, used to
link a synonym to its own entry and to pick the two games' wrong-answer
options) is built for several entries to share `palabra`: they never
overwrite each other, and if another word's synonym turns out ambiguous it
links to both, not to one picked at random. See "Dictionary entry shape"
in [`technical.md`](technical.md) for the technical
detail. The two entries for `pensión` (`es`) and `pension` (`en`) in
`assets/js/data.*.js` are the reference case — copy them if you need to add
another homonym.

### One concept, one entry, several searchable names

When two headwords express the same sense, the dictionary keeps one entry
and stores the other headwords as synonyms. Searching any of them reaches
the same concept and shows the term the person typed. Before creating an
entry, ingestion reviews matches between synonyms and other headwords,
together with their definitions and topics. These signals propose a review;
they do not authorize an automatic merge.

Merge entries only when they describe the same sense. A synonym that overlaps
only in one of several meanings, or two entries with different definitions,
keeps separate entries. Homonyms follow the rule above.

Regular grammatical variants do not need their own entries: use the base
headword (for example, a verb's infinitive) and make searched forms lead to
that entry. Derived words with a shared root are **review candidates only**.
A shared root does not prove they express the same concept: keep a separate
entry when the derived word names a different person, action, quality, or
specialized use that deserves its own explanation. When a derivation is
omitted as redundant, record it as a search alias, not as a teaching synonym.
Suffix-based tools may suggest families, but must never merge them
automatically.

## Persuasive communication in service of learning

Sinonimia is a comprehension tool, not a consumer product. Its
gamification is light and its motivation is **intrinsic** — the
satisfaction of understanding a difficult word and being able to use
it — never extrinsic. The market patterns that work in consumer apps
— and that rely on pressure, comparison or fear of losing — must
never appear anywhere in the site. This rule is suite-wide and shared
with Apptonomia, Calculia, Okeymoney, Memofun, Teclatlon and Routime;
the concrete list is identical across the seven projects so that no
pattern rejected here can sneak in through another one.

The closed list of forbidden patterns. The following patterns are
part of the "pressure" Sinonimia disowns and **must not** appear
anywhere in the site:

- **Scarcity**: "Only 1 left!", "Last chance", "Hurry", countdown
  timers, words or examples that disappear.
- **False urgency**: timers, races, "finish quickly", punishing
  slowness, any time limit that isn't the natural one for the
  site's load flow.
- **Social proof turned into pressure**: leaderboards of words
  discovered, ranks, "others have already seen this word" as social
  pressure, comparisons between end users.
- **Sunk-cost / FOMO**: "you'll lose your progress if you close",
  "don't lose your streak", forced retention messages, "we miss
  you" notifications.
- **Manipulative reciprocity / dark patterns**: forced signups,
  pre-checked boxes, hidden costs, fake alerts, deceptive
  confirmations (a "no" button that actually logs the user out or
  wipes their progress).
- **Exploitative loss aversion**: "you had X words discovered, you
  lost Y". Progress in Sinonimia **only grows**, never shrinks as
  punishment (see `Call to action and motivation (light
  gamification)` below).

The default tone in Sinonimia is **calm and predictable**. The
person looks up a word because they need it, not because we are
pushing them. When a pattern from this list shows up in a product or
UI proposal, it is rejected by default; any exception is discussed
in a PR with an explicit rationale.

## Why "only difficult words"

The dictionary doesn't include common vocabulary (house, happy, eat...)
because that vocabulary is already understood. Sinonimia's value is in the
words that show up in letters from the town hall, in court proceedings, or
at the doctor's office — the ones that tend to leave out whoever doesn't
know them.

## Call to action and motivation (light gamification)

Looking up a word should feel quick and rewarding, not like filling out a
form. That's why the site includes, with no backend and no user accounts:

- **Word of the day**, with a clear button to jump straight to it.
- **"Surprise me"**, a button that leads to a random word, to explore
  without having to search.
- **Progress saved in the browser** (`localStorage`, no server): every word
  that's opened gets marked as discovered, with a counter and a progress
  bar. It's a visual reward, not a requirement to use the site.
- **CSS micro-animations** (card hover, the sentence-with-synonym fading
  in, the progress bar filling up) so the interface feels alive, with no
  heavy JavaScript or external dependencies.
- **"Write your own sentence"**, below the example sentences on every word:
  a field where the person writes their own sentence using the word, saved
  in `localStorage` (per word and language). The text isn't corrected or
  scored — the goal is practicing producing language, not getting it
  right. Saving it shows the sentence with a small visual reward.
- **Two games**, reachable from the "🎮 Play" button, which opens a menu to
  choose one:
  - **"Which word is it?"**: shows the topic, the definition, and the
    pictogram of a word, and you choose the right word among 3 options.
  - **"Complete the sentence"**: shows a word's example sentence with a
    blank where the difficult word goes, and you choose which one is
    missing among 3 options. Getting it right reveals the full sentence
    with the word highlighted, just like in the word's detail view.
  In both games, the options are shuffled on every question (so the
  answer's position can't be memorized), and there's no timer and no
  penalty: a wrong pick is marked red and you can keep trying the rest
  with no attempt limit. Correct answers from both games accumulate
  together, with a ⭐, in `localStorage` per language. Both games always
  use the words from the active language, so they work the same way when a
  new language is added — they don't need to be touched.

Rules governing gamification:

1. **Never hide or delay the definition, the synonym, or the example
   behind a click or a game.** Gamification rewards exploration; it must
   never be a barrier to understanding the word. If something competes
   with clarity, clarity wins.
2. **Never punitive.** No timers, no "lives", no harsh failure messages
   ("Wrong!", "You lost"). A failure in the game is treated like just
   another attempt: the person is invited to keep trying, never penalized.
3. **Nothing is corrected or scored as "incorrect" outside the game
   itself.** "Write your own sentence" is never validated or judged: any
   sentence the person writes is saved and celebrated the same way.
4. **Socratic method on failure.** When a wrong option is chosen, the
   message never just says it's wrong: it always redirects to the hint or
   the sentence ("Read the hint again: which word fits best?"), so the
   person reasons out their own answer on the next attempt instead of just
   guessing at random. The correct answer is never given directly.
5. **Options must be distinguishable by contrast.** In both games,
   non-correct words are chosen first from a different topic than the
   target word's (`pickDistractorEntries` in `assets/js/app.js`), and only fall
   back to another word from the same topic if there aren't enough from
   different topics. The hint itself shows the target's topic (a
   `topic-pill` badge) so that contrast is something the person can
   actually see and use, not something they have to already know. That
   way, re-reading the hint or the sentence lets you rule out options
   because they don't fit the topic, instead of having to guess among
   similar-looking options.
6. **Stars as positive reinforcement, never as a score that can be
   lost.** Every correct answer adds a ⭐ to the counter (`gameScore`
   in `assets/js/i18n.js`), with a small animation when it's earned. There are no
   stars that get taken away, no maximum, no leaderboard: they're a
   cumulative reward, not a grade.
7. **No forbidden marketing patterns** (scarcity, false urgency,
   social-proof pressure, FOMO, dark patterns, exploitative loss
   aversion). The closed list and rationale live in §"Persuasive
   communication in service of learning" above.

## Multi-language architecture

Sinonimia is designed to support several languages (Spanish today, English
and whatever else is needed in the future), with no backend and no build
step. Each piece lives in its own file:

- `assets/js/i18n.js` — the **fixed interface text** (buttons, labels, messages)
  in an `I18N` object with one key per language (`es`, `en`...). This is
  NOT dictionary content, it's the site's own labels.
- `assets/js/data.<lang>.js` — **that language's dictionary**, as a list appended
  to `DICCIONARIOS.<lang>` (e.g. `DICCIONARIOS.es`, `DICCIONARIOS.en`).
  Each language has its own words: "usufructo" (es) and "usufruct" (en)
  don't need to share anything beyond the block's structure.
- Each word's `situacion` field uses a **key shared across every
  language**, so the topic filter works the same way in any language. Its
  visible label in each language is defined in `assets/js/i18n.js`
  (`topic_<key>`), never in the data file. The current keys are:

  - `tramites` — general administrative procedures (notices, resolutions,
    official documents that don't fit better in another category).
  - `salud` — medical and healthcare terms.
  - `vida-diaria` — catch-all: any hard word that doesn't fit another
    category better, including general vocabulary (not just everyday
    situations) that isn't tied to a specific procedure. This is the
    tie-breaker: if a word doesn't fit another category better, it goes
    here — unless a real cluster of words (not two or three stray ones,
    see below) clearly points to a new category that doesn't exist yet.
  - `finanzas` — money, banks, debts, savings, taxes, and consumer rights
    (warranties, returns, purchase complaints).
  - `vivienda` — renting, mortgages, residence registration, home
    utilities.
  - `trabajo` — employment contracts, payslips, sick leave, worker rights.
  - `legal` — rights, consent, judicial processes, legal representation.
  - `tecnologia` — devices, apps, internet and digital communication
    (phone, password, video call...).
  - `seguridad` — emergencies, risk prevention and personal protection
    (evacuation, first aid, reporting abuse...).
  - `educacion` — school and university procedures and vocabulary
    (enrolment, tuition, exams, degrees, campus life...).

  These ten categories come from the **IADL (instrumental activities of
  daily living)**, the framework occupational therapy uses to identify
  which areas of adult life tend to need more support to gain autonomy —
  which is why finance, housing, employment, legal, technology, safety,
  and education are treated as their own areas instead of a generic
  "paperwork" catch-all. Don't add a new category for two or three stray
  words: it needs a real handful of words to justify it, or the topic
  filter ends up with near-empty boxes.
- The `imagen.id` field is the pictogram's identifier in ARASAAC. ARASAAC
  is a multi-language pictogram bank: the same image serves the same
  concept in any language, so two words in different languages can point
  to the same `imagen.id` and share the `img/<id>.png` file without
  downloading it twice.
- The language lives in `?lang=` or the saved choice, not in the path: `?lang=es#/word/subsanar` and `?lang=en#/word/rectify` open each word in its language. Switching language doesn't try to translate the
  word you were viewing: it goes back to the list, in the new language.
- Progress ("discovered words"), game correct-answer counts, and custom
  sentences are saved per language (`localStorage`, keys
  `sinonimia-aprendidas-<lang>`, `sinonimia-juego-aciertos-<lang>`, and
  `sinonimia-mis-frases-<lang>`), because they're different content
  dictionaries.

### How to add a new language

1. Copy the entire `es` (or `en`) block inside `I18N` in `assets/js/i18n.js` and
   translate it, key by key.
2. Create one or more `assets/js/data.<lang>[.<shard>].js` files copying the
   structure of `assets/js/data.es.js` and write that language's difficult words
   (there's no need to translate the existing words: pick whichever are
   genuinely difficult in that language). Use the shared `situacion` keys.
3. Add the ordered shards to `assets/js/dictionary-manifest.js` and run
   `node scripts/build/build-dictionary-data.js`, which generates the files the
   app loads. If a file approaches the host's per-file limit,
   split it into another shard instead of exceeding the limit.
4. The language is mounted by the shared dropdown in
   `<div id="locale-picker"></div>`; there is no button to add.
   `<button class="lang-btn" data-lang="<lang>">XX</button>`.

None of this touches `assets/js/app.js`: search, routing, progress, and word of
the day already work for any language listed in
`assets/js/dictionary-data.js`.

The above is the short version. The full step-by-step — including the
`data-locales` and `data-title-<code>` attributes of the `prepaint.js` tag, the `about.js` whitelist
and parallel `data-lang-block` blocks on `about/*` and `404.html`,
the `languageName_<code>` keys to add in **every** `I18N` block, the
`traduccion` cross-linking conventions, the rules around RTL and
per-locale variants, the per-category 8-word threshold, and a complete
checklist — lives in [`languages.md`](languages.md) (or
[`../es/idiomas.md`](../es/idiomas.md) in Spanish). This section is the
one to remember; that document is the one to follow when actually
adding the language.

## Process for expanding content

**Editorial exclusion:** do not add animal or plant entries (fichas of
animals, plants, fungi or their species names). Sinonimia covers
public administration, justice, health and everyday vocabulary, not
natural history. Reject such candidates during ingestion, and remove any that already exist.

Writing an easy-read definition needs human judgment — it can't be
templated without it showing (that's why `scripts/checks/check.js` checks the
shape of the data, but never a definition's quality: only a person, or an
AI, reading it out loud, can judge that). What can be automated is the
bookkeeping that needs to happen before writing anything, and that's what
`scripts/content/content-status.js` does. The full process, repeatable every time
the dictionary needs to grow:

1. **Diagnosis**: `node scripts/content/content-status.js` — counts words by
   category and language, flags categories with fewer than 8 words (the
   threshold the "Multi-language architecture" section above already
   required, so the topic filter doesn't end up with empty boxes), and
   warns if one language has fallen far behind another in the same
   category. With `--detail` it also lists every existing word with its
   synonyms, definición and example, so you don't propose a term that's
   already covered under another word, or write a new entry that recycles
   an illustrative scenario already used elsewhere in the same category.
   Once you've picked a category and language (step 2), re-run scoped to
   them — `node scripts/content/content-status.js --detail --categoria salud
   --lang es` — instead of the unscoped report: this is also the way to
   get this information **without ever opening `assets/js/data.<lang>.js`
   directly**, which at 1MB+/20,000+ lines per language is far too large
   to read wholesale just to plan a batch. Reserve a direct read/grep of
   `assets/js/data.<lang>.js` for surgical fixes to one already-located entry,
   never for planning what to add next.
2. **Pick a category and a language** from the ones the diagnosis flagged.
   The diagnosis deliberately counts each language separately: content
   isn't shared across languages (see "Multi-language architecture"
   above), so each category+language combination is worked independently,
   even though a single pass can cover several.
3. **Look for candidate terms** for that category. There are two ways to
   find them, and they aren't mutually exclusive:
   - **Reference glossary**: for `es`, plain-language or patient-facing
     medical glossaries in Spanish; for `en` or another language, that
     language's own "plain language" equivalent — not a Spanish glossary
     translated by hand.
   - **Corpus + ontology**, useful when the reference glossary falls short
     for a given category: compare a term's frequency in a domain corpus
     (official gazettes, primary-care leaflets, employment contracts...)
     against its frequency in a general-language corpus of the same
     language (e.g. a national reference corpus for `es`); a term that's
     much more frequent in the domain than in general language is a good
     candidate for "hard word that needs explaining" (a *keyness*
     technique). A domain ontology (UMLS/SNOMED CT for `salud`, EuroVoc or
     a legal thesaurus for `legal`) doesn't replace this search step: it's
     mainly useful to **classify** candidates you already have into one of
     the ten categories, because its taxonomy doesn't map 1:1 onto
     `tramites/salud/vida-diaria/finanzas/vivienda/trabajo/legal/tecnologia/
     seguridad/educacion` (those are AIVD categories, not domain
     categories) — fitting each term still needs human judgment.
     `node scripts/content/corpus-candidates.js <corpus-file.txt> <lang>` implements
     the keyness half: you supply the domain corpus (a `.txt` with real
     excerpts of that category's kind of document), and it compares
     frequencies against
     [hermitdave/FrequencyWords](https://github.com/hermitdave/FrequencyWords)'
     general-language list (subtitle-based, as an "everyday language"
     baseline), downloaded and cached the first time it runs.

   Whichever source you use, discard terms that already show up in that
   category+language's scoped `--detail` listing, and check each
   candidate's likely example scenario against the `example` column
   already shown there — a category shouldn't lean on the same illustrative
   situation (e.g. "el ayuntamiento le pide que...") for every entry.
   **Don't translate words that already exist in the other language**:
   each language picks whichever words are genuinely difficult in that
   language, and they don't have to match the other language's list (the
   same point "How to add a new language" already makes when bootstrapping
   a new language applies equally when growing an existing one).

   [`doc/en/sources-guide.md`](sources-guide.md) lists source and search
   methods; the acceptance criteria are in
   [`creating-elements-guide.md`](creating-elements-guide.md) §3.1.
4. **Check for an equivalent headword in the other language** by consulting
   that language's dictionary too. If an equivalent entry already exists,
   link the two entries with `traduccion` in both records. Add the reciprocal
   link to the existing entry if it is missing. If the other-language entry
   does not exist, create it only when that word is genuinely difficult and
   independently meets that language's editorial criteria; do not add
   word-for-word translations by default. One-to-many links are supported.
5. **Write each entry** following this document's easy-read rules to the
   letter, **in the chosen language** — the whole entry (`definition`,
   `sinonimos`, `example`, `ejemploSinonimo`) goes in `assets/js/data.<lang>.js`,
   never mixed with another language.
6. **Search OpenSymbols first for the pictogram** with
   `node scripts/content/search-pictogram.js "<term>" <lang>`, using the same
   language code as the word (`es`, `en`...), not always `es`. Configure
   `OPENSYMBOLS_SECRET` or `OPENSYMBOLS_TOKEN` so the search actually uses
   OpenSymbols; never commit either credential. Use ARASAAC as a fallback
   only when OpenSymbols has no suitable image or is unavailable. Review
   each candidate's license. Before searching, check whether the concept
   already has a suitable pictogram in `img/` from a word in another
   language — the same `imagen.id` can serve the same concept in any language.
7. **Validate**: `node scripts/checks/check.js` before considering the word
   done. It checks every language's words at once, so one run is enough
   even if you touched several `assets/js/data.<lang>.js` files.

This process doesn't run on its own or on a cron — there's no server to
run it on, and fully automating it would violate the rule that every
definition gets reviewed by hand. It's a procedure so that anyone (person
or agent) who wants to expand the dictionary knows exactly where to start
and which steps can't be skipped, **in any language the dictionary has**.

### A real end-to-end example

A real case is more useful than the abstract list of steps. In a pass
through `vida-diaria` (the weakest category in both languages: 3 words in
`es`, 0 in `en`), the full process left the category at 8 words in `es`
and 5 in `en` — `aforo`, `franja horaria`, `justificante`, `incidencia`,
`extravío`, and `overdue`, `complimentary`, `duplicate`, `enclosed`,
`lost property`. Two non-obvious things came out of that pass that weren't
documented before:

- **`scripts/content/search-pictogram.js` searches by literal word match, not by
  meaning.** Exact terms like "aforo", "capacidad", "justificante", or
  "incidencia" returned no results in ARASAAC, but a more common synonym
  did ("lleno", "completo", "recibo", "problema"). If the exact term finds
  nothing, try a synonym of the word itself or of its definition before
  giving up on the pictogram.
- **Two words in different languages can share `imagen.id`** if they
  represent the same concept, as the multi-language architecture section
  above already explains: `extravío` (es) and `lost property` (en) both
  use pictogram 16159 ("lost item(s)"), without downloading it twice.

## Maintenance

All the content lives in plain files (`assets/js/i18n.js`, `assets/js/data.*.js` and the
dictionary shard manifest), with no database or backend. Adding a word means
copying a block in its
language's file and filling it in following the rules above. No need to
touch HTML, CSS, or the search engine.
