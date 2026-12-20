# CI/CD: app-specific facts

Owned by this repository. Not replicated from apptonomia and not checked against the suite canon (`CI-CD.md` is). Holds only what the repository cannot show: dashboard settings and domains.

Every repository uses this shape: the same headings, in the same order. Replace each `<...>`. Write "None." under Notes when there is nothing to add.

## Worker

| Item | Value |
|---|---|
| Worker name | `sinonimia` (`wrangler.toml`) |
| Canonical URL | `https://sinonimia.miralante.workers.dev` (no custom domain) |
| Fallback URL | None. |
| Custom domain set in | None. The app is served on its workers.dev URL |

## Notes

- The production smoke test (`.github/workflows/smoke-prod.yml`) reads the repository variable `PRODUCTION_URL`. When it is unset, it checks the canonical URL above.
