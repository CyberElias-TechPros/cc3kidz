'use client'
import { useEffect, useState, useCallback } from 'react'
import modules from '@/data/foundationModules.json'
import cohortsData from '@/data/foundationCohorts.json'

type Cls = typeof modules.classes[number]
const CLASSES = modules.classes as Cls[]

export default function AdminFoundation() {
  const [progress, setProgress] = useState<any[]>([])
  const [regs, setRegs] = useState<any[]>([])
  const [expanded, setExpanded] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)
  const [users, setUsers] = useState<Record<string, { name: string; email: string }>>({})

  const load = useCallback(() => {
    fetch('/api/foundation-progress?all=1').then(r => r.json()).then(d => { setProgress(d.progress || []); setUsers(d.users || {}) })
    fetch('/api/foundation?scope=admin').then(r => r.json()).then(d => setRegs(d.registrations || d.foundationRegs || d.items || []))
  }, [])
  useEffect(() => { load() }, [load])

  const nameOf = (uid: string) => users[uid]?.name || users[uid]?.email || uid.slice(0, 8)

  // kind-aware aggregation per student
  const byUser: Record<string, any[]> = {}
  progress.forEach(p => { byUser[p.userId] = byUser[p.userId] || []; byUser[p.userId].push(p) })

  const statsFor = (arr: any[]) => {
    const has = (slug: string, kind: string) => arr.some(p => p.moduleSlug === slug && (p.kind || 'module') === kind && p.completed)
    const attendance = CLASSES.filter(c => has(c.slug, 'attendance')).length
    const assignments = CLASSES.filter(c => has(c.slug, 'assignment')).length
    const studied = CLASSES.filter(c => has(c.slug, 'module')).length
    const exams = CLASSES.map(c => arr.find(p => p.moduleSlug === c.slug && (p.kind || 'module') === 'exam' && p.completed)?.score).filter((s): s is number => typeof s === 'number')
    const examAvg = exams.length ? Math.round(exams.reduce((a, b) => a + b, 0) / exams.length) : null
    const weighted = Math.round(((attendance / CLASSES.length) * 30) + ((assignments / CLASSES.length) * 30) + ((examAvg ?? 0) * 0.4))
    const gradReady = attendance === CLASSES.length && assignments === CLASSES.length && exams.length === CLASSES.length && Math.min(...exams, 0) >= 50
    return { attendance, assignments, studied, exams: exams.length, examAvg, weighted, gradReady }
  }

  const totalStudents = Object.keys(byUser).length || regs.length || 0
  const gradReady = Object.values(byUser).filter(arr => statsFor(arr).gradReady).length
  const avgWeighted = totalStudents ? Math.round(Object.values(byUser).reduce((s, arr: any) => s + statsFor(arr).weighted, 0) / totalStudents) : 0
  const pendingRegs = regs.filter(r => (r.status || 'pending') === 'pending').length

  const act = async (id: string, action: string) => {
    setBusyId(id)
    await fetch('/api/foundation', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, action }) }).catch(() => {})
    setBusyId(null)
    load()
  }

  const assignCohort = async (id: string, cohort: string) => {
    setBusyId(id)
    await fetch('/api/foundation', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, cohort }) }).catch(() => {})
    setBusyId(null)
    load()
  }

  const statusBadge = (status?: string) => {
    const s = status || 'pending'
    const map: Record<string, string> = {
      pending: 'border-amber-300 bg-amber-50 text-amber-800',
      active: 'border-emerald-300 bg-emerald-50 text-emerald-800',
      graduated: 'border-gold/40 bg-gold/10 text-[#6f5315]',
    }
    return <span className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${map[s] || map.pending}`}>{s}</span>
  }

  const regBtn = 'rounded-full border px-2.5 py-1 text-[11px] font-semibold disabled:opacity-50 cursor-pointer'

  return (
    <div className="space-y-6">
      <div className="card p-6 bg-navy text-white">
        <h1 className="font-display font-black text-xl">Foundation School Management</h1>
        <p className="text-sm text-white/70">Instructor dashboard — attendance 30% · assignments 30% · examination 40%, per the Foundation School Manual.</p>
        <div className="mt-3 grid sm:grid-cols-4 gap-3 text-sm">
          <div className="rounded-xl bg-white/10 border border-white/15 p-3"><div className="font-bold">{totalStudents}</div><div className="text-white/70 text-xs">Students tracking</div></div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-3"><div className="font-bold">{avgWeighted}%</div><div className="text-white/70 text-xs">Avg overall standing</div></div>
          <div className="rounded-xl bg-white/10 border border-white/15 p-3"><div className="font-bold">{gradReady}</div><div className="text-white/70 text-xs">Graduation ready</div></div>
          <div className="rounded-xl bg-gold text-navy p-3"><div className="font-bold">{pendingRegs} pending</div><div className=" text-xs">of {regs.length} registrations</div></div>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-display font-extrabold">Cohorts</h3>
        <p className="text-xs text-muted mt-1">Approving a registration places the student in the next cohort — assign or move students with the cohort dropdown in the registrations table below.</p>
        <div className="mt-3 grid sm:grid-cols-3 gap-3 text-sm">
          {cohortsData.cohorts.map(co => {
            const students = regs.filter((r: any) => r.cohort === co.id && (r.status || 'pending') !== 'graduated').length
            const grads = regs.filter((r: any) => r.cohort === co.id && r.status === 'graduated').length
            return (
              <div key={co.id} className={`rounded-xl border p-3 ${co.status === 'active' ? 'border-emerald-300 bg-emerald-50' : co.status === 'graduated' ? 'border-gold/40 bg-gold/10' : 'border-black/10 bg-white'}`}>
                <div className="font-semibold">{co.label}</div>
                <div className="text-xs text-muted mt-1">{co.status === 'graduated' ? `${grads} graduates recorded` : `${students} students placed`}</div>
                <div className="text-[11px] text-muted mt-1">{co.note}</div>
                <div className="text-[11px] mt-1.5 font-semibold text-navy">Graduation ceremony: {co.status === 'graduated' ? 'held' : 'to be announced'}</div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-display font-extrabold">Registrations — approve &amp; graduate</h3>
        <p className="text-xs text-muted mt-1">New registrations arrive as <em>pending</em>. Approve to place the student in the next class; graduate when all 7 classes, assignments and exams are complete (exams ≥ 50%).</p>
        <div className="mt-3 overflow-x-auto">
          {regs.length === 0 && <div className="text-sm text-muted">No registrations yet.</div>}
          {regs.length > 0 && (
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-muted border-b border-black/10">
                  <th className="py-2 pr-3">Student</th><th className="py-2 pr-3">Contact</th><th className="py-2 pr-3">Registered</th><th className="py-2 pr-3">Status</th><th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {regs.map((r: any) => (
                  <tr key={r.id} className="border-b border-black/5">
                    <td className="py-2 pr-3 font-semibold">{r.name}</td>
                    <td className="py-2 pr-3 text-xs text-muted">{r.email}{r.phone ? ` · ${r.phone}` : ''}</td>
                    <td className="py-2 pr-3 text-xs text-muted">{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-GB') : '—'}</td>
                    <td className="py-2 pr-3">
                      {statusBadge(r.status)}
                      <select
                        aria-label={`Cohort for ${r.name}`}
                        value={r.cohort || ''}
                        onChange={e => assignCohort(r.id, e.target.value)}
                        className="block mt-1 rounded-lg border border-black/10 px-2 py-1 text-[11px] bg-white"
                      >
                        <option value="">— no cohort —</option>
                        {cohortsData.cohorts.map(co => <option key={co.id} value={co.id}>{co.label}</option>)}
                      </select>
                    </td>
                    <td className="py-2">
                      <span className="flex gap-1.5">
                        {(r.status || 'pending') === 'pending' && (
                          <button disabled={busyId === r.id} onClick={() => act(r.id, 'approve')} className={`${regBtn} border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100`}>Approve → active</button>
                        )}
                        {(r.status || 'pending') === 'active' && (
                          <button disabled={busyId === r.id} onClick={() => act(r.id, 'graduate')} className={`${regBtn} border-gold/40 bg-gold/10 text-[#6f5315] hover:bg-gold/20`}>🎓 Graduate</button>
                        )}
                        {r.status && r.status !== 'pending' && (
                          <button disabled={busyId === r.id} onClick={() => act(r.id, 'reopen')} className={`${regBtn} border-black/20 text-slate-600 hover:bg-black/5`}>Reopen</button>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-display font-extrabold">Student progress — Classes 1–7</h3>
        <p className="text-xs text-muted mt-1">Tap a student to expand their per-class record. Overall standing = attendance 30% + assignments 30% + examination 40%.</p>
        <div className="mt-3 space-y-2 max-h-[480px] overflow-auto">
          {Object.keys(byUser).length === 0 && <div className="text-sm text-muted">No progress yet — students mark attendance/assignments and take exams in the member portal.</div>}
          {Object.entries(byUser).map(([uid, arr]: any) => {
            const st = statsFor(arr)
            const open = expanded === uid
            return (
              <div key={uid} className="rounded-xl border border-black/10">
                <button onClick={() => setExpanded(open ? null : uid)} className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-black/[0.03] rounded-xl">
                  <div>
                    <div className="font-semibold text-sm">{nameOf(uid)}</div>
                    <div className="text-xs text-muted">
                      🪑 {st.attendance}/{CLASSES.length} · 📝 {st.assignments}/{CLASSES.length} · 🎯 {st.exams}/{CLASSES.length} exams (avg {st.examAvg ?? '—'}%)
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {st.gradReady && <span className="rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 text-[11px] font-semibold">Graduation ready</span>}
                    <div className="w-20 h-2 rounded-full bg-black/10 overflow-hidden"><div className="h-full bg-navy" style={{ width: `${st.weighted}%` }} /></div>
                    <span className="text-xs font-bold w-9 text-right">{st.weighted}%</span>
                    <span className="text-muted text-xs">{open ? '▲' : '▼'}</span>
                  </div>
                </button>
                {open && (
                  <div className="px-3 pb-3">
                    <table className="w-full text-xs">
                      <thead><tr className="text-left text-muted border-b border-black/10">
                        <th className="py-1.5 pr-2">Class</th><th className="py-1.5 pr-2">Studied</th><th className="py-1.5 pr-2">Attendance</th><th className="py-1.5 pr-2">Assignment</th><th className="py-1.5">Exam</th>
                      </tr></thead>
                      <tbody>
                        {CLASSES.map(c => {
                          const has = (kind: string) => arr.some((p: any) => p.moduleSlug === c.slug && (p.kind || 'module') === kind && p.completed)
                          const ex = arr.find((p: any) => p.moduleSlug === c.slug && (p.kind || 'module') === 'exam' && p.completed)?.score
                          const cell = (ok: boolean) => ok ? <span className="text-emerald-700 font-bold">✓</span> : <span className="text-muted">—</span>
                          return (
                            <tr key={c.slug} className="border-b border-black/5">
                              <td className="py-1.5 pr-2 font-medium">C{c.no} · {c.title}</td>
                              <td className="py-1.5 pr-2">{cell(has('module'))}</td>
                              <td className="py-1.5 pr-2">{cell(has('attendance'))}</td>
                              <td className="py-1.5 pr-2">{cell(has('assignment'))}</td>
                              <td className="py-1.5">{typeof ex === 'number' ? <span className={ex >= 50 ? 'text-emerald-700 font-bold' : 'text-red-600 font-bold'}>{ex}%</span> : <span className="text-muted">—</span>}</td>
                            </tr>
                          )
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-display font-extrabold">Curriculum — Classes 1–7</h3>
        <p className="text-xs text-muted mt-1">From the Foundation School Manual (March 2021 edition).</p>
        <div className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
          {CLASSES.map(c => (
            <div key={c.slug} className="rounded-xl border border-black/10 p-3">
              <div className="font-semibold">Class {c.no} · {c.title}</div>
              <div className="text-xs text-muted mt-1">{c.week} — {c.objective}</div>
              <div className="text-[11px] text-muted mt-1.5">📖 {c.topics.length} topics · 📝 {c.assignment.length} assignments · 🎯 {c.books.length} books · 🎧 {c.messages.length} messages</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
