import { store } from '@/lib/store'
import { getUsers } from '@/lib/auth'
import { verifySessionCookie } from '@/lib/session'
import { enforceRate } from '@/lib/api-helpers'
import modules from '@/data/foundationModules.json'

/**
 * Server-verified graduation certificate payload.
 * Recomputes eligibility from stored progress — the client cannot forge it.
 * Manual composition: attendance 30% + assignments 30% + examination 40%;
 * every exam must be ≥50% for graduation.
 */
export async function GET(req: Request) {
  const rl = enforceRate(req, 'certificate'); if (rl) return rl
  const cookie = req.headers.get('cookie') || ''
  const raw = cookie.match(/cc3_session=([^;]+)/)?.[1]
  const sid = raw ? verifySessionCookie(decodeURIComponent(raw)) : null
  const user = sid ? getUsers().find(u => u.id === sid) : null
  if (!user) return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 })

  const recs = store.foundationProgress.filter(p => p.userId === user.id)
  const classes = modules.classes
  const n = classes.length
  const done = (slug: string, kind: string) => !!recs.find(p => p.moduleSlug === slug && (p.kind || 'module') === kind && p.completed)
  const examScore = (slug: string) => recs.find(p => p.moduleSlug === slug && (p.kind || 'module') === 'exam' && p.completed)?.score

  const attendance = classes.filter(c => done(c.slug, 'attendance')).length
  const assignments = classes.filter(c => done(c.slug, 'assignment')).length
  const exams = classes.map(c => examScore(c.slug))
  const examsTaken = exams.filter((s): s is number => typeof s === 'number')
  const examPct = examsTaken.length === n ? Math.round(examsTaken.reduce((a, b) => a + b, 0) / n) : null
  const lowestExam = examsTaken.length ? Math.min(...examsTaken) : null
  const attendancePct = Math.round((attendance / n) * 100)
  const assignmentPct = Math.round((assignments / n) * 100)
  const weighted = Math.round((attendancePct * 30 + assignmentPct * 30 + (examPct ?? 0) * 40) / 100)
  const eligible = attendance === n && assignments === n && examsTaken.length === n && (lowestExam as number) >= 50

  if (!eligible) {
    return Response.json({ ok: false, error: 'Not yet eligible', detail: { attendancePct, assignmentPct, examPct, lowestExam, examsTaken: examsTaken.length } }, { status: 403 })
  }

  // stable certificate number: CC3FS-<year>-<hash of userId>
  let hash = 0
  for (const ch of user.id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0
  const year = new Date().getFullYear()
  return Response.json({
    ok: true,
    certificate: {
      number: `CC3FS-${year}-${hash.toString(36).toUpperCase()}`,
      name: user.name,
      weighted,
      examPct,
      attendancePct,
      assignmentPct,
      completedAt: recs.map(r => r.updatedAt).sort().pop(),
      programme: 'LoveWorld Foundation School — Classes 1–7 (per the Foundation School Manual)',
      issuer: 'Christ Embassy Central Church 3 — Port Harcourt Zone 3',
    },
  })
}
