'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'

type Msg = {
  id: string; slug: string; title: string; minister: string; date: string
  service: string; scripture: string; excerpt: string; duration: string
  youtubeId?: string | null; audioUrl?: string | null
}

const KINDS = ['All', 'Sermons', 'Teachings', 'Worship', 'Testimonies', 'Podcast']

function kindOf(m: Msg): string {
  const s = `${m.service} ${m.title}`.toLowerCase()
  if (s.includes('worship') || s.includes('choir')) return 'Worship'
  if (s.includes('podcast')) return 'Podcast'
  if (s.includes('testimony')) return 'Testimonies'
  if (s.includes('teaching') || s.includes('school') || s.includes('foundation')) return 'Teachings'
  return 'Sermons'
}

export default function MediaLibrary({ messages }: { messages: Msg[] }) {
  const [q, setQ] = useState('')
  const [kind, setKind] = useState('All')

  const filtered = useMemo(() => {
    const needle = q.toLowerCase().trim()
    return messages.filter((m) => {
      if (kind !== 'All' && kindOf(m) !== kind) return false
      if (!needle) return true
      return `${m.title} ${m.excerpt} ${m.scripture} ${m.minister} ${m.service}`.toLowerCase().includes(needle)
    })
  }, [messages, q, kind])

  return (
    <>
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search messages, scriptures, ministers…"
            className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm pl-10"
            aria-label="Search media library"
          />
          <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" /><path d="m21 21-4-4" />
          </svg>
        </div>
        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button
              key={k}
              onClick={() => setKind(k)}
              className={`px-3.5 py-1.5 text-xs font-semibold border rounded-full transition-colors ${kind === k ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-black/10 hover:border-gold'}`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-black/10 rounded-2xl">
          <div className="text-2xl">🔍</div>
          <p className="font-semibold text-navy mt-2">Nothing found for “{q || kind}”</p>
          <p className="text-sm text-muted mt-1">Try a different keyword, scripture or category.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <Link key={m.id} href={`/media/${m.slug}`} className="card overflow-hidden p-0 hover:border-gold/40 transition-colors">
              <div className="aspect-video bg-navy grid place-items-center relative">
                <span className="text-3xl text-gold">▶</span>
                {m.duration && <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[0.62rem] font-bold px-2 py-0.5 rounded">{m.duration}</span>}
              </div>
              <div className="p-4">
                <div className="text-[0.64rem] font-bold tracking-widest uppercase text-gold">{kindOf(m)} · {m.service}</div>
                <h3 className="font-display font-extrabold text-navy mt-1 leading-snug">{m.title}</h3>
                <p className="text-xs text-muted mt-1">{m.scripture} · {m.date}</p>
                <p className="text-sm text-slate-600 mt-2 line-clamp-2">{m.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
