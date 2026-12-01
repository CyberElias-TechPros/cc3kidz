# Production Database Runbook — Postgres + Neon

The app is production-ready on **managed PostgreSQL** via Prisma. Dev stays zero-config
(file-json store); setting `DATABASE_URL` flips the whole app to the database.

## What happens when DATABASE_URL is set

| Layer | Behaviour |
|---|---|
| Boot (`src/instrumentation.ts`) | `hydrateFromDb()` loads every board (users, converts, visits, prayers, testimonies, volunteers, event regs, contacts, newsletters, foundation regs + progress, attendance ×2, gamification, preferences, giving incl. fund names, notifications, audit log) into the store — once per server instance |
| Writes | Store push (fast path) **+** Postgres mirror (`src/lib/dal.ts` — `updateMirror` / `upsertByKey` / `createMirror` / `mirrorGivingTx`), all best-effort with logged failures |
| Reads | All GET routes keep reading the store — which hydration filled from PG |
| Auth | `verifyUser` prefers PG (`prisma.user.findUnique`); file users are dev-only |
| Daily Word | Vercel Cron (`/api/cron/daily-word`, 05:00) + the traffic heartbeat both call `maybeRunDailyWord()`; per-user `lastDelivered` dedupe lives in the `Preference` table |

## Setup (Vercel + Neon)

1. Create a Neon project → copy the **pooled** connection string (`...-pooler.../neondb?sslmode=require`).
2. Vercel → Project → Settings → Environment Variables:
   - `DATABASE_URL` = the pooled connection string (Production + Preview)
   - `SESSION_SECRET` = 32+ random chars
   - `RESEND_API_KEY` = from resend.com (email delivery; falls back to log without it)
   - `CRON_SECRET` = any long random string (protects the cron endpoint)
3. Apply migrations once (from a machine with full network):
   `DATABASE_URL="..." npx prisma migrate deploy`
4. Seed the demo/office accounts + giving funds:
   `DATABASE_URL="..." npm run db:seed`
   (Change the demo passwords or delete the seeded accounts for a live church.)
5. Deploy. The cron appears under Vercel → Settings → Cron Jobs.

## Schema & migrations

- Schema: `prisma/schema.prisma` (20 models — `Preference` added for the Daily Word opt-in;
  `Convert.history`/`firstContactAt`, `Visit.status`/`adminNote`, `Prayer.assignedTo`,
  `FoundationReg.status`/`cohort` added to mirror what the boards already used).
- Initial migration: `prisma/migrations/0_init` (hand-written to match the schema — CI
  drift-checks it with `prisma migrate diff` so it can never silently diverge).
- After schema edits: `npx prisma migrate dev --name <change>` locally, commit the
  generated migration. CI enforces `deploy` + drift-check + a live two-restart E2E
  (`.github/workflows/ci.yml`, `db` job, `scripts/pg-e2e.mjs`).

## Known limits (deliberate, revisited if scale demands)

- Instance memory hydrates at boot; a write on instance A appears on instance B at its
  *next* cold start. Single-region, church-scale traffic makes this a non-issue today.
  The clean fix (read PG directly per request) is logged in the skills-audit backlog.
- `hydrateFromDb` fills only empty keys, so a dev server with file data is never clobbered.
