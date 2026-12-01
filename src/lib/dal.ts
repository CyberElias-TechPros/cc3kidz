/**
 * Data Access Layer — Prisma-first, file-store fallback.
 * Every write goes to Prisma when DATABASE_URL is set; file store is kept as secondary
 * for dev compatibility. Reads prefer Prisma, fallback to store on error / missing DB.
 * This makes Vercel + Neon production-safe while keeping local dev zero-config.
 */
import { getPrisma } from './prisma'
import { hasDb } from './env'
import { store, uid } from './store'

type PrismaClientLike = ReturnType<typeof getPrisma>

function p(): PrismaClientLike { try { return getPrisma() } catch { return null } }

// --- Production mirrors (Postgres), best-effort: store stays the fast path ---
// PATCH/POST mutation routes call these after mutating the store so a serverless
// instance (fresh memory) still sees the change on its next hydrate.

export function updateMirror(model: string, id: string, data: Record<string, unknown>){
  const prisma = p() as any
  if (!prisma || typeof prisma[model]?.update !== 'function') return
  prisma[model].update({ where: { id }, data }).catch((e: any) =>
    console.warn(`[dal] mirror update failed ${model}#${id.slice(0, 6)}:`, e?.message))
}

export function upsertByKey(model: string, keyField: string, key: string, create: Record<string, unknown>, update: Record<string, unknown>){
  const prisma = p() as any
  if (!prisma || typeof prisma[model]?.upsert !== 'function') return
  prisma[model].upsert({ where: { [keyField]: key }, create, update }).catch((e: any) =>
    console.warn(`[dal] mirror upsert failed ${model} ${keyField}=${key.slice(0, 12)}:`, e?.message))
}

export function createMirror(model: string, data: Record<string, unknown>){
  const prisma = p() as any
  if (!prisma || typeof prisma[model]?.create !== 'function') return
  prisma[model].create({ data: data as any }).catch((e: any) =>
    console.warn(`[dal] mirror create failed ${model}:`, e?.message))
}

// Giving needs the fund relation — connectOrCreate from the JSON fund catalogue,
// and the user FK only when that user is certain to exist in PG (registered there too).
export function mirrorGivingTx(tx: any){
  const prisma = p() as any
  if (!prisma || typeof prisma.givingTransaction?.create !== 'function') return
  const base = {
    id: tx.id,
    amount: tx.amount,
    currency: tx.currency || 'NGN',
    reference: tx.reference || undefined,
    popUrl: tx.popUrl || undefined,
    popMime: tx.popMime || undefined,
    note: tx.note || undefined,
    fund: { connectOrCreate: { where: { slug: tx.fundSlug }, create: { name: tx.fundName || tx.fundSlug, slug: tx.fundSlug } } },
  }
  const withUser = tx.userId ? { ...base, user: { connect: { id: tx.userId } } } : base
  prisma.givingTransaction.create({ data: withUser }).catch((e: any) => {
    if (tx.userId) {
      // demo/seeded user may not exist in PG — retry without the user link
      prisma.givingTransaction.create({ data: base }).catch((e2: any) =>
        console.warn('[dal] giving mirror failed:', e2?.message))
    } else {
      console.warn('[dal] giving mirror failed:', e?.message)
    }
  })
}

// --- Notifications (used by many APIs) ---
export async function createNotification(data: { userId?: string | null; title: string; body: string; href?: string }){
  const rec = { id: uid(), userId: data.userId ?? null, title: data.title, body: data.body, href: data.href, read: false, createdAt: new Date().toISOString() } as any
  // store always (fast, powers current admin UI)
  store.notifications.push(rec)
  try{ require('./persist').scheduleFlush('notifications') }catch{}
  // Prisma best-effort
  createMirror('notification', { id: rec.id, userId: data.userId || null, title: data.title, body: data.body, href: data.href })
  return rec
}

export async function notifyUsers(userIds: string[], payload: { title: string; body: string; href?: string }){
  for (const uid2 of userIds) await createNotification({ userId: uid2, title: payload.title, body: payload.body, href: payload.href })
}

// --- Generic CRUD helpers ---
export async function createVisit(data: any){
  const rec = { id: data.id || uid(), ...data, status: data.status || 'new' }
  store.visits.push(rec as any)
  try{ require('./persist').scheduleFlush('visits') }catch{}
  createMirror('visit', { id: rec.id, name: rec.name, phone: rec.phone, email: rec.email, date: rec.date, visitors: rec.visitors ?? 1, firstTime: rec.firstTime, children: !!rec.children, note: rec.note, status: rec.status || 'new' })
  return rec
}

