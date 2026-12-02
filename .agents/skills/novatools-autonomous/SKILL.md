---
name: novatools-autonomous
description: Audits, inventories pruning candidates safely, researches niches, implements changes, and verifies NovaTools while keeping project memory in sync.
---
1. Check `git status -sb`, active branch, `AGENTS.md`, and `PLANS.md` before editing.
2. Never delete or disable features without explicit evidence and verification; keep changes minimal, isolated, and reversible.
3. Run relevant validation (`npm run lint`, `npm test`, `npm run build`, `npm run audit:public-routes`, `npm run lint:site-links`) and report exact `PASSED` / `FAILED` / `NOT RUN` results.
4. Update `docs/project-memory/CURRENT_STATE.md`, `TASK_TRACKER.md`, `NEXT_ACTIONS.md`, and `SESSION_LOG.md` after meaningful tasks so Claude or Antigravity can resume seamlessly.
