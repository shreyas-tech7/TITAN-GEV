# RUNBOOK.md

## Start

Local, gated, on port 7860:

```sh
npm run upstream:fetch
npm run upstream:build
GEV_VERIFY_KEY=<public x value> npm start
```

Docker:

```sh
docker build -t titan-gev .
docker run --rm -p 7860:7860 -e GEV_VERIFY_KEY=<public x value> titan-gev
```

## Stop

Press Ctrl+C, or run `docker rm -f <container>`.
On Render, choose Suspend on the service page. Resume brings it back.

## Deploy

Render deploys on its own when a commit on `main` passes the GitHub checks (`autoDeployTrigger: checksPass`).
First setup: Render, New, Blueprint, pick this repo, apply `render.yaml`, paste `GEV_VERIFY_KEY`.

## Roll back

1. Render service page, Events, pick the last good deploy, choose Rollback.
2. In git, revert the bad merge commit on `main` with a pull request. Do not force push.

## Check health

- `curl https://titan-gev.onrender.com/healthz` returns `{"ok":true,"service":"titan-gev","status":"ready"}` (checked 2026-12-27; the root returned 401 as expected without a session).
- A free service sleeps after 15 idle minutes. The first request can take about a minute.
- Full live check: run the **GEV live check** workflow in TITAN-Runner, or `GEV_TOKEN=<fresh token> npm run verify:live -- https://titan-gev.onrender.com`.

## Rotate a key (owner steps)

- Signing key: run the TITAN-Runner workflow **Provision GEV signing key** with rotate set to true. Then paste the new public `x` value into `GEV_VERIFY_KEY` on Render. Old tokens stop working.
- Cesium ion token: make a new token in Cesium ion, restrict it to the host origin, put it in the Render secret `CESIUM_ION_TOKEN`, and delete the old one.
- Provider keys (OpenSky, TomTom, FIRMS, AISStream, LL2): make a new key at the provider, update the Render secret, revoke the old key.
- `HF_TOKEN`: revoke it on Hugging Face and replace the GitHub secret.

## Common errors

| Error | Cause | Fix |
| --- | --- | --- |
| Every gated route returns 401 and the log names `GEV_VERIFY_KEY` | Key missing or not 32 bytes of base64url | Paste the `x` value from the Worker's `GET /gev/jwks` |
| The dashboard tab says waking | The free service slept | Wait about a minute. The tab retries |
| The tab shows 401 after a while | Session idle for 30 minutes, or the host restarted | The dashboard asks the Worker for a fresh token |
| The cookie is dropped in the iframe | The browser blocks partitioned cookies | Use Open full screen |
| gitleaks finds a test value | A new fake value in a test | Add the exact value to `.gitleaks.toml`. Never allowlist a real key |
