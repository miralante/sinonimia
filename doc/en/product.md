# Product — Sinonimia

> What Sinonimia is, what it offers and what it does not do. The principles of the suite are in
> [`spec.md`](spec.md), and who it is for, in [`accessibility.md`](accessibility.md): here is only what belongs
> to Sinonimia.
>
> 🌐 **Other language:** [Español](../es/producto.md)

## 1. What Sinonimia is

A dictionary of **difficult or technical words** that appear in paperwork, official letters, court cases and doctor's
appointments. Each word is explained with clear language, a simple synonym, a real example and a pictogram.

**Only difficult words.** It is not a general dictionary of synonyms. It leaves out "house", "happy" or "eat", because they
are already understood. Its value is in the words that leave out whoever does not know them. A smaller category,
`conocimiento` ("general knowledge"), covers everyday abstract or scientific vocabulary that is not understood on first read
either.

## 2. Who it is for

**Towards the public**, it is for anyone who runs into a difficult word. The site makes no distinction about who uses it or
why: "usufruct" or "cephalalgia" is difficult for anybody the first time.

**On the inside**, it was born as a support in occupational therapy, so that the person described in
[`accessibility.md`](accessibility.md) §1 learns vocabulary. That explains its decisions:

- Easy read is the requirement that makes the tool work, not a decoration.
- Gamification is light and never punishes.
- Pictograms are a usual visual support in augmentative communication.
- The categories come from the instrumental activities of daily living (IADL).

Both things are compatible: a specific purpose and a presentation for everyone.

## 3. How an entry is written

Everything in [`accessibility.md`](accessibility.md) §2 applies. Comprehension comes before technical accuracy: a definition
that is correct but difficult is badly written.

### 3.1 The eight rules

1. One idea per sentence.
2. Sentences of 10 to 12 words at most. The whole definition has two sentences at most.
3. Familiar words. A difficult word is not explained with another one just as difficult.
4. Concrete expressions: "a paper" before "a document"; "it hurts" before "it produces pain".
5. No metaphors, irony or double negatives.
6. Active voice, with a clear subject and verb.
7. The example is a real, everyday situation: paperwork, an appointment or a message that arrives at home.
8. The sentence with the synonym repeats the same situation and changes only the difficult word. That repetition explains
   the meaning through the context.

Before saving an entry it has to be read aloud. If it sounds like legal or clinical text, it is rewritten.

### 3.2 Words with a double meaning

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

### 3.3 One concept, one entry and several searchable names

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

## 4. Looking up and playing

Looking up a word is quick and pleasant, not a form. There is no server and there are no accounts.

- **Word of the day**, with a button to open it, and **Surprise me**, which opens one at random.
- **Discovered words**, with a counter and a progress bar. It is a visual reward, never a requirement.
- **Write your own sentence**, one field per word. It is not corrected or scored: practising matters, not being right.
- **Two games** of choosing among three words: *Which word is it?*, with the topic, the definition and the pictogram, and
  *Complete the sentence*, with a blank. A right answer shows the whole sentence with the word highlighted.

The right answers of both games add stars together. Progress, right answers and sentences are saved per language.

### 4.1 Rules of the game

1. The definition, the synonym and the example are never hidden or delayed behind a click or a game.
2. **A mistake never gives the answer.** It invites the person to look again at the hint, the word or the sentence, so that
   they reason. It is stricter than the explanation step of [`accessibility.md`](accessibility.md) §5: here the other options
   can be tried without limit.
3. The person's own sentence is not validated: any saved text gets the same reinforcement.
4. The wrong options are chosen first from **another topic**. The topic pill makes the contrast visible, so reading the hint
   again helps to rule options out.
5. The options are shuffled on every question.

## 5. Categories

The `situacion` key is the same in every language; its visible name is in `topic_<key>`.

| Key | What it holds |
|---|---|
| `tramites` | General administrative procedures |
| `salud` | Medical and healthcare terms |
| `finanzas` | Money, banks, debts, savings, taxes and consumer rights |
| `vivienda` | Renting, mortgages, residence registration and utilities |
| `trabajo` | Contracts, payslips, sick leave and workers' rights |
| `legal` | Rights, consent, court cases and representation |
| `tecnologia` | Devices, apps, internet and digital communication |
| `seguridad` | Emergencies, risk prevention and personal protection |
| `educacion` | School and university vocabulary and procedures |
| `vida-diaria` | Difficult vocabulary that does not fit better elsewhere. It is the tie-breaker |
| `conocimiento` | Everyday abstract or scientific vocabulary |

The first ten come from the IADL. No category is created for two or three stray words: it needs a real group.

Each language has its own dictionary and chooses its own difficult words. The app does not translate entries: `traduccion`
links the equivalent ones, and changing language goes back to the list. To add a language, see
[`languages.md`](languages.md).

## 6. Process for expanding the content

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
   minimum for a real group, §5, so the topic filter doesn't end up with empty boxes), and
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
   isn't shared across languages (§5), so each category+language combination is worked independently,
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
   language, and they don't have to match the other language's list (the same applies when a new language starts).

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
5. **Write each entry** following §3.1 to the letter, **in the chosen language** — the whole entry (`definition`,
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

### 6.1 Two lessons from a real case

- **The pictogram search finds words, not meanings.** "Aforo" or "justificante" gave no results, but "lleno" or "recibo"
  did. Before giving up, a synonym has to be tried.
- **Two words of different languages can share `imagen.id`** if they name the same concept, such as `extravío` and `lost
  property`.

## 7. What Sinonimia does not do

On top of the common limits ([`spec.md`](spec.md) §2):

| No | Why |
|---|---|
| Including common vocabulary | It is already understood (§1) |
| Entries for animals, plants or fungi | It is not natural history (§6) |
| Translating entries automatically | Each language has its own difficult words (§5) |
| Merging entries automatically | It needs human judgement (§3.3) |
| Correcting the person's own sentence | Practising is what matters (§4) |

## 8. When a change is right

On top of [`spec.md`](spec.md) §4: a new entry meets the eight rules of §3.1, does not repeat a concept that already exists
and has a reviewed pictogram.
