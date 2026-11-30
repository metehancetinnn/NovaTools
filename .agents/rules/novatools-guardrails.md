---
trigger: always_on
description: "NovaTools product truth, Claude handoff continuity, security, and verification rules"
---
# NovaTools Guardrails
- Follow `AGENTS.md` surgical edit rules: plan before multi-step edits, avoid broad rewrites, keep changes minimal and reversible.
- Preserve existing branch/worktree state and never overwrite user changes or `.claude/launch.json`.
- Treat retired file/PDF/image tools (410) as retired; lead with current verified tools (Pre/Post Results Builder, RLSProof, 21 tools across 6 categories) per repo truth.
- Keep Cloudflare Pages and Vercel distinct until verified; protect `api/live-data.js` and MPA/i18n/category routes.
- Never print or commit secrets, tokens, passwords, private keys, or production `.env` values.
- Never report unrun or failed checks as passed; update `docs/project-memory/` after meaningful tasks.
