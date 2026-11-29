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
