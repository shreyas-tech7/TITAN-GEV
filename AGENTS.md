# AGENTS.md

Every agent (Claude Code, Cowork, Codex, Hermes) reads this file before it does anything.
Confirm with this first line in your reply: "Read AGENTS.md (version <date>)."

AGENT-RULES START (version 2026-11-30)
These are stand-in rules. The agents-kit installer replaces everything between the
START and END lines with the current shared rules. Do not edit this block by hand.

1. Do not ask questions. If something is not clear, write your assumption and continue.
2. Do not stop until you have a deliverable result.
3. Use free tools and free tiers only. Do not spend money.
4. Skip any step that needs a key, a sign-in or a payment. List it under "Manual steps".
5. Never commit secrets. Keys go in .env (git ignored). List every key in .env.example.
6. Ask before you delete files, rewrite history or change anything you cannot undo.
7. Write the least code that works. Test each step before the next step.
8. Record each real choice (stack, service, data model) in DECISIONS.md.
9. Keep README.md and PROJECT_CONTEXT.md true when setup or commands change.
10. End with a plain recap: what works, what is left, Manual steps.
AGENT-RULES END

## Project notes

Put rules that are only for this project below this line. The installer keeps them.

- Read PROJECT_CONTEXT.md next, then DECISIONS.md, then SCOPE.md.
- This repo holds no upstream code. The Docker build fetches the commit in `UPSTREAM_COMMIT` and builds it unchanged.
- The gateway is the only listener the internet reaches. Never weaken a gate check to make a test pass.
- Never log a query string, a cookie or a secret.
- Use Node.js 24. Earlier notes say the tests also pass on Node.js 22; not re-checked on 2026-12-27.

### Commands

| Task | Command |
| --- | --- |
| Unit tests (no install needed) | `npm test` |
| Lint | `npm run lint` (`node --check` on server, scripts and test files) |
| Fetch the pinned upstream | `npm run upstream:fetch` |
| Build the upstream app | `npm run upstream:build` |
| Gate smoke test (after the build) | `npm run smoke` |
| Run locally (port 7860) | `npm start` |
| Docker image | `docker build -t titan-gev .` |
| Live checks | `GEV_TOKEN=<fresh token> npm run verify:live -- <host URL>` |
| Secret scan | `gitleaks git . --redact --config .gitleaks.toml` |

### Folder map

| Path | What it holds |
| --- | --- |
| `server` | Gateway: token check, session cookie, headers, path rules, rate limits, runtime dist prep. |
| `test` | node:test unit tests and the shared token vectors. |
| `scripts` | Upstream fetch, smoke test, live checks, Hugging Face sync. |
| `docs` | Hosting comparison. |
| `.devcontainer` | Codespaces fallback. |
| `evals` | Gateway behaviour cases, each tied to a test. |
| `Dockerfile`, `render.yaml` | Image and Render blueprint. |