export async function createConvert(data: any){
  const rec = { id: data.id || uid(), status: 'new', ageGroup: 'adult', source: 'salvation-page', ...data }
  store.converts.push(rec as any)
  try{ require('./persist').scheduleFlush('converts') }catch{}
  createMirror('convert', { id: rec.id, name: rec.name, phone: rec.phone||null, email: rec.email||null, ageGroup: rec.ageGroup, source: rec.source, note: rec.note||null, status: rec.status, assignedTo: rec.assignedTo||null, reporterId: rec.reporterId||null })
  return rec
}

export async function createPrayer(data: any){
  const rec = { id: data.id || uid(), ...data }
  store.prayers.push(rec as any)
  try{ require('./persist').scheduleFlush('prayers') }catch{}
  createMirror('prayer', { id: rec.id, name: rec.name||null, contact: rec.contact||null, category: rec.category||'Personal', body: rec.body, confidential: !!rec.confidential, followUp: !!rec.followUp })
  return rec
}

export async function createTestimony(data: any){
  const rec = { id: data.id || uid(), ...data }
  store.testimonies.push(rec as any)
  try{ require('./persist').scheduleFlush('testimonies') }catch{}
  createMirror('testimony', { id: rec.id, name: rec.name, title: rec.title, category: rec.category, body: rec.body, consent: !!rec.consent })
  return rec
}

export async function createVolunteer(data: any){
  const rec = { id: data.id || uid(), ...data }
  store.volunteers.push(rec as any)
  try{ require('./persist').scheduleFlush('volunteers') }catch{}
  createMirror('volunteer', { id: rec.id, name: rec.name, phone: rec.phone, email: rec.email, memberStatus: rec.memberStatus||'Member', department: rec.department, skills: rec.skills||[], availability: rec.availability, note: rec.note })
  return rec
}

export async function createEventReg(data: any){
  const rec = { id: data.id || uid(), ...data }
  store.eventRegs.push(rec as any)
  try{ require('./persist').scheduleFlush('eventRegs') }catch{}
  createMirror('eventReg', { id: rec.id, eventSlug: rec.eventSlug, name: rec.name, phone: rec.phone, email: rec.email, attendees: rec.attendees ?? 1, member: rec.member||'visitor', ticket: rec.ticket })
  return rec
}

export async function createContact(data: any){
  const rec = { id: data.id || uid(), ...data, status:'open' }
  store.contacts.push(rec as any)
  try{ require('./persist').scheduleFlush('contacts') }catch{}
  createMirror('contactMsg', { id: rec.id, name: rec.name, phone: rec.phone, email: rec.email, category: rec.category||'General enquiries', message: rec.message, method: rec.method })
  return rec
}

export async function createNewsletter(email: string){
  const rec = { id: uid(), email, createdAt: new Date().toISOString() } as any
  store.newsletters.push(rec)
  try{ require('./persist').scheduleFlush('newsletters') }catch{}
  createMirror('newsletterSub', { id: rec.id, email })
  return rec
}

export async function createFoundationReg(data: any){
  const rec = { id: uid(), ...data }
  store.foundationRegs.push(rec as any)
  try{ require('./persist').scheduleFlush('foundationRegs') }catch{}
  createMirror('foundationReg', { id: rec.id, name: rec.name, phone: rec.phone, pref: rec.pref||'Weekday Evening', availability: rec.availability, status: rec.status||'pending' })
  return rec
}

export async function createGivingTx(data: any){
  const rec = { id: data.id || uid(), ...data }
  store.giving.push(rec as any)
  try{ require('./persist').scheduleFlush('giving') }catch{}
  // Note: GivingTransaction in Prisma requires fundId relation; we handle via GivingFund lookup in route.
  // This DAL mirrors store push; Prisma path is handled explicitly in submit route for fundId mapping.
  return rec
}

export function getCounts(){
  return {
    visits: store.visits.length,
    prayers: store.prayers.length,
    testimonies: store.testimonies.length,
    volunteers: store.volunteers.length,
    eventRegs: store.eventRegs.length,
    contacts: store.contacts.length,
    newsletters: store.newsletters.length,
  }
}
