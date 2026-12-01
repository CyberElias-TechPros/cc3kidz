/**
 * Production hydration — the one mechanism that makes every GET route work on Postgres.
 *
 * The store module keeps its shape (in-memory arrays), but when DATABASE_URL is set the
 * file fallback is skipped — so at server boot we fill the store from Postgres instead.
 * Writes then flow through the DAL/mirrors (dual-write), keeping memory and PG in step
 * for the life of the instance. Runs once per server instance via instrumentation.ts.
 *
 * Best-effort and defensive by design: if Postgres is unreachable the app still boots
 * (empty store, same as today) and every table hydrates independently.
 */
import { store } from './store'

const iso = (d: Date | null | undefined) => (d ? new Date(d).toISOString() : undefined)

export function mergeRows(key: string, rows: any[]) {
  const g: any = globalThis as any
  g.__cc3 = g.__cc3 || {}
  if (!g.__cc3[key]) g.__cc3[key] = []
  // only fill an empty key — a running dev instance may already hold file data
  if (g.__cc3[key].length > 0) return
  g.__cc3[key] = rows
}

export async function rowsToStore(p: any) {
  return Promise.all([
    p.user.findMany().then((us: any[]) => us.map((u: any) => ({
      id: u.id, name: u.name, email: u.email, phone: u.phone || undefined,
      password: u.passwordHash, role: u.role, emailVerified: u.emailVerified,
      cellId: u.cellId || undefined, department: u.department || undefined,
      createdAt: iso(u.createdAt)!,
    }))).then((r: any[]) => mergeRows('users', r)).catch((e: any) => console.warn('[hydrate] users:', e?.message)),

    p.convert.findMany().then((cs: any[]) => cs.map((c: any) => ({
      id: c.id, name: c.name, phone: c.phone || undefined, email: c.email || undefined,
      ageGroup: c.ageGroup, source: c.source, note: c.note || undefined, status: c.status,
      assignedTo: c.assignedTo || undefined, reporterId: c.reporterId || undefined,
      firstContactAt: iso(c.firstContactAt), history: c.history || [],
      decisionDate: iso(c.decisionDate)!, createdAt: iso(c.createdAt)!,
    }))).then((r: any[]) => mergeRows('converts', r)).catch((e: any) => console.warn('[hydrate] converts:', e?.message)),

    p.visit.findMany().then((vs: any[]) => vs.map((v: any) => ({
      id: v.id, name: v.name, phone: v.phone, email: v.email || undefined, date: v.date,
      visitors: v.visitors, firstTime: v.firstTime || undefined, children: v.children,
      note: v.note || undefined, status: v.status, adminNote: v.adminNote || undefined,
      createdAt: iso(v.createdAt)!,
    }))).then((r: any[]) => mergeRows('visits', r)).catch((e: any) => console.warn('[hydrate] visits:', e?.message)),

    p.prayer.findMany().then((ps: any[]) => ps.map((r: any) => ({
      id: r.id, name: r.name || undefined, contact: r.contact || undefined, category: r.category,
      body: r.body, confidential: r.confidential, followUp: r.followUp, status: r.status,
      assignedTo: r.assignedTo || undefined, createdAt: iso(r.createdAt)!,
    }))).then((r: any[]) => mergeRows('prayers', r)).catch((e: any) => console.warn('[hydrate] prayers:', e?.message)),

    p.testimony.findMany().then((ts: any[]) => ts.map((t: any) => ({
      id: t.id, name: t.name, title: t.title, category: t.category, body: t.body,
      consent: t.consent, status: t.status, createdAt: iso(t.createdAt)!,
    }))).then((r: any[]) => mergeRows('testimonies', r)).catch((e: any) => console.warn('[hydrate] testimonies:', e?.message)),

    p.volunteer.findMany().then((vs: any[]) => vs.map((v: any) => ({
      id: v.id, name: v.name, phone: v.phone, email: v.email || undefined,
      memberStatus: v.memberStatus, department: v.department, skills: v.skills || [],
      availability: v.availability || undefined, note: v.note || undefined, status: v.status,
      createdAt: iso(v.createdAt)!,
    }))).then((r: any[]) => mergeRows('volunteers', r)).catch((e: any) => console.warn('[hydrate] volunteers:', e?.message)),

    p.eventReg.findMany().then((rs: any[]) => rs.map((r: any) => ({
      id: r.id, eventSlug: r.eventSlug, name: r.name, phone: r.phone, email: r.email || undefined,
      attendees: r.attendees, member: r.member, ticket: r.ticket, createdAt: iso(r.createdAt)!,
    }))).then((r: any[]) => mergeRows('eventRegs', r)).catch((e: any) => console.warn('[hydrate] eventRegs:', e?.message)),

    p.contactMsg.findMany().then((cs: any[]) => cs.map((c: any) => ({
      id: c.id, name: c.name, phone: c.phone || undefined, email: c.email || undefined,
      category: c.category, message: c.message, method: c.method || undefined,
      createdAt: iso(c.createdAt)!,
    }))).then((r: any[]) => mergeRows('contacts', r)).catch((e: any) => console.warn('[hydrate] contacts:', e?.message)),

    p.newsletterSub.findMany().then((ns: any[]) => ns.map((n: any) => ({
      id: n.id, email: n.email, createdAt: iso(n.createdAt)!,
    }))).then((r: any[]) => mergeRows('newsletters', r)).catch((e: any) => console.warn('[hydrate] newsletters:', e?.message)),

    p.foundationReg.findMany().then((rs: any[]) => rs.map((r: any) => ({
      id: r.id, name: r.name, phone: r.phone, pref: r.pref, availability: r.availability || '',
      status: r.status || 'pending', cohort: r.cohort || undefined, createdAt: iso(r.createdAt)!,
    }))).then((r: any[]) => mergeRows('foundationRegs', r)).catch((e: any) => console.warn('[hydrate] foundationRegs:', e?.message)),

    p.attendanceReport.findMany().then((rs: any[]) => rs.map((r: any) => ({
      id: r.id, cellId: r.cellId, churchId: r.churchId || undefined, date: r.date,
      present: r.present, visitors: r.visitors, souls: r.souls, outreach: r.outreach || undefined,
      topic: r.topic || undefined, note: r.note || undefined, leaderId: r.leaderId || undefined,
      createdAt: iso(r.createdAt)!,
    }))).then((r: any[]) => mergeRows('attendance', r)).catch((e: any) => console.warn('[hydrate] attendance:', e?.message)),

    p.deptAttendance.findMany().then((rs: any[]) => rs.map((r: any) => ({
      id: r.id, departmentId: r.departmentId, date: r.date, present: r.present,
      late: r.late, absent: r.absent, activity: r.activity || undefined, note: r.note || undefined,
      leaderId: r.leaderId || undefined, createdAt: iso(r.createdAt)!,
    }))).then((r: any[]) => mergeRows('deptAttendance', r)).catch((e: any) => console.warn('[hydrate] deptAttendance:', e?.message)),

    p.foundationProgress.findMany().then((rs: any[]) => rs.map((r: any) => ({
      id: r.id, userId: r.userId, moduleSlug: r.moduleSlug, kind: r.kind,
      completed: r.completed, score: r.score || undefined, updatedAt: iso(r.updatedAt)!,
    }))).then((r: any[]) => mergeRows('foundationProgress', r)).catch((e: any) => console.warn('[hydrate] foundationProgress:', e?.message)),

    p.gamificationProgress.findMany().then((rs: any[]) => rs.map((r: any) => ({
      id: r.id, key: r.key, progress: r.progress, updatedAt: iso(r.updatedAt)!,
    }))).then((r: any[]) => mergeRows('gamification', r)).catch((e: any) => console.warn('[hydrate] gamification:', e?.message)),

    p.preference.findMany().then((rs: any[]) => rs.map((r: any) => ({
      userId: r.userId, dailyWord: r.dailyWord, lastDelivered: r.lastDelivered || undefined,
      updatedAt: iso(r.updatedAt)!,
    }))).then((r: any[]) => mergeRows('preferences', r)).catch((e: any) => console.warn('[hydrate] preferences:', e?.message)),

    p.givingTransaction.findMany({ include: { fund: true } }).then((ts: any[]) => ts.map((t: any) => ({
      id: t.id, userId: t.userId || undefined, fundSlug: t.fund?.slug || '', fundName: t.fund?.name || '',
      amount: Number(t.amount), currency: t.currency, reference: t.reference || undefined,
      popUrl: t.popUrl || undefined, popMime: t.popMime || undefined, note: t.note || undefined,
      status: t.status, verifiedBy: t.verifiedBy || undefined, verifiedAt: iso(t.verifiedAt),
      receiptNo: t.receiptNo || undefined, createdAt: iso(t.createdAt)!,
    }))).then((r: any[]) => mergeRows('giving', r)).catch((e: any) => console.warn('[hydrate] giving:', e?.message)),

    p.notification.findMany().then((ns: any[]) => ns.map((n: any) => ({
      id: n.id, userId: n.userId || undefined, title: n.title, body: n.body,
      href: n.href || undefined, read: n.read, createdAt: iso(n.createdAt)!,
    }))).then((r: any[]) => mergeRows('notifications', r)).catch((e: any) => console.warn('[hydrate] notifications:', e?.message)),

    p.auditLog.findMany().then((ls: any[]) => ls.map((l: any) => ({
      id: l.id, userId: l.userId || undefined, action: l.action, entity: l.entity || undefined,
      entityId: l.entityId || undefined, meta: l.meta || undefined, ip: l.ip || undefined,
      createdAt: iso(l.createdAt)!,
    }))).then((r: any[]) => mergeRows('auditLog', r)).catch((e: any) => console.warn('[hydrate] auditLog:', e?.message)),
  ])
}

/** Runs once per server instance (from instrumentation.register). */
export async function hydrateFromDb() {
  if (!process.env.DATABASE_URL) return
  try {
    const { getPrisma } = await import('./prisma')
    const p = getPrisma()
    if (!p || typeof (p as any).user?.findMany !== 'function') return
    await rowsToStore(p)
    const g: any = globalThis as any
    const counts = ['users', 'converts', 'visits', 'prayers', 'testimonies', 'volunteers', 'eventRegs', 'contacts', 'giving', 'notifications']
      .map(k => `${k}:${(g.__cc3[k] || []).length}`).join(' ')
    console.log(`[hydrate] Postgres store ready — ${counts}`)
  } catch (e: any) {
    console.warn('[hydrate] Postgres unavailable — running on empty store:', e?.message)
  }
}
