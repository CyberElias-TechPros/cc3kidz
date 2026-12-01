# App Skills Audit — wondelai/skills pass

Audited with the wondelai/skills frameworks (`high-perf-browser`, `ux-heuristics`,
`design-everyday-things`, `refactoring-ui`, `conversion-optimization`, `made-to-stick`,
`microinteractions`). Findings ledger; each fix ships with the evidence row behind it.

## Findings & status

| # | Skill | Finding | Severity | Fix | Status |
|---|---|---|---|---|---|
| 1 | high-perf-browser | Header/logo PNG preloaded on every page at 336KB (main) and 300KB (kids), used as favicon too | 3 | WebP conversion: main 336KB→87KB, kids 300KB→30KB, teens 119KB→20KB, light 107KB→~18KB; favicon resized to 64px (336KB→5.5KB); refs updated, cache-buster bumped | BUILT |
| 2 | high-perf-browser | 28 of 43 `<img>` eager-loaded incl. below-fold galleries/sliders | 2 | `loading="lazy" decoding="async"` on 12 below-fold images across main/teens/youth/kids pages, FB gallery grid, footer brand | BUILT |
| 3 | ux-heuristics / design-everyday-things | Form errors render but are not announced — 10 forms had no `role="alert"`; screen readers stayed silent on failure | 3 | `role="alert"` on every error box (forms + login/register/admin + converts) | BUILT |
| 4 | conversion-optimization | JoinCellForm showed "Request sent ✓" but never POSTed — cell requests were silently lost | 4 | Wired to the existing Cell-Ministry contact door (`/api/contact`, category "Cell Ministry"), pending state + announced errors; suggestion UI preserved | BUILT |
| 5 | ux-heuristics | `/assets/*` already content-cached immutable; compressions OK (Next default gzip/br) | pass | — | PASS |
| 6 | made-to-stick | In-app copy already concrete and pastoral (no jargon walls found on key screens) | pass | — | PASS |
| 7 | microinteractions | All form submits already carry pending states; buttons disabled while loading | pass | — | PASS |

## Out of scope this pass (logged for a future sprint)

- `refactoring-ui`: grayscale hierarchy pass + spacing-scale sweep across all 130 pages (needs its own session).
- `high-perf-browser`: hero `<img>` on `/` is an external FB CDN URL (`sundayServiceUrl`) — can be cached/proxied server-side later.
- Code-quality journeys (346 `any`): CI already enforces `tsc --noEmit`; refactor is separate work.
