import events from '@/data/events.json'
import services from '@/data/services.json'
import lw from '@/data/loveworldCalendar.json'
import Link from 'next/link'

export const metadata = {
  title: 'Church Calendar — Services & Global Programmes',
  alternates: { canonical: '/calendar' },
}

const kindChip: Record<string, string> = {
  'Communion': 'bg-gold/15 text-[#6f5315] border-gold/30',
  'Conference': 'bg-navy/10 text-navy border-navy/20',
  'Prayer': 'bg-emerald-50 text-emerald-900 border-emerald-200',
  'Thanksgiving': 'bg-rose-50 text-rose-900 border-rose-200',
  'Praise': 'bg-violet-50 text-violet-900 border-violet-200',
  'Watch Night': 'bg-navy text-white border-navy',
  'Global Service': 'bg-sky-50 text-sky-900 border-sky-200',
  'Teaching': 'bg-indigo-50 text-indigo-900 border-indigo-200',
  'Training': 'bg-amber-50 text-amber-900 border-amber-200',
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

function fmtDate(d: string) {
  const dt = new Date(d + 'T12:00:00Z')
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}
function fmtRange(s: string, e?: string) {
  if (!e || e === s) return fmtDate(s)
  const a = new Date(s + 'T12:00:00Z'), b = new Date(e + 'T12:00:00Z')
  const sameMonth = a.getUTCMonth() === b.getUTCMonth() && a.getUTCFullYear() === b.getUTCFullYear()
  const left = a.toLocaleDateString('en-GB', { day: 'numeric', ...(sameMonth ? {} : { month: 'short' }), timeZone: 'UTC' })
  const right = b.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  return `${left} – ${right}`
}

// December 2026 grid, computed from real data (never invented)
const DEC_DAYS = 31
const firstWeekday = new Date('2026-12-01T12:00:00Z').getUTCDay() // 0=Sun
const globalDec = (lw.confirmed as any[]).filter(e => e.start.startsWith('2026-12')).map(e => Number(e.start.slice(8)))
const localEventsDec = (events as any[]).filter(e => e.date?.startsWith('2026-12')).map(e => ({ day: Number(e.date.slice(8)), title: e.title }))
const serviceByDay: Record<number, string[]> = {}
for (let d = 1; d <= DEC_DAYS; d++) {
  const wd = new Date(`2026-12-${String(d).padStart(2, '0')}T12:00:00Z`).getUTCDay()
  const name = WEEKDAYS[wd]
  const list: string[] = []
  for (const s of services as any[]) {
    if (s.day === name || (s.day === 'First Sunday' && d === 6)) list.push(`${s.name} · ${s.time}`)
  }
  serviceByDay[d] = [...new Set(list)]
}

export default function CalendarPage() {
  const months: Record<string, any[]> = {}
  for (const e of lw.confirmed as any[]) {
    const m = e.start.slice(0, 7)
    ;(months[m] ||= []).push(e)
  }
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-cc py-12">
          <div className="eyebrow !text-gold">Unified Schedule</div>
          <h1 className="font-display font-black text-[2.4rem] leading-none mt-2">Church Calendar</h1>
          <p className="text-slate-200 mt-3 max-w-2xl leading-7">Local weekly services and events, alongside the global LoveWorld programme line-up through 2027 — with links to official channels for times and new announcements.</p>
        </div>
      </section>

      {/* Global LoveWorld programmes */}
      <section className="section">
        <div className="container-cc">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <div className="eyebrow">Christ Embassy / LoveWorld Inc.</div>
              <h2 className="font-display font-extrabold text-2xl mt-1">Global Programmes — December 2026 through 2027</h2>
            </div>
            <a href="/api/export/ics" className="btn btn--ghost">Download local ICS</a>
          </div>
          <p className="text-sm text-muted mt-2 max-w-3xl leading-6">{lw.note}</p>

          {Object.entries(months).map(([month, list]) => (
            <div key={month} className="mt-8">
              <h3 className="font-display font-extrabold text-lg">
                {new Date(month + '-01T12:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}
              </h3>
              <div className="mt-3 grid md:grid-cols-2 gap-3">
                {list.map((e, i) => (
                  <div key={e.title + i} className="card p-5 flex gap-4 items-start">
                    <div className="shrink-0 w-20 text-center rounded-xl bg-navy text-white py-2">
                      <div className="text-[10px] uppercase tracking-widest text-gold font-bold">{new Date(e.start + 'T12:00:00Z').toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' })}</div>
                      <div className="font-display font-black text-xl leading-none">{new Date(e.start + 'T12:00:00Z').getUTCDate()}</div>
                      <div className="text-[10px] text-slate-300">{new Date(e.start + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })}</div>
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${kindChip[e.kind] || 'bg-white text-navy border-black/10'}`}>{e.kind}</span>
                        {e.with && <span className="text-[11px] text-muted">with {e.with}</span>}
                      </div>
                      <h4 className="font-bold mt-1.5 leading-snug">{e.title}</h4>
                      <p className="text-xs text-muted mt-0.5">{fmtRange(e.start, e.end)}</p>
                      {e.note && <p className="text-xs text-muted mt-1 leading-5">{e.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mt-10 card p-6">
            <h3 className="font-display font-extrabold text-xl">Recurring & flagship programmes through 2027</h3>
            <p className="text-sm text-muted mt-1 leading-6">Exact dates for the remainder of 2027 are released closer to each window on the official platforms.</p>
            <div className="mt-4 grid md:grid-cols-2 gap-3">
              {(lw.recurring as any[]).map(r => (
                <div key={r.title} className="rounded-xl border border-black/10 bg-white p-4">
                  <h4 className="font-bold leading-snug">{r.title}</h4>
                  <p className="text-xs font-semibold text-[#6f5315] mt-1">{r.pattern}</p>
                  {r.with && <p className="text-xs text-muted">with {r.with}</p>}
                  {r.note && <p className="text-xs text-muted mt-1 leading-5">{r.note}</p>}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm leading-6">
            <strong>Confirm times and new editions on official channels:</strong>{' '}
            {(lw.sources as any[]).map((s, i) => (
              <span key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-navy underline">{s.name}</a>{i < lw.sources.length - 1 ? ' · ' : ''}
              </span>
            ))}
            <span className="text-muted"> — plus your local Christ Embassy zone and KingsChat updates.</span>
          </div>
        </div>
      </section>

      {/* Local: real December grid + services + events */}
      <section className="section pt-0">
        <div className="container-cc">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full px-4 py-2 text-sm font-semibold border bg-navy text-white border-navy">December 2026</span>
            <span className="rounded-full px-3 py-2 text-xs font-bold text-muted border border-black/10 bg-white">Gold = global programme · Navy = weekly service · Dot = local event</span>
          </div>

          <div className="mt-6 card p-6">
            <div className="grid grid-cols-7 gap-1 text-xs text-center">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="font-bold text-muted py-2">{d}</div>)}
              {Array.from({ length: firstWeekday }).map((_, i) => <div key={'b'+i} className="h-24 rounded-xl bg-black/[0.02] border border-black/5" />)}
              {Array.from({ length: DEC_DAYS }).map((_, i) => {
                const day = i + 1
                const isGlobal = globalDec.includes(day)
                const svc = serviceByDay[day] || []
                const evs = localEventsDec.filter(e => e.day === day)
                return (
                  <div key={day} className={`h-24 rounded-xl border p-1.5 text-left text-[10px] leading-tight ${isGlobal ? 'bg-gold/15 border-gold/40' : svc.length ? 'bg-navy text-white border-navy' : 'bg-white border-black/5'}`}>
                    <div className={`font-bold ${svc.length && !isGlobal ? 'text-white' : ''}`}>{day}</div>
                    {isGlobal && <div className="mt-0.5 font-semibold text-[#6f5315]">Global</div>}
                    {svc.slice(0, 2).map(s => <div key={s} className={isGlobal ? 'text-navy/70' : 'text-slate-200'}>{s.replace(' Service', '')}</div>)}
                    {evs.map(e => <div key={e.title} className={`mt-0.5 font-semibold ${svc.length && !isGlobal ? 'text-[#e3c27a]' : 'text-[#6f5315]'}`}>• {e.title.length > 18 ? e.title.slice(0, 18) + '…' : e.title}</div>)}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-8 grid lg:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="font-display font-extrabold text-xl">Weekly services</h3>
              <div className="mt-3 divide-y">
                {(services as any[]).map(s => (
                  <div key={s.name} className="flex justify-between py-2.5 text-sm"><span className="font-semibold">{s.name}</span><span className="text-muted">{s.day} · {s.time}</span></div>
                ))}
              </div>
              <Link href="/services" className="btn btn--navy mt-4 inline-flex">Service details</Link>
            </div>
            <div className="card p-6">
              <h3 className="font-display font-extrabold text-xl">Upcoming local events</h3>
              <div className="mt-3 divide-y">
                {(events as any[]).slice(0, 6).map(e => (
                  <div key={e.id} className="flex justify-between gap-3 py-2.5 text-sm">
                    <Link href={`/events/${e.slug}`} className="font-semibold hover:underline">{e.title}</Link>
                    <span className="text-muted whitespace-nowrap">{fmtDate(e.date)}</span>
                  </div>
                ))}
              </div>
              <Link href="/events" className="btn btn--navy mt-4 inline-flex">All events</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
