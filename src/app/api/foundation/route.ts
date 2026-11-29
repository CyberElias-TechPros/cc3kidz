import { store } from '@/lib/store'
import { foundationSchema } from '@/lib/validation'
import { jsonError, jsonOk, parseJson, enforceRate, enforceCsrf, logAudit } from '@/lib/api-helpers'
import { requireRole } from '@/lib/rbac'
import { createFoundationReg } from '@/lib/dal'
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
  t.statusUpdatedAt = new Date().toISOString()
  try{require('@/lib/persist').scheduleFlush('foundationRegs')}catch{}
  await logAudit(req, `foundation.${b.action ?? 'status'}:${t.status}`, 'FoundationReg', t.id)
  return jsonOk({ registration:t })
}
