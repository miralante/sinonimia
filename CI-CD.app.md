# CI/CD: app-specific facts

Owned by this repository. Not replicated from apptonomia and not checked against the suite canon (`CI-CD.md` is). Holds only what the repository cannot show: dashboard settings, domains and project notes.

## Live URLs

- Live origin: `https://sinonimia.miralante.workers.dev` (the Worker `sinonimia` on `workers.dev`). Current setup: no custom domain.
- Production smoke test: `PRODUCTION_URL` when set, otherwise `https://sinonimia.miralante.workers.dev` (see `.github/workflows/smoke-prod.yml`).

## Project notes

`npm run test:ingest-eol` checks dictionary field edits against CRLF fixtures and scans ingestion writers for newline-only field locators. For local commits, enable the CRLF pre-commit hook once with `npm run setup:hooks`. No server-side calls or environment variables. ARASAAC pictograms are bundled in `img/` and served from the same origin. The shell is network-first; hash-keyed dictionary and pictogram caches are immutable and cache-first, and `_headers` sets one-year immutable cache for dictionary, CSS, images and app scripts. Every section has its own `index.html`; no `_redirects` or `functions/`. `package.json` holds only the development and CI test tooling. The live 404 fallback was verified to return the styled `404.html`. `scripts/checks/smoke-prod.js` keeps the app's own checks. The regenerable downloads in `scripts/download/` can be cleared with `node scripts/dev/clean-downloads.js`; the content pipeline is described in `scripts/ingest/README.md`.

## References

- [`wrangler.toml`](wrangler.toml) — Worker and asset configuration.
- [`_headers`](_headers) — security and cache policy.
- [`.github/workflows/validate.yml`](.github/workflows/validate.yml) — validation; it does not deploy.
- [`CLAUDE.md`](CLAUDE.md) — agent workflow and, where applicable, the canonical service-worker cache contract (§B.1).
