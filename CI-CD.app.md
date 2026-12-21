# CI/CD: app-specific facts

Rendered from the suite template `apptonomia/doc/templates/CI-CD.app.md` with this app's values (`apptonomia/scripts/suite/ci-cd-app-md.js`). Do not edit this copy by hand: change the values in the renderer, or the template for every app. It holds only what the repository cannot show: dashboard settings and domains.

## Worker

| Item | Value |
|---|---|
| Worker name | `sinonimia` (`wrangler.toml`) |
| Canonical URL | `https://sinonimia.apptonomia.uk` |
| Fallback URL | `https://sinonimia.miralante.workers.dev`, the same Worker on `workers.dev` |
| Custom domain set in | Cloudflare dashboard, Workers & Pages, the Worker, Custom domains; the custom domain `sinonimia.apptonomia.uk` is attached there |

## Notes

- The production smoke test uses `PRODUCTION_URL` when set, otherwise `https://sinonimia.apptonomia.uk` (`.github/workflows/smoke-prod.yml`).
