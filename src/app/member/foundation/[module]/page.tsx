'use client'
import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import modules from '@/data/foundationModules.json'

type Cls = typeof modules.classes[number]

export default function FoundationClass({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = use(params)
  const c = modules.classes.find(x => x.slug === slug) as Cls | undefined
  const [done, setDone] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (!c) return
    fetch('/api/foundation-progress').then(r => r.json()).then(d => {
      const recs = (d.progress || []) as any[]
      const mark = (kind: string) => !!recs.find(p => p.moduleSlug === slug && (p.kind || 'module') === kind)?.completed
      setDone({ module: mark('module'), attendance: mark('attendance'), assignment: mark('assignment') })
    }).catch(() => {})
  }, [slug, c])

  const mark = async (kind: string, completed: boolean) => {
    setDone(prev => ({ ...prev, [kind]: completed }))
    await fetch('/api/foundation-progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ moduleSlug: slug, completed, kind }) }).catch(() => {})
  }

  if (!c) {
    return (
      <div className="card p-6">
        <h1 className="font-display font-extrabold text-xl">Class not found</h1>
        <Link href="/member/foundation" className="btn btn--navy mt-3 inline-flex">Back to Foundation School</Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="card p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="eyebrow">Foundation School · Class {c.no} · {c.week}</div>
            <h1 className="font-display font-extrabold text-2xl mt-1">{c.title}</h1>
            <p className="text-sm text-muted mt-2 leading-6 max-w-3xl">{c.objective}</p>
          </div>
          <Link href="/member/foundation" className="btn btn--ghost !py-2 text-sm shrink-0">← All classes</Link>
        </div>
        <div className="mt-4 rounded-xl bg-sand p-4 text-sm leading-6">
          <div className="eyebrow !text-[#6f5315]">Introduction</div>
          <p className="mt-1">{c.intro}</p>
        </div>
        <div className="mt-4 rounded-xl border border-gold/30 bg-gold/[0.07] p-4 text-sm leading-6">
          <div className="eyebrow !text-[#6f5315]">Memory verse — {c.memoryVerse.ref}</div>
          <p className="mt-1 italic">“{c.memoryVerse.text}”</p>
        </div>
      </div>

      <div className="card p-6">
        <h2 className="font-display font-extrabold text-xl">Class content</h2>
        <div className="mt-4 space-y-5">
          {c.topics.map((t, i) => (
            <div key={i}>
              <h3 className="font-bold text-navy">{i + 1}. {t.title}</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700 leading-6">
                {t.points.map((p, j) => <li key={j} className="flex gap-2"><span className="text-[#8f6e2a] font-bold">•</span><span>{p}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="card p-6">
          <h2 className="font-display font-extrabold text-lg">Take-home assignment</h2>
          <ol className="mt-3 space-y-2 text-sm leading-6 list-decimal list-inside text-slate-700">
            {c.assignment.map((a, i) => <li key={i}>{a}</li>)}
          </ol>
          <label className="flex items-center gap-2 mt-4 text-sm cursor-pointer">
            <input type="checkbox" checked={!!done.assignment} onChange={e => mark('assignment', e.target.checked)} className="h-4 w-4 accent-[#10172B]" />
            <span>I have completed this assignment <span className="text-muted text-xs">(counts 30% of your final standing)</span></span>
          </label>
        </div>
        <div className="card p-6">
          <h2 className="font-display font-extrabold text-lg">Prescribed ministry material</h2>
          <div className="mt-3 text-sm leading-6">
            <div className="eyebrow">Books</div>
            <ul className="mt-1 space-y-1">{c.books.map(b => <li key={b}>📘 {b}</li>)}</ul>
            <div className="eyebrow mt-4">Messages</div>
            <ul className="mt-1 space-y-1">{c.messages.map(m => <li key={m}>🎧 {m}</li>)}</ul>
          </div>
          <label className="flex items-center gap-2 mt-4 text-sm cursor-pointer">
            <input type="checkbox" checked={!!done.attendance} onChange={e => mark('attendance', e.target.checked)} className="h-4 w-4 accent-[#10172B]" />
            <span>I attended this class in full <span className="text-muted text-xs">(30% of your final standing)</span></span>
          </label>
          <label className="flex items-center gap-2 mt-2 text-sm cursor-pointer">
            <input type="checkbox" checked={!!done.module} onChange={e => mark('module', e.target.checked)} className="h-4 w-4 accent-[#10172B]" />
            <span>I have studied this class</span>
          </label>
        </div>
      </div>

      <div className="card p-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-extrabold">Class {c.no} examination</h3>
          <p className="text-xs text-muted mt-0.5">Section C of your assessment — 40% weight. Score 50% or higher to stay graduation-eligible.</p>
        </div>
        <Link href={`/member/foundation/${c.slug}/exam`} className="btn btn--gold">Take the exam →</Link>
      </div>
    </div>
  )
}
