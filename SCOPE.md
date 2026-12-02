# SCOPE.md

TITAN-GEV is a gate in front of a third party globe app. It runs no agent actions.
It sends no messages, makes no payments, deletes nothing and posts nothing.
The only write it can cause is a sync of build inputs to a Hugging Face Space from CI, and only when the owner sets `HF_TOKEN`.

## What the gateway may do

- Check an Ed25519 access token that the TITAN Worker signed, once per token.
- Turn a valid token into a session cookie and forward requests to the app on loopback.
- Answer `/healthz` for anyone, with CORS for the dashboard origin only.
- Apply the Cesium ion token to a runtime copy of the build at start.

## What it must never do

- Make a token. It holds only the public key (`GEV_VERIFY_KEY`).
- Act as an open proxy, or forward a path it did not check.
- Open Provider Settings (`/api/setup/*`), even for a valid session.
- Open the paid routes (`/api/realtime/*`, `/api/openai/*`) unless the owner sets `GEV_ALLOW_PAID_ROUTES=1`.
- Log a query string, a cookie or a secret.
- Pass the verify key, the Hugging Face token, the Cesium token or paid provider keys to the app process.

## Steps that need a person

| Step | Who does it |
| --- | --- |
| Set or change `GEV_VERIFY_KEY` and `CESIUM_ION_TOKEN` on Render | Owner |
| Rotate the Worker signing key (TITAN-Runner workflow, then update `GEV_VERIFY_KEY`) | Owner |
| Turn on the paid routes | Owner, by setting `GEV_ALLOW_PAID_ROUTES=1` |
| Turn on the Hugging Face sync | Owner, by adding the `HF_TOKEN` secret |
| Change `UPSTREAM_COMMIT` | Owner, through a reviewed pull request |

## Evals

`evals/cases.jsonl` holds gateway behaviour cases. Each case names the test that proves it.
`test/evals.test.mjs` fails if a named test is missing.
