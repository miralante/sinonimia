# Sinonimia 📖

> 🌐 **Other languages:** [Español](README.es.md)
>
> 🚀 **Try it live:** [sinonimia.apptonomia.uk](https://sinonimia.apptonomia.uk/)

[![GNU AGPL v3.0 License](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![No dependencies](https://img.shields.io/badge/dependencies-none-success.svg)](#-features)
[![Static site](https://img.shields.io/badge/build-none-informational.svg)](#-features)
[![PWA](https://img.shields.io/badge/PWA-installable-5A0FC8.svg)](manifest.json)
[![i18n](https://img.shields.io/badge/i18n-es%20%7C%20en-yellow.svg)](#-project-documentation-bilingual)
[![CI](https://img.shields.io/badge/CI-node%20scripts%2Fcheck.js-blue.svg)](.github/workflows/validate.yml)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](CODE_OF_CONDUCT.md)

Sinonimia is a plain-language dictionary for difficult words: paperwork, justice and
health. Each entry has a short definition, a simple synonym, an everyday sentence and a
pictogram, written to **easy-read** guidelines (UNE 153101:2018 EX) so it is understood on
the first read. It has no build, no backend and no dependencies.

- 🌐 **App**: [sinonimia.apptonomia.uk](https://sinonimia.apptonomia.uk/)
- 📦 **Repository**: [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia)
- 💻 **Run locally**: open `index.html` in a browser, or serve the folder with any
  static server (`npx serve .` / `python -m http.server 8080`).

---

## 📖 About

Sinonimia is a **plain-language dictionary for difficult words**: the words that appear in
paperwork, justice and health, plus a smaller section of everyday knowledge. Every entry
follows the easy-read rules. The product definition, including those rules, is in
[`doc/en/spec.md`](doc/en/spec.md).

Sinonimia is part of the **Miralante** suite; see [🌐 The Miralante suite](#-the-miralante-suite--projects-in-the-suite) below.

More: [About this project](https://sinonimia.apptonomia.uk/about/) and [Privacy](https://sinonimia.apptonomia.uk/legal/).

---

## 🎯 Goals

- 📖 **Explain every entry on the first read**: short definition, familiar synonym, everyday sentence, pictogram.
- 🪶 **Stay dependency-free**: plain HTML, CSS and JavaScript, with no API calls of any kind.
- 🌐 **Stay bilingual**: Spanish is the source of truth, English keeps parity.
- 🔒 **Keep every entry in the bundle**: words are never fetched from a remote server.
- 🖐️ **Meet WCAG AA contrast and the easy-read reading level** ([`doc/en/accessibility.md`](doc/en/accessibility.md) §4).
- 🚫 **Never gate content behind a game**: games exist, but they are not a way in.

Each goal is backed by a section of [`doc/en/spec.md`](doc/en/spec.md).

---

## 👥 Audience & roles

Sinonimia is designed for the **typical user profile** (usuario/persona tipo): anyone who meets a difficult word and wants a plain-language explanation in seconds, with no account and no install. The three roles are defined once, in [`doc/en/roles.md`](doc/en/roles.md). For this repository:

| Role | What they do here |
|---|---|
| 👤 **End user** | Looks up a word on the site. No sign-up. |
| ❤️ **Support** | Picks the right word or content for a need, and reports problems or unclear wording. See [`README.md`](README.md). |
| 💻 **Build** | Edits the code, the content and the tests, following [`CLAUDE.md`](CLAUDE.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md). |

---

## ✨ Features

- 🔎 **Instant search** by word or by meaning, topic filter and browsing by letter.
- 🌍 **Spanish and English**, with an architecture ready for more languages.
- 🎮 **Light gamification** with no backend or accounts: word of the day, progress saved in the browser, two practice games.
- 🖼️ **ARASAAC pictograms**, shared across languages where they show the same concept.
- ♿ **Accessibility**: adjustable font size, high contrast, visible focus, keyboard navigation.

How the app is built: [`doc/en/technical.md`](doc/en/technical.md). The dictionary's data model is in the same document.

---

## 📚 Project documentation (bilingual)

Start from this index and open the document that answers your question.

| I want to… | Read |
|---|---|
| Learn the general principles of the suite | [`doc/en/spec.md`](doc/en/spec.md) |
| Understand what Sinonimia is and who it is for | [`doc/en/product.md`](doc/en/product.md) |
| See the design and the interface | [`doc/en/design.md`](doc/en/design.md) |
| Learn the accessibility rules and who the user is | [`doc/en/accessibility.md`](doc/en/accessibility.md) |
| Know who does what | [`doc/en/roles.md`](doc/en/roles.md) |
| See how the app is built | [`doc/en/technical.md`](doc/en/technical.md) |
| Add or change a language | [`doc/en/i18n.md`](doc/en/i18n.md) |
| Find sources for new words | [`doc/en/sources-guide.md`](doc/en/sources-guide.md) |
| Know how it is deployed | [`CI-CD.md`](CI-CD.md) |
| Browse every document | [`doc/en/index.md`](doc/en/index.md) |

The Spanish version of every document is in `doc/es/` (index: [`doc/es/indice.md`](doc/es/indice.md)).

### 📄 Other repo documents

| Document | Audience |
|---|---|
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | Anyone who wants to contribute |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Contributor Covenant 2.1 |
| [`SECURITY.md`](SECURITY.md) | How to report a security issue privately |
| [`CLAUDE.md`](CLAUDE.md) | AI agents: operational workflow and approvals |

---

## 🛠️ Adding or expanding content

Before adding words, check what the category already contains with `node scripts/content/content-status.js` (and `--detalle --categoria <topic> --lang <es|en>` for one category), so you do not repeat a concept or an example.

The process for expanding the dictionary is in [`doc/en/spec.md`](doc/en/spec.md). New
pictograms must keep their licence and attribution (see the Licence section).

---

## ✅ Validating changes

```bash
node scripts/checks/check.js
```

No `npm install` is needed: the script uses only Node's standard library. It checks the
JavaScript and CSS, the dictionary entries and pictograms, and the interface keys in every
language. It also runs on every pull request via
[`.github/workflows/validate.yml`](.github/workflows/validate.yml).

---

## ☁️ Deploying

This project is a fully static site (HTML/CSS/JS, no build step needed to run it), so it ships directly to **[Cloudflare Workers (static assets)](https://developers.cloudflare.com/workers/static-assets/)** through its built-in GitHub integration. The HTTP security headers live in [`_headers`](_headers), and the project metadata in [`wrangler.toml`](wrangler.toml). See [`CI-CD.md`](CI-CD.md) for the full runbook (rebuild, rollback, custom domain, credential rotation).

---


## 🛡️ Security

This project is a fully client-side static site: no backend, no database, no telemetry, no third-party runtime. The threat model is essentially "what a hostile offline page could do to the same origin", which the browser already sandboxes. See [`SECURITY.md`](SECURITY.md) (or [`SECURITY.es.md`](SECURITY.es.md)) for how to report a suspected issue privately.

---


## 📄 License

GNU AGPL v3.0 — see [`LICENSE`](LICENSE).

The content has its own licences:

- The **dictionary content** (definitions, synonyms, sentences) is under **CC BY-SA 4.0**.
- The **pictograms** in `img/` come from [ARASAAC](https://arasaac.org) (author Sergio Palao,
  owned by the Government of Aragón) under **CC BY-NC-SA**. New ARASAAC pictograms must keep
  that licence and the footer attribution; they cannot be used commercially without ARASAAC's permission.

---

## 🤝 Contributing

Issues and pull requests are welcome. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the workflow (and [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) for the Spanish version). All participants are expected to follow [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).

---


## 🧹 Housekeeping

`node_modules` and build artifacts are git-ignored and never committed. To clear the local PWA cache during development, unregister the service worker from DevTools (`Application → Service workers → Unregister`) and clear site data.

---


## 🙏 Credits

Third-party material bundled with or loaded by this app is listed here.

Definitions and examples are based on public plain-language glossaries from government and
court bodies (IVAP, Red de Lenguaje Claro) and on medical glossaries written for patients.

---

## 🌐 The Miralante suite — projects in the suite

This app is one of **seven apps** in the **Miralante** suite. Apptonomia is the portal that introduces the suite; the apps are peers, each with its own repository.

| Project | What it is | Repository |
|---|---|---|
| **Apptonomia** *(portal — landing only, no app)* | Landing page that introduces the Miralante suite | [github.com/miralante/apptonomia](https://github.com/miralante/apptonomia) |
| [Calculia](https://calculia.apptonomia.uk/) | Math and logical reasoning | [github.com/miralante/calculia](https://github.com/miralante/calculia) |
| [Ludia](https://ludia.apptonomia.uk/) | Adapted games with rules, exercises and matches | [github.com/miralante/ludia](https://github.com/miralante/ludia) |
| [Memofun](https://memofun.apptonomia.uk/) | Flashcards built around meaningful learning | [github.com/miralante/memofun](https://github.com/miralante/memofun) |
| [Okeymoney](https://okeymoney.apptonomia.uk/) | Personal finance and everyday autonomy | [github.com/miralante/okeymoney](https://github.com/miralante/okeymoney) |
| [Routime](https://routime.apptonomia.uk/) | Activities for routines and daily-life skills | [github.com/miralante/routime](https://github.com/miralante/routime) |
| **Sinonimia** *(this repo)* | Easy-read dictionary | [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia) |
| [Teclatlon](https://teclatlon.apptonomia.uk/) | Touch-typing with a physical keyboard | [github.com/miralante/teclatlon](https://github.com/miralante/teclatlon) |
