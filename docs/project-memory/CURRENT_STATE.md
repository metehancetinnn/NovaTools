# NovaTools Current State
- `origin/main` is at `b9987e10` (2026-12-08), including:
  - PR #291 (`6341a79c`): D-016 placeholder/empty-hub retirement (410) and `docs/research/global-niche-discovery/`.
  - PR #292 (`8a0ea614`): Header/navigation link cleanup (`fix/dead-header-nav-links` `886db818` was squashed into this commit).
  - PR #293 (`b9987e10`): Auditable school counseling reports focus (`pre-post-core.mjs` text-scale & per-item small-group denominator warnings, `tests/pre-post-results.mjs`, `tests/e2e/pre-post-workflow.spec.mjs`, `scripts/audit-dependencies.mjs` + `tests/dependency-audit-contract.mjs`, CI Lighthouse gate ordering).
- Active audit branch: `mission/audit-and-memory-sync` (branched from `origin/main` `b9987e10`).
- Local `main` (`6f0409c6`) is 4 commits behind `origin/main` (not fast-forwarded during this audit); `fix/dead-header-nav-links` (`886db818`) and worktree `C:/Users/MeteHUN48/NovaTools-Codex-Rota-Duzeltme` (`fix/retired-aliases-and-geo-related` at `8a0ea614`) remain preserved.
- Preserved untracked local file: `.claude/launch.json`.
- Niche status: `GN-01` (global expansion of `Pre/Post Results Builder`) remains **preliminary / unvalidated (`VALIDATION REQUIRED`)** pending `G-R0` interviews, GSC/search demand data (`UNKNOWN`), and `D-014` legal/tax clearance.
- Local verification note (2026-12-08): `lint` (0 errors, 0 warnings after dead-code/const cleanup), `npm test` (including `test:legacy-core` 78/78 and `tests/vite-dev-canonical-routes.mjs` outside Windows port-binding sandbox), `dependency-audit-contract.mjs`, `audit-dependencies.mjs` (`cross-spawn@7.1.2`, production high/critical=0, all critical=0; dev high=28, total=53), `build`, and post-build CI audits passed. `build:prerender-home` skipped locally because `@playwright/test` is not installed locally (installed in CI deploy workflow).
