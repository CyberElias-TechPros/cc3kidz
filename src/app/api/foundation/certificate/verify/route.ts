import { store } from '@/lib/store'
import { getUsers } from '@/lib/auth'
import { enforceRate, jsonOk } from '@/lib/api-helpers'
import modules from '@/data/foundationModules.json'

/**
 * Public certificate verification — third parties (employers, ministries,
 * other churches) can confirm a CC3FS certificate number is genuine.
 * Recomputes eligibility + the certificate number exactly as
 * /api/foundation/certificate does, then matches. Returns name, standing and
 * completion date only — no contact details.
 */
export async function GET(req: Request) {
  const rl = enforceRate(req, 'certificate'); if (rl) return rl
  const no = new URL(req.url).searchParams.get('no')?.trim().toUpperCase()
  if (!no || !/^CC3FS-\d{4}-[A-Z0-9]{1,8}$/.test(no)) {
    return jsonOk({ valid: false, reason: 'Format: CC3FS-<year>-<id> e.g. CC3FS-2026-2U4' })
  }
  const classes = modules.classes
  const n = classes.length

  for (const user of getUsers()) {
    const recs = store.foundationProgress.filter(p => p.userId === user.id)
    if (!recs.length) continue
    const done = (slug: string, kind: string) => !!recs.find(p => p.moduleSlug === slug && (p.kind || 'module') === kind && p.completed)
    const examScore = (slug: string) => recs.find(p => p.moduleSlug === slug && (p.kind || 'module') === 'exam' && p.completed)?.score
    const attendance = classes.filter(c => done(c.slug, 'attendance')).length
    const assignments = classes.filter(c => done(c.slug, 'assignment')).length
    const exams = classes.map(c => examScore(c.slug))
    const examsTaken = exams.filter((s): s is number => typeof s === 'number')
    const eligible = attendance === n && assignments === n && examsTaken.length === n && Math.min(...examsTaken) >= 50
    if (!eligible) continue

    let hash = 0
    for (const ch of user.id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
    const completedAt = recs.map(r => r.updatedAt).sort().pop() as string
    const year = new Date(completedAt).getFullYear()
    const candidate = `CC3FS-${year}-${hash.toString(36).toUpperCase()}`
    if (candidate !== no) continue

    const examPct = Math.round(examsTaken.reduce((a, b) => a + b, 0) / n)
    return jsonOk({
      valid: true,
      name: user.name,
      programme: 'LoveWorld Foundation School — Classes 1–7 (per the Foundation School Manual)',
      weighted: Math.round(((attendance / n) * 30) + ((assignments / n) * 30) + (examPct * 0.4)),
      completedAt,
      issuer: 'Christ Embassy Central Church 3 — Port Harcourt Zone 3',
    })
  }

  return jsonOk({ valid: false, reason: 'No matching certificate on record — check the number, or contact the church office.' })
}
