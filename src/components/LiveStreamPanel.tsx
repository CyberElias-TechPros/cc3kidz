'use client'
import { useEffect, useState } from 'react'

/**
 * LiveStreamPanel — computes whether a service is underway right now,
 * in Africa/Lagos time (WAT, UTC+1 — no DST).
 *
 * Published schedule (single source: site.serviceTimes / events.json):
 *   Sundays 8:00 AM main service · Wednesdays 6:00 PM · Mondays 6:00–7:00 PM prayer
 * Sunday end time is not published; the "on air" window is treated as 8:00–11:00.
 */
const WINDOWS: { day: number; startH: number; startM: number; endH: number; endM: number; label: string }[] = [
  { day: 0, startH: 8, startM: 0, endH: 11, endM: 0, label: 'Sunday Service' },
  { day: 3, startH: 18, startM: 0, endH: 19, endM: 0, label: 'Wednesday Service' },
  { day: 1, startH: 18, startM: 0, endH: 19, endM: 0, label: 'Prayer & Prophecy' },
]

function nowInWAT(): Date {
  // WAT = UTC+1, constant
  const now = new Date()
  return new Date(now.getTime() + 60 * 60 * 1000 + now.getTimezoneOffset() * 60 * 1000)
}

export default function LiveStreamPanel({ nextIso }: { nextIso: string }) {
  const [state, setState] = useState<{ live: boolean; label: string }>({ live: false, label: '' })

  useEffect(() => {
    const check = () => {
      const t = nowInWAT()
      const day = t.getDay()
      const mins = t.getHours() * 60 + t.getMinutes()
      const w = WINDOWS.find((x) => x.day === day && mins >= x.startH * 60 + x.startM && mins < x.endH * 60 + x.endM)
      setState({ live: !!w, label: w ? w.label : '' })
    }
    check()
    const id = setInterval(check, 60_000)
    return () => clearInterval(id)
  }, [])

  if (state.live) {
    return (
      <div className="aspect-video relative bg-[#0b1226] grid place-items-center text-white">
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-red-600 text-white text-xs font-black px-3 py-1.5 rounded-full uppercase tracking-widest">
          <span className="h-2 w-2 rounded-full bg-white animate-pulse" /> Live now
        </div>
        <div className="text-center p-8">
          <div className="font-display font-extrabold text-xl">{state.label} is underway</div>
          <p className="text-sm text-white/70 mt-2">Join the service live on LoveWorld TV, KingsChat Live or in church — 30B Rumuokwuta/NTA Road.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <a href="https://ceflix.org" target="_blank" rel="noreferrer" className="btn btn--gold">Watch on CeFlix →</a>
            <a href="https://loveworldtelevisionministry.org" target="_blank" rel="noreferrer" className="btn btn--ghost !bg-white/10 !border-white/15 !text-white">LoveWorld TV</a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="aspect-video relative bg-[#0b1226] grid place-items-center text-white">
      <div className="text-center p-8">
        <div className="font-display font-extrabold text-xl">Live stream appears here when a service is on air</div>
        <p className="text-sm text-white/70 mt-2">Sundays 8AM · Wednesdays 6PM · Mondays 6PM (Prayer &amp; Prophecy, WAT). Meanwhile, catch 24/7 LoveWorld networks.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <a href="https://ceflix.org" target="_blank" rel="noreferrer" className="btn btn--gold">Watch on CeFlix →</a>
          <a href="https://pastorchrisonline.org" target="_blank" rel="noreferrer" className="btn btn--ghost !bg-white/10 !border-white/15 !text-white">PastorChrisOnline</a>
        </div>
      </div>
    </div>
  )
}
