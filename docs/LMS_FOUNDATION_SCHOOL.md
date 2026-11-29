# LMS Build-Out — Foundation School + Kids Progress

Companion to the 10-item audit (`FULL_SITE_AUDIT.md`). This closes the audit's Foundation/Kids gaps using the **Loveworld Foundation School Manual (March 2021, 72pp)** — uploaded by the user — as the authoritative content source.

## Foundation School (member LMS)

**Content** — `src/data/foundationModules.json` holds the full 8-part curriculum exactly as the manual structures it (Classes 1–7 with 4a/4b): memory verses (KJV), per-class topics with scripture points, take-home assignments, prescribed books & messages, and the exam composition. `src/data/foundationQuizzes.json` holds the Class Examinations (Section C, 40% weight) — 5 questions per class with scripture references.

**Assessment model (manual §examinations)** — overall standing = attendance 30% + assignments 30% + examination 40%. Exam score below 50% → retake classes, withdrawn from impending graduation; 50–99% → makeup class before graduation day; exams held ≥1 week before graduation day. All four gates are enforced in code (`/member/foundation`, `/api/foundation/certificate`).

**Routes**
| Route | Purpose |
|---|---|
| `/member/foundation` | My Classes — progress dashboard, weighted standing, eligibility banner |
| `/member/foundation/[module]` | Class viewer — intro, memory verse, topics, assignment checkboxes, attendance + studied marks, books/messages |
| `/member/foundation/[module]/exam` | Shuffled class exam — one question at a time, score recorded, per-answer review with references |
| `/member/foundation/certificate` | Server-verified printable certificate (gold-seal layout, Pastor Kelson signature line, certificate number `CC3FS-<year>-<id>`) |

**API**
- `POST /api/foundation-progress` — kind-aware records (`module` / `attendance` / `assignment` / `exam`), one row per (user, class, kind); exam rows carry `score` 0–100. Validated by `foundationProgressSchema` (`kind` added).
- `GET /api/foundation-progress?all=1` — admin feed incl. a `{userId → name,email}` map.
- `GET /api/foundation/certificate` — recomputes eligibility from stored progress server-side; 403 with pillar breakdown until every class is attended, every assignment submitted, and every exam ≥ 50%.
- `PATCH /api/foundation` — admin `approve → active`, `graduate → graduated`, `reopen → pending` (also accepts raw `status`); audit-logged.

**Admin dashboard** (`/admin/foundation`) — live registrations table with approve/graduate/reopen actions and status pills; per-student kind-aware standing (tap to expand the per-class grid: studied/attendance/assignment/exam%); curriculum overview.

## Kids / Rhapsody progress

- `POST|GET /api/gamification/progress` — real server persistence (was an echo stub). Snapshots are keyed by signed-in user id, or an HttpOnly `cc3_gid` device cookie for anonymous readers; Zod-validated; flushed to `.data/db.json` via the existing persist layer. The client engine (`src/lib/gamification/engine.ts`) keeps localStorage as the fast path, debounces POSTs (2s), beacons on tab-hide, and adopts the higher-points server snapshot on load — cross-device without losing offline progress.
- Per-lesson assessment: `src/lib/kidsLessonQuizzes.ts` links each of the 113 Bible lessons to chapter-matched questions from the 139-question pool (exact reference → chapter overlap → same book). Inline player (`LessonQuiz.tsx`) uses the existing kids design system and records XP via `recordQuiz('lesson:<slug>', …)`.
- Quiz Arena now records XP at round end (it previously awarded none).

## Rate limits

`foundation-progress` 60/min, `gamification` 120/min presets added (`src/lib/rate-limit.ts`) — a sitting member submits 4 kinds × 8 classes plus exams in one pass.

## Cascade fix

`.card.bg-navy` compound rule added (`globals.css`): `.bg-navy` sorts before `.card` in the compiled layer, so every `card bg-navy` hero (admin Foundation, admin overview, member pages) silently rendered white. One rule heals all instances.

## Verified (local prod build + chromium, axe with wcag2a/2aa/21aa/22aa)

| Check | Result |
|---|---|
| Member full pass → certificate | 200; weighted 95% = 30/30/40 math exact; cert number issued |
| Exam E2E (browser) | 5 answers → submit → result page → score persisted (update-in-place) |
| Registration → approve → graduate → reopen | statuses mutate, 401 for non-admin |
| Gamification device persistence | POST sets `cc3_gid`; GET returns snapshot; junk payload 400 |
| axe (6 surfaces: portal, class, exam, certificate, admin, lesson+quiz) | **0 violations** (2 color-contrast *incomplete* on admin/kids = axe-undecidable decorative styling, consistent with prior audits) |
| vitest | 14/14 pass |
| Screenshots | portal, class viewer, exam, certificate, admin (incl. expanded student grid), kids lesson quiz — all reviewed |

## Follow-up completion phase (same day)

| Item | Status |
|---|---|
| TS strict | **0 errors** — CI now enforces `tsc --noEmit` (TODO removed): null-guards (`env!`), `emailVerified` on PG login path, `OUTREACH` badge union + CSS, `trackConversion` import, `cache!`/`NODE_ENV` narrowing |
| Prisma parity | `FoundationProgress.kind` + `@@unique([userId, moduleSlug, kind])`; new `GamificationProgress` model; mirrors are kind-aware |
| Nav doors | header nav **wraps** (`flex-wrap`, compact 13px items) instead of clipping — all items visible at 1280/1024 on main/teens/youth (was 60/47/39%); burger + drawer below 1280; drawer grouped (Menu / Quick actions / churches / contact), Escape closes, body-scroll locked, `aria-current` on desktop + drawer links; KidsNav Escape too |
| Salvation pathway | **`/salvation`** — Word-based plan of salvation (KJV), prayer of faith, 4-step follow-up road (house → Foundation School → cell → Rhapsody); linked from home hero, all 3 footers, Foundation School hero; in sitemap (0.9) |
| Certificate verification | `GET /api/foundation/certificate/verify?no=CC3FS-…` (public) + `/foundation-school/verify` lookup page — recomputes eligibility exactly as issuance does; returns name/programme/standing only |
| Cohorts | live cohort board on admin dashboard (from `foundationCohorts.json`), per-registration cohort dropdown, auto-place into the upcoming cohort on approve |
| Notifications | approve/graduate push in-app notifications (phone-match to member account) + best-effort email via the Resend abstraction |
| Exam depth | Section C pools doubled to **10 questions per class** (manual-faithful, with references); shuffled per attempt |
| Sliders | ChurchSlider + HeroSlider: touch swipe + arrow-key navigation, focusable |
| Tap targets | slider dots to 24px hit areas (visible dot painted smaller via `content-box`) — home/teens/cells/group now **CLEAN** on target-size except the third-party leaflet marker |
| Actions | `checkout`/`setup-node` bumped to v5 (Node 20 deprecation annotation) |
