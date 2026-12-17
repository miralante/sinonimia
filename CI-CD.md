# CI/CD and deployment — Sinonimia

This is the project-specific CI/CD and Cloudflare deployment runbook. For the suite-wide test matrix, see the [Miralante CI/CD guide](https://github.com/miralante/apptonomia/blob/main/CI-CD.md).

## CI validation

Run the checks required by `.github/workflows/validate.yml` from this repository before merging. Project-specific checks and the suite-wide Playwright, crawler, service-worker, and release checks are listed in the linked CI/CD guide.

Sinonimia-specific gates in that workflow are:

- `npm run test:ingest-eol` checks dictionary field edits against CRLF fixtures
  and scans ingestion writers for newline-only field locators.
- The Playwright job runs `npm run test:crawl`, `npm run test:ui`,
  `npm run test:sw`, `npm run test:sw-redirects`, and `npm run test:offline`.
- The cache-bump job runs `node scripts/checks/check-version-bump.js`.

For local commits, enable the CRLF regression pre-commit hook once with
`npm run setup:hooks`.

## Cloudflare deployment profile — Sinonimia

> **Deploy:** automatic on every push to `main` through the Cloudflare Git connector; Workers Builds deploys the repo and GitHub Actions only validates. The Cloudflare dashboard is the source of truth for project settings. This is a Worker with static assets, not classic Pages. Live at <https://sinonimia.miralante.workers.dev>.

## Configuration

| Setting | Value |
|---|---|
| Worker | `sinonimia` |
| Production branch | `main` |
| Framework preset | None |
| Build command | (empty) |
| Output / root | `.` / repository root |
| GitHub workflow | [`.github/workflows/validate.yml`](.github/workflows/validate.yml) — lint, markup, cache-version, and UI/service-worker checks on pushes and pull requests |

`wrangler.toml` is the deploy configuration: it pins the Worker name, serves `[assets] directory = "."` without a `main` script, and sets `not_found_handling = "404-page"`. Keep it; do not convert this project to classic Pages (`pages_build_output_dir` or `wrangler pages deploy`). Workers Builds reads it directly.

`_headers` applies security and cache headers at deploy time; no dashboard rules are needed. No environment variables or Cloudflare service-account keys are required. Every section has its own `index.html`; no `_redirects`, `functions/`, or `package.json`. `.github/workflows/smoke-prod.yml` optionally checks the live URL.

## Routing and Workers.dev

Cloudflare serves static Worker assets through an active `workers.dev` subdomain or custom domain. A deployment can succeed yet serve nothing without an active route. If a Worker shows **No active routes**, enable its Workers.dev subdomain under **Workers & Pages → `sinonimia` → Settings → Triggers**. If only a route table is available, add `*/*` on the account's `workers.dev` zone for Worker `sinonimia`. Routes are dashboard settings, not `wrangler.toml`; enabling one needs no rebuild. If a deployment is not active afterward, retry or promote the latest successful deployment.

Implicit per-directory `index.html` lookup handles deep links without rewrites.

## Cache and service worker

`sw.js` uses network-first with cache fallback: online clients receive the server copy; cache is used offline. It declares a `VERSION` and a `FILES` (or `ARCHIVOS`) precache list. Bump `VERSION` in the same commit whenever a listed file changes; `scripts/checks/check-version-bump.js` enforces this in CI. Bump liberally so installed clients receive fixes. See `CLAUDE.md` §B.1. The shell is network-first; hash-keyed dictionary and pictogram caches are immutable and cache-first (see `CLAUDE.md` §B.1). `_headers` sets one-year immutable cache for dictionary, CSS, images, and app scripts.

## Deploy, rollback, and domains

Push to `main` to deploy automatically. Workers Builds handles production deploys, so no local `wrangler login` or GitHub deploy secret is needed. For a manual deployment or preview, run `npx wrangler deploy` (Wrangler reads `wrangler.toml`). To rebuild in the dashboard, open **Workers & Pages → sinonimia → Create deployment**. Roll back in **Deployments** by retrying or rolling back to a prior successful version.

To add a custom domain, use **Workers & Pages → `sinonimia` → Custom domains → Set up a custom domain**. Cloudflare configures DNS for a zone in the account; otherwise follow the wizard's DNS instructions. Current setup: No custom domain; the `workers.dev` URL is the live origin.

There are no API tokens or secrets to rotate. The GitHub integration uses OAuth; revoke access at [github.com/settings/applications](https://github.com/settings/applications).

## Project-specific notes

No server-side calls or environment variables. ARASAAC pictograms are bundled in `img/` and served from the same origin. The live 404 fallback was verified to return the styled `404.html`.

## References

- [`wrangler.toml`](wrangler.toml) — Worker and asset configuration.
- [`_headers`](_headers) — security and cache policy.
- [`.github/workflows/validate.yml`](.github/workflows/validate.yml) — validation; it does not deploy unless stated above.
- [`CLAUDE.md`](CLAUDE.md) — agent workflow and, where applicable, the canonical service-worker cache contract (§B.1).
- [Miralante's shared Cloudflare runbook](https://github.com/miralante/apptonomia/blob/main/CI-CD.md) — common setup and recovery steps.

## Housekeeping notes

The regenerable downloads in `scripts/download/` can be cleared with `node scripts/dev/clean-downloads.js`; the script keeps the source dumps that are slow to redo. The content pipeline is described in [`scripts/ingest/README.md`](scripts/ingest/README.md).
