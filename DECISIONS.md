# DECISIONS.md

What we chose and why. Newest entry on top, right after the --- line.
Never delete an entry. If a choice changes, add a new entry and mark the old one
`Status: Replaced by D-00X`.

Entry format:

```
## D-00X: Title
- Date: YYYY-MM-DD
- Status: Accepted | Replaced by D-00X
- Decision: what we chose
- Why: the reason
- Options we skipped: what else we looked at, and why not
- Undo cost: low | medium | high, and what undoing would take
```

---

## D-002: December 2026 cleanup
- Date: 2026-12-02
- Status: Accepted
- Decision: December 2026 cleanup: standard files, CI checks, fixes listed in PR
- Why: Every repo gets the same agent rules, docs, secret scan and CI checks.
- Options we skipped: A full linter such as ESLint (it adds a dependency, and the repo has none). A path allowlist in gitleaks (it skips whole files).
- Undo cost: Revert the merge commit

## D-001: Host on Render free with an Ed25519 token gate
- Date: 2026-10-01
- Status: Accepted
- Decision: Run the pinned upstream app behind a small gateway in one Docker image on Render's free web service. The Worker signs tokens and the gateway only verifies them.
- Why: The app needs a Node server, so a static host cannot serve it. Hugging Face Docker Spaces need a paid plan. See `docs/HOSTING.md`.
- Options we skipped: Hugging Face Spaces (paid), Codespaces (sleeps, and a private port cannot be embedded), a shared secret token (gev1, replaced because both sides held the secret).
- Undo cost: medium. Move the image to another Docker host and update the dashboard URL.
