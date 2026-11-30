'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

// Consensus item 1 (Eyal/Lenny/Biddle — docs/PRODUCT_ROUNDTABLE.md):
// the habit loop's trigger + the streak surfaced where the member actually goes.
// Ethics held: opt-in only; the notification carries the Word itself; encouragement
// semantics on the streak — never loss-aversion shaming.
export default function WordTodayCard() {
  const [title, setTitle] = useState<string | null>(null)
  const [slug, setSlug] = useState<string | null>(null)
  const [streak, setStreak] = useState<number | null>(null)
  const [optedIn, setOptedIn] = useState<boolean | null>(null)

  useEffect(() => {
    fetch('/api/rhapsody/today').then(r => r.json()).then(d => {
      setTitle(d?.devotional?.title ?? null)
      setSlug(d?.devotional?.slug ?? null)
    }).catch(() => {})
    try {
      const raw = localStorage.getItem('cc3_gamification_v1') || localStorage.getItem('cc3_rhapsody_progress')
      if (raw) setStreak(JSON.parse(raw)?.streak ?? null)
    } catch {}
    fetch('/api/preferences').then(r => r.json()).then(d => setOptedIn(!!d?.dailyWord)).catch(() => setOptedIn(false))
  }, [])

  const toggle = () => {
    const next = !optedIn
    setOptedIn(next)
    fetch('/api/preferences', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ dailyWord: next }) }).catch(() => {})
  }

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  return (
    <div className="card p-5" aria-label="Today's Word">
      <div className="text-xs font-bold tracking-widest uppercase text-gold">Today&apos;s Word</div>
      {title && (
        <Link href={slug ? `/rhapsody/${slug}` : '/rhapsody'} className="mt-2 block text-sm font-bold text-navy underline">
          {greeting} — “{title}” →
        </Link>
      )}
      {streak !== null && streak > 0 && (
        <div className="mt-2 text-xs text-muted">
          Day {streak} of hearing the Word — faithful, not by might. <span aria-hidden="true">🌿</span>
        </div>
      )}
      <div className="mt-3 flex items-center justify-between gap-2">
        <label className="text-xs font-bold text-navy flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={!!optedIn} onChange={toggle} className="accent-[#C6A04A]" />
          Bring the Word to me daily
        </label>
      </div>
      <p className="mt-1 text-[0.68rem] text-muted">Opt-in. One message a day — the scripture itself, never a nag.</p>
    </div>
  )
}
