'use client'
import { useEffect, useState } from 'react'
import modules from '@/data/foundationModules.json'
import Link from 'next/link'

type Rec = { moduleSlug: string; completed: boolean; score?: number; kind?: string; updatedAt?: string }
type Cls = typeof modules.classes[number]

const CLASSES = modules.classes
const W = modules.examWeighting // { attendance: 30, assignments: 30, examination: 40 }

export default function FoundationPortal() {
  const [user, setUser] = useState<any>(null)
  const [progress, setProgress] = useState<Rec[]>([])
  const [saving, setSaving] = useState<string | null>(null)

  useEffect(() => { fetch('/api/auth/me').then(r => r.json()).then(d => setUser(d.user)) }, [])
  useEffect(() => { if (user) fetch('/api/foundation-progress').then(r => r.json()).then(d => setProgress(d.progress || [])) }, [user])

  const kindRec = (slug: string, kind: string) => progress.find(p => p.moduleSlug === slug && (p.kind || 'module') === kind)
  const isDone = (slug: string, kind = 'module') => kindRec(slug, kind)?.completed
  const examScore = (slug: string) => kindRec(slug, 'exam')?.score

  const nClasses = CLASSES.length
  const attendancePct = Math.round((CLASSES.filter(c => isDone(c.slug, 'attendance')).length / nClasses) * 100)
  const assignmentPct = Math.round((CLASSES.filter(c => isDone(c.slug, 'assignment')).length / nClasses) * 100)
  const modulePct = Math.round((CLASSES.filter(c => isDone(c.slug, 'module')).length / nClasses) * 100)

  // Manual exam composition: attendance 30% + assignments 30% + examination 40%
  const examsTaken = CLASSES.map(c => examScore(c.slug)).filter((s): s is number => typeof s === 'number')
  const examPct = examsTaken.length === nClasses ? Math.round(examsTaken.reduce((a, b) => a + b, 0) / nClasses) : null
  const weighted = Math.round((attendancePct * W.attendance + assignmentPct * W.assignments + (examPct ?? 0) * W.examination) / 100)

  // Manual pass rule: exam below 50% → retake; ≥50% overall + everything complete → graduation
  const lowestExam = examsTaken.length ? Math.min(...examsTaken) : null
  const allComplete = modulePct === 100 && attendancePct === 100 && assignmentPct === 100
  const examPass = examsTaken.length === nClasses && (lowestExam as number) >= 50
  const graduationReady = allComplete && examPass

  const toggle = async (slug: string, kind: string, completed: boolean) => {
    setSaving(slug + ':' + kind)
    const res = await fetch('/api/foundation-progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ moduleSlug: slug, completed, kind }) })
    const j = await res.json()
    setSaving(null)
    if (j.ok) {
      setProgress(prev => {
        const idx = prev.findIndex(p => p.moduleSlug === slug && (p.kind || 'module') === kind)
        if (idx >= 0) { const c = [...prev]; c[idx] = j.progress; return c }
        return [...prev, j.progress]
      })
    }
  }

  const MarkRow = ({ slug, kind, label, note }: { slug: string; kind: string; label: string; note?: string }) => {
    const done = isDone(slug, kind)
    const busy = saving === slug + ':' + kind
    return (
      <label className="flex items-start gap-2 text-sm py-1.5 cursor-pointer">
        <input
          type="checkbox"
          checked={done}
          disabled={busy}
          onChange={e => toggle(slug, kind, e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#10172B]"
        />
        <span>
          <span className={done ? 'line-through text-emerald-700' : ''}>{label}</span>
          {note && <span className="block text-xs text-muted leading-5">{note}</span>}
        </span>
      </label>
    )
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h1 className="font-display font-extrabold text-2xl">Foundation School — My Classes</h1>
        <p className="text-sm text-muted mt-1 leading-6">
          Classes 1–7 from the Foundation School Manual. Study each class, mark your attendance and assignment, then take the class examination.
        </p>
        <div className="mt-4 rounded-xl bg-sand p-4 text-xs leading-5">
          <strong>Assessment composition</strong> (per the Manual): Class Attendance &amp; Participation <strong>{W.attendance}%</strong> · Assignments <strong>{W.assignments}%</strong> · Examination <strong>{W.examination}%</strong>. Examination score below 50% requires retaking classes before graduation; 50–99% requires a makeup class.
        </div>

        <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-center">
          <div className="rounded-xl border border-black/10 p-3"><div className="font-display font-black text-2xl text-navy">{attendancePct}%</div><div className="text-xs text-muted mt-0.5">Attendance · {W.attendance}%</div></div>
          <div className="rounded-xl border border-black/10 p-3"><div className="font-display font-black text-2xl text-navy">{assignmentPct}%</div><div className="text-xs text-muted mt-0.5">Assignments · {W.assignments}%</div></div>
          <div className="rounded-xl border border-black/10 p-3"><div className="font-display font-black text-2xl text-navy">{examPct === null ? '—' : examPct + '%'}</div><div className="text-xs text-muted mt-0.5">Exams avg · {W.examination}%{examsTaken.length < nClasses && <span className="block">({examsTaken.length}/{nClasses} taken)</span>}</div></div>
          <div className="rounded-xl bg-navy text-white p-3"><div className="font-display font-black text-2xl text-gold">{weighted}%</div><div className="text-xs text-slate-300 mt-0.5">Overall standing</div></div>
        </div>
        <div className="mt-3 h-2.5 rounded-full bg-black/10 overflow-hidden"><div className="h-full bg-navy" style={{ width: weighted + '%' }} /></div>

        {graduationReady ? (
          <div className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm">
            <strong className="text-emerald-800">🎓 You are eligible for graduation!</strong> All classes attended, assignments submitted, and examinations passed.
            <Link href="/member/foundation/certificate" className="btn btn--navy mt-3 inline-flex">View my certificate</Link>
          </div>
        ) : examPct !== null && (lowestExam as number) < 50 ? (
          <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Makeup required.</strong> One or more examinations scored below 50% — per the Manual, you&apos;ll retake the affected classes and sit a makeup exam before graduation. Lowest exam: <strong>{lowestExam}%</strong>.
          </div>
        ) : allComplete && examPct === null ? (
          <div className="mt-4 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm">
            All classes, attendance and assignments complete — <strong>take your class examinations</strong> to qualify for graduation.
          </div>
        ) : null}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {CLASSES.map(c => {
          const ex = examScore(c.slug)
          return (
            <div key={c.slug} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="eyebrow">Class {c.no} · {c.week}</div>
                  <h2 className="font-display font-extrabold text-lg mt-1 leading-snug">{c.title}</h2>
                </div>
                <div className={`shrink-0 h-10 w-10 grid place-items-center rounded-full text-sm font-black ${isDone(c.slug) ? 'bg-emerald-500 text-white' : 'bg-black/5 text-navy'}`}>{isDone(c.slug) ? '✓' : c.no}</div>
              </div>
              <p className="text-xs text-muted mt-2 leading-5 line-clamp-2">{c.objective}</p>
              <div className="mt-3 text-xs text-muted flex flex-wrap gap-x-4 gap-y-1">
                <span>📖 Class {isDone(c.slug) ? '✓' : '—'}</span>
                <span>🪑 Attendance {isDone(c.slug, 'attendance') ? '✓' : '—'}</span>
                <span>📝 Assignment {isDone(c.slug, 'assignment') ? '✓' : '—'}</span>
                <span>🎯 Exam {ex === undefined ? '—' : <strong className={ex >= 50 ? 'text-emerald-700' : 'text-red-600'}>{ex}%</strong>}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <Link href={`/member/foundation/${c.slug}`} className="btn btn--navy text-sm !py-2">Open class</Link>
                <Link href={`/member/foundation/${c.slug}/exam`} className="btn btn--ghost text-sm !py-2">{typeof ex === 'number' ? 'Retake exam' : 'Take exam'}</Link>
              </div>
            </div>
          )
        })}
      </div>

      <div className="card p-6">
        <h3 className="font-display font-extrabold text-lg">Graduation eligibility</h3>
        <p className="text-sm text-muted mt-1 leading-6">Complete all 7 classes (attendance + assignments) and pass every examination (50% minimum per the Manual) → certificate &amp; graduation celebration. Examinations are held at least one week before graduation day; graduates must have nothing outstanding.</p>
        <div className="mt-3 grid sm:grid-cols-3 gap-2 text-xs">
          <div className={`rounded-lg p-2 border ${modulePct === 100 ? 'border-emerald-300 bg-emerald-50' : 'border-black/10'}`}>Classes studied: {modulePct}%</div>
          <div className={`rounded-lg p-2 border ${attendancePct === 100 ? 'border-emerald-300 bg-emerald-50' : 'border-black/10'}`}>Attendance: {attendancePct}%</div>
          <div className={`rounded-lg p-2 border ${assignmentPct === 100 ? 'border-emerald-300 bg-emerald-50' : 'border-black/10'}`}>Assignments: {assignmentPct}%</div>
        </div>
      </div>
    </div>
  )
}
