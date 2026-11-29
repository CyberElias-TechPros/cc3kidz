import { store } from '@/lib/store'
import { convertSchema } from '@/lib/validation'
import { jsonError, jsonOk, parseJson, enforceRate, enforceCsrf, logAudit } from '@/lib/api-helpers'
import { requireRole } from '@/lib/rbac'
import { createConvert, notifyUsers } from '@/lib/dal'

// Decision capture — the moment a soul says yes, the system carries them.
// Public (rate-limited, origin-checked); every record lands on the follow-up board.
export async function POST(req: Request) {
  const csrf = enforceCsrf(req); if (csrf) return csrf
  const rl = enforceRate(req, 'convert'); if (rl) return rl
  const b = await req.json().catch(() => null)
  const { error, data } = parseJson(b, convertSchema)
  if (error) return jsonError(error, 400)

  // safeguarding: a child decision must carry a guardian — follow-up goes through the guardian, never the child directly
  if (data.ageGroup === 'child' && (!data.guardianName || !data.guardianContact)) {
    return jsonError('A guardian name and contact are required for a child.', 400)
  }

  // reporter: signed-in member reporting a soul they won (best-effort identity)
  let reporterId: string | undefined
  try {
    const { error: e, user } = requireRole(req as any, ['member', 'leader', 'admin', 'superadmin'])
    if (!e && user) reporterId = (user as any).id
  } catch {}

  const note = data.ageGroup === 'child' && data.guardianName
    ? [data.note, `Guardian: ${data.guardianName} · ${data.guardianContact}`.trim()].filter(Boolean).join(' — ')
    : data.note || undefined

  const r: any = await createConvert({
    name: data.name,
    phone: data.phone,
    email: data.email || undefined,
    ageGroup: data.ageGroup,
    source: data.source,
    note,
    reporterId,
    decisionDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
  })
  await logAudit(req, 'convert.create', 'Convert', r.id, { ageGroup: r.ageGroup, source: r.source })
  try {
    const { getUsers } = await import('@/lib/auth')
    const ids = getUsers().filter((x: any) => ['admin', 'superadmin', 'leader'].includes(x.role)).map((u: any) => u.id)
    await notifyUsers(ids, {
      title: `New soul — ${r.name} (${r.ageGroup})`,
      body: `${r.source === 'member-report' ? 'A member won a soul' : 'A salvation decision'} via the website. Follow up on the souls board.`,
      href: '/admin/converts',
    })
  } catch {}
  return jsonOk({ id: r.id })
}
