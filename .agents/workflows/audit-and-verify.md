---
description: "Standard audit, build, and verification workflow for NovaTools"
---
1. Inspect `git status -sb` and `git log -n 3 --oneline`.
2. Run `npm run lint` and `npm test`.
3. If routes, SEO, manifests, or assets changed, run `npm run build` and `npm run lint:site-links`.
4. Update `docs/project-memory/CURRENT_STATE.md` and `SESSION_LOG.md` with real outcomes.
