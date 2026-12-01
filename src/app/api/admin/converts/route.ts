import { store } from '@/lib/store'
import { convertPatchSchema } from '@/lib/validation'
import { jsonError, jsonOk, parseJson, enforceCsrf, logAudit } from '@/lib/api-helpers'
import { requireRole } from '@/lib/rbac'
import { updateMirror } from '@/lib/dal'

import { CONVERT_STAGES, isForwardMove } from '@/lib/converts'

const ORDER = CONVERT_STAGES

export async function GET(req: Request) {
  const { error: e } = requireRole(req as any, ['leader', 'admin', 'superadmin'])
  if (e) return e
  const converts = store.converts.slice().sort((a: any, b: any) => String(b.createdAt).localeCompare(String(a.createdAt)))
  const counts = ORDER.reduce<Record<string, number>>((acc, s) => { acc[s] = converts.filter((c: any) => c.status === s).length; return acc }, {})
  return jsonOk({ converts, counts })
}

export async function PATCH(req: Request) {
  const { error: e } = requireRole(req as any, ['admin', 'superadmin'])
  if (e) return e
  const csrf = enforceCsrf(req); if (csrf) return csrf
  const b = await req.json().catch(() => null)
  const { error, data } = parseJson(b, convertPatchSchema)
  if (error) return jsonError(error, 400)

  const t: any = store.converts.find((x: any) => x.id === data.id)
  if (!t) return jsonError('Not found', 404)

  // pipeline moves forward only — a soul is never demoted
  if (data.status) {
    if (!isForwardMove(t.status, data.status)) return jsonError('The pipeline only moves forward — a soul cannot be demoted.', 400)
    const now = new Date().toISOString()
    // pastoral instrumentation: when the soul first leaves 'new', remember it —
    // 'contacted within 48 hours' is measured, not assumed
    if (t.status === 'new' && data.status !== 'new' && !t.firstContactAt) t.firstContactAt = now
    t.status = data.status
    t.statusUpdatedAt = now
    t.history = [...(t.history || []), { status: data.status, at: now }]
  }
  if (typeof data.assignedTo === 'string') {
    t.assignedTo = data.assignedTo
    try {
      const { getUsers } = await import('@/lib/auth')
      const leader = getUsers().find((u: any) => u.id === data.assignedTo || (u.email && u.email === data.assignedTo))
      if (leader) {
        const { notifyUsers } = await import('@/lib/dal')
        await notifyUsers([leader.id], { title: 'A soul is assigned to you', body: `${t.name} (${t.ageGroup}) — walk with them: contact, visit, cell, Foundation School.`, href: '/admin/converts' })
      }
    } catch {}
  }
  try { require('@/lib/persist').scheduleFlush('converts') } catch {}
  updateMirror('convert', t.id, { status: t.status, assignedTo: t.assignedTo || null, firstContactAt: t.firstContactAt ? new Date(t.firstContactAt) : null, history: (t.history || []) as any })
  await logAudit(req, `convert.${data.status ?? 'assign'}`, 'Convert', t.id, { status: t.status, assignedTo: t.assignedTo })
  return jsonOk({ convert: t })
}
