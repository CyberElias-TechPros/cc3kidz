import { store } from '@/lib/store'
import { foundationSchema } from '@/lib/validation'
import { jsonError, jsonOk, parseJson, enforceRate, enforceCsrf, logAudit } from '@/lib/api-helpers'
import { requireRole } from '@/lib/rbac'
import { createFoundationReg, updateMirror } from '@/lib/dal'
export async function POST(req: Request){
  const csrf=enforceCsrf(req); if(csrf) return csrf
  const rl=enforceRate(req,'foundation'); if(rl) return rl
  const b=await req.json().catch(()=>null)
  const {error,data}=parseJson(b, foundationSchema)
  if(error) return jsonError(error,400)
  const r:any= await createFoundationReg({name:data.name,phone:data.phone,pref:data.pref||'Weekday Evening',availability:data.availability||'',createdAt:new Date().toISOString(), status:'pending'})
  await logAudit(req,'foundation.create','FoundationReg',r.id)
  return jsonOk({ id: r.id })
}
export async function GET(req: Request){
  const url = new URL(req.url)
  const scope = url.searchParams.get('scope') // admin
  if (scope==='admin'){
    const { error: e } = requireRole(req as any, ['admin','superadmin'])
    if (e) return e
  } else {
    // public only count
    return Response.json({ count: store.foundationRegs.length })
  }
  return Response.json({registrations:store.foundationRegs.slice().sort((a,b)=>b.createdAt.localeCompare(a.createdAt)), count: store.foundationRegs.length})
}
export async function PATCH(req: Request){
  const { error: e } = requireRole(req as any, ['admin','superadmin'])
  if(e) return e
  const b= await req.json().catch(()=>null)
  const t= (store.foundationRegs as any[]).find(x=>x.id===b.id)
  if(!t) return jsonError('Not found',404)
  // semantic actions (approve → active, graduate → graduated, reopen → pending)
  // or a direct status value; both log to the audit trail
  const statusByAction: Record<string, string> = { approve: 'active', graduate: 'graduated', reopen: 'pending' }
  const nextStatus = statusByAction[b.action] ?? b.status
  if (nextStatus && ['pending','active','graduated'].includes(nextStatus)) t.status = nextStatus
  if (typeof b.cohort === 'string' && b.cohort.length <= 80) t.cohort = b.cohort
  // approving a registration places the student in the next cohort when none is set
  if (b.action === 'approve' && !t.cohort) {
    try {
      const cohorts = require('@/data/foundationCohorts.json').cohorts
      t.cohort = cohorts.find((c: any) => c.status === 'upcoming')?.id || cohorts[0]?.id
    } catch {}
  }
  t.statusUpdatedAt = new Date().toISOString()
  try{require('@/lib/persist').scheduleFlush('foundationRegs')}catch{}
  updateMirror('foundationReg', t.id, { status: t.status || 'pending', cohort: t.cohort || null })

  // follow-up: notify the student in-app when the registration belongs to a member
  // account (matched by phone), plus best-effort email when an address exists.
  try {
    const { getUsers } = await import('@/lib/auth')
    const matched = b.action === 'approve' || b.action === 'graduate'
      ? getUsers().find((u: any) => u.phone && u.phone.replace(/\D/g, '').slice(-9) === String(t.phone || '').replace(/\D/g, '').slice(-9))
      : null
    if (matched) {
      const copy: Record<string, { title: string; body: string }> = {
        approve: { title: 'Foundation School — you are in!', body: 'Your registration has been approved and your placement in the next class confirmed. Sign in and open Foundation School to begin Classes 1-7.' },
        graduate: { title: 'Foundation School — congratulations, graduate!', body: 'All classes, assignments and examinations are complete. Your certificate is ready in the member portal.' },
      }
      const msg = copy[b.action]
      if (msg) {
        const uid = require('@/lib/store').uid
        store.notifications.push({ id: uid(), userId: matched.id, title: msg.title, body: msg.body, href: '/member/foundation', read: false, createdAt: new Date().toISOString() })
        try{require('@/lib/persist').scheduleFlush('notifications')}catch{}
        if (matched.email) {
          const { sendEmail } = await import('@/lib/email')
          sendEmail({ to: matched.email, subject: msg.title, text: msg.body }).catch(() => {})
        }
      }
    }
  } catch {}

  await logAudit(req, `foundation.${b.action ?? 'status'}:${t.status}`, 'FoundationReg', t.id)
  return jsonOk({ registration:t })
}
