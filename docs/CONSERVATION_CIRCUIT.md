# The Conservation Circuit

*"For this is good and acceptable in the sight of God our Saviour; who will have all men to be saved, and to come unto the knowledge of the truth."* — 1 Timothy 2:3–4 (KJV)

Winning souls is not the finish of the work — it is the start. *"Behold, I say unto you, Lift up your eyes… the fields are white already to harvest"* (John 4:35); and the harvest is conserved, not merely counted: *"…that your fruit should remain"* (John 15:16).

The Conservation Circuit is the church system that carries a soul — in order, with a name — from the moment of decision until they are grounded:

**New decision → Contacted → Visited → Placed in a cell → Foundation School → Grounded ✓**

## Surfaces

| Surface | What it does |
|---|---|
| `/salvation` — "I have received Christ today" | The decision form at the moment of decision. On submit: a `Convert` record, admins/leaders notified, and the convert sees the road ahead (Foundation School, cell, church). |
| `/kids/parents` — "Tell us — my child received Jesus" | Guardian variant (`source=kids-parent`, `ageGroup=child`). **Safeguarding:** a child record *requires* guardian name + contact; follow-up is with the guardian, never the child directly. |
| `/member` — "I won a soul" | Members report decisions from campus, work, outreach. Signed-in reporter recorded; the soul enters the same pipeline with a name. |
| `/admin/converts` — Souls & Follow-up | The staff board: this month's decisions, in-progress count, grounded count, stage filters, forward-only status actions, shepherd assignment (assignee notified in-app). "FS-enrolled" links to the Foundation School board for registration. |

## Data & rules

- Model: `Convert` (`prisma/schema.prisma`) — `name`, `phone`, `email?`, `ageGroup`, `source`, `note?`, `status`, `assignedTo?`, `reporterId?`, indexed on `status` and `createdAt`.
- Pipeline is **forward-only** (`src/lib/converts.ts` — unit-tested): the API rejects any demotion. Idempotent same-stage writes are allowed.
- Every create and transition is AuditLogged; every new decision notifies admins/leaders in-app (`Notification` + persist flush), best-effort.
- Storage follows the repo's dual-path: **PostgreSQL via Prisma when `DATABASE_URL` is set** (production/CI), otherwise the `.data/db.json` fallback (`persist.ts`).
- API: `POST /api/convert` (public; origin-checked, rate-limited, zod-validated), `GET/PATCH /api/admin/converts` (leader/admin; PATCH admin+superadmin, forward-only, AuditLogged).

## What it is deliberately not

No external SMS/email providers beyond the existing email util; no cell-matching algorithm; no restructuring of the outreach attendance schema (the `souls` counter there remains a weekly number — names now live on the board). Additive only.
