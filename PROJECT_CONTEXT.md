# PROJECT_CONTEXT.md

## Purpose

TITAN-GEV hosts the open source God's Eye View globe behind a token gate.
The TITAN dashboard embeds it as a tab.

## Stack

- Node.js 24, no runtime dependencies in this repo.
- Gateway in plain Node ES modules (`server`). node:test for tests.
- Docker image that fetches one pinned upstream commit and builds it with Vite.
- Render free web service (Docker), blueprint in `render.yaml`. Live at https://titan-gev.onrender.com.
- Optional Hugging Face Space sync (needs a paid plan, so it is off).

## Where things live

| Path | What |
| --- | --- |
| `server/gateway.mjs` | Request handling, gate, proxy to the app |
| `server/token.mjs` | Access token and session cookie checks |
| `server/paths.mjs`, `server/headers.mjs` | Path rules and header rewrites |
| `server/ratelimit.mjs` | In-memory token buckets |
| `server/config.mjs` | Env parsing and the child process env filter |
| `test` | Unit tests and shared token vectors |
| `scripts` | Upstream fetch, smoke test, live checks, Space sync |
| `UPSTREAM_COMMIT` | The pinned upstream commit |

## Current state (2026-12-02)

- 59 of 59 unit tests pass. The upstream build and the gate smoke test pass locally.
- CI on `main` was green on 2026-10-02. No commits since then.
- Render shows the last deploy on 2026-10-02.

## Next work

1. Bump `UPSTREAM_COMMIT` when the upstream app has fixes, and let CI test it.
2. Decide whether to keep the stale branches `docs/render-confirmed` and `feat/signed-tokens`.
3. Add a scheduled CI run so the Render host gets a weekly live check.
