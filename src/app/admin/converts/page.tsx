'use client'
import { useCallback, useEffect, useState } from 'react'

const STAGES = ['new', 'contacted', 'visited', 'placed', 'enrolled', 'grounded'] as const
const LABEL: Record<string, string> = { new: 'New decision', contacted: 'Contacted', visited: 'Visited', placed: 'In a cell', enrolled: 'Foundation School', grounded: 'Grounded ✓' }
const SOURCE_LABEL: Record<string, string> = { 'salvation-page': 'Salvation page', 'member-report': 'Member report', 'kids-parent': 'Parents’ corner' }

export default function AdminConverts() {
  const [converts, setConverts] = useState<any[]>([])
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [filter, setFilter] = useState<string>('all')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  const load = useCallback(() => {
    fetch('/api/admin/converts').then(r => r.json()).then(d => { setConverts(d.converts || []); setCounts(d.counts || {}) }).catch(() => {})
  }, [])
  useEffect(() => { load() }, [load])

  const advance = async (id: string, patch: { status?: string; assignedTo?: string }) => {
    setBusyId(id); setErr(null)
    const r = await fetch('/api/admin/converts', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...patch }) })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) setErr(d.error || 'Could not update')
    setBusyId(null)
    load()
  }

  const shown = converts.filter(c => filter === 'all' || c.status === filter)
  const month = new Date().toISOString().slice(0, 7)
  const thisMonth = converts.filter(c => String(c.createdAt).startsWith(month)).length
  const inProgress = converts.filter(c => c.status !== 'grounded').length
  // pastoral chart: where souls wait, unnoticed — an uncontacted soul past 48 hours is a person, not a leak
  const hoursSince = (iso: string) => (Date.now() - new Date(iso).getTime()) / 3_600_000
  const ageing = (c: any) => c.status === 'new' && hoursSince(c.createdAt) > 48
  const reached = STAGES.map((_, i) => converts.filter(c => STAGES.indexOf(c.status) >= i).length)
  const funnel = STAGES.slice(0, -1).map((s, i) => ({ from: s, to: STAGES[i + 1], reached: reached[i], advanced: reached[i + 1], rate: reached[i] ? Math.round((reached[i + 1] / reached[i]) * 100) : null }))

  return (
    <div>
      <h1 className="font-display font-black text-2xl">Souls &amp; Follow-up</h1>
      <p className="text-sm text-muted mt-1">The conservation circuit — every decision carried, in order, until grounded. <span className="text-xs">New decision → Contacted → Visited → In a cell → Foundation School → Grounded</span></p>

      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="rounded-xl border border-black/10 bg-white p-3"><div className="text-xs font-bold text-muted uppercase tracking-wide">Decisions this month</div><div className="text-2xl font-black">{thisMonth}</div></div>
        <div className="rounded-xl border border-black/10 bg-white p-3"><div className="text-xs font-bold text-muted uppercase tracking-wide">In progress</div><div className="text-2xl font-black">{inProgress}</div></div>
        <div className="rounded-xl border border-black/10 bg-white p-3"><div className="text-xs font-bold text-muted uppercase tracking-wide">Grounded</div><div className="text-2xl font-black">{counts.grounded || 0}</div></div>
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        <button onClick={() => setFilter('all')} className={`rounded-full px-3 py-1 text-xs font-bold border ${filter === 'all' ? 'bg-navy text-white border-navy' : 'bg-white border-black/10'}`}>All ({converts.length})</button>
        {STAGES.map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`rounded-full px-3 py-1 text-xs font-bold border ${filter === s ? 'bg-navy text-white border-navy' : 'bg-white border-black/10'}`}>{LABEL[s]} ({counts[s] || 0})</button>
        ))}
      </div>

      {err && <div role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm p-2">{err}</div>}

      <div className="mt-4 rounded-xl border border-black/10 bg-white p-3">
        <div className="text-xs font-bold uppercase tracking-wide text-muted">The road — where souls stand</div>
        <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${funnel.length}, minmax(0, 1fr))` }}>
          {funnel.map(f => (
            <div key={f.from} className="rounded-lg bg-black/[0.03] p-2 text-center">
              <div className="text-[10px] font-bold text-muted uppercase">{LABEL[f.from]}</div>
              <div className="text-lg font-black">{f.reached}</div>
              <div className="text-[10px] text-muted">{f.rate === null ? '—' : `${f.rate}% onward`}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {shown.length === 0 && <div className="rounded-xl border border-dashed border-black/15 p-6 text-center text-sm text-muted">No souls in this stage yet. Every decision recorded on the site lands here.</div>}
        {shown.map(c => (
          <div key={c.id} className="rounded-xl border border-black/10 bg-white p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold">{c.name}</span>
              <span className="rounded-full bg-black/5 px-2 py-0.5 text-[11px] font-bold">{LABEL[c.status] || c.status}</span>
              <span className="rounded-full bg-black/5 px-2 py-0.5 text-[11px] font-bold">{SOURCE_LABEL[c.source] || c.source}</span>
              <span className="rounded-full bg-black/5 px-2 py-0.5 text-[11px] font-bold">{c.ageGroup}</span>
              {ageing(c) && <span className="rounded-full bg-red-100 text-red-800 px-2 py-0.5 text-[11px] font-black">⚠ NOT YET CONTACTED — {Math.floor(hoursSince(c.createdAt) / 24)}d</span>}
              <span className="text-xs text-muted ml-auto">{String(c.createdAt).slice(0, 10)}</span>
            </div>
            <div className="text-xs text-muted mt-1">
              {c.phone && <span>☎ {c.phone} </span>}
              {c.email && <span> · ✉ {c.email}</span>}
              {c.assignedTo && <span> · Shepherd: {c.assignedTo}</span>}
            </div>
            {c.note && <div className="text-xs text-muted mt-1">{c.note}</div>}
            <div className="flex flex-wrap items-center gap-2 mt-2">
              {c.status !== 'grounded' && STAGES.slice(0, STAGES.indexOf(c.status as typeof STAGES[number]) + 2).slice(-2).map(s => (
                s !== c.status && (
                  <button key={s} disabled={busyId === c.id} onClick={() => advance(c.id, { status: s })} className="rounded-full bg-navy text-white px-3 py-1 text-xs font-bold disabled:opacity-50">
                    {s === 'enrolled' ? 'Mark FS-enrolled →' : `Mark ${LABEL[s]} →`}
                  </button>
                )
              ))}
              {c.status === 'enrolled' && (
                <a href="/admin/foundation" className="rounded-full border border-navy px-3 py-1 text-xs font-bold">Register on Foundation board →</a>
              )}
              <form onSubmit={ev => { ev.preventDefault(); const v = (new FormData(ev.currentTarget) as any).get('to')?.trim(); if (v) advance(c.id, { assignedTo: v }) }} className="flex gap-1">
                <input name="to" placeholder="Assign shepherd…" className="rounded-full border border-black/15 px-2 py-1 text-xs w-40" />
                <button className="rounded-full border border-black/15 px-2 py-1 text-xs font-bold">Assign</button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
