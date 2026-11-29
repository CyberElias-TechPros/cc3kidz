'use client'
import { useEffect, useMemo, useState, use } from 'react'
import Link from 'next/link'
import modules from '@/data/foundationModules.json'
import quizzes from '@/data/foundationQuizzes.json'

type Quiz = typeof quizzes.quizzes[number]
type Q = Quiz['questions'][number]

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function FoundationExam({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = use(params)
  const c = modules.classes.find(x => x.slug === slug)
  const quiz = quizzes.quizzes.find(q => q.moduleSlug === slug) as Quiz | undefined

  const [started, setStarted] = useState(false)
  const [order, setOrder] = useState<number[]>([])
  const [optOrder, setOptOrder] = useState<number[][]>([])
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<(number | null)[]>([])
  const [done, setDone] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const questions = useMemo(() => {
    if (!quiz) return []
    return order.map(qi => ({ q: quiz.questions[qi], opts: optOrder[qi] ?? quiz.questions[qi].options.map((_, i) => i) }))
  }, [quiz, order, optOrder])

  const begin = () => {
    if (!quiz) return
    const qOrder = shuffle(quiz.questions.map((_, i) => i))
    setOrder(qOrder)
    setOptOrder(qOrder.map(qi => shuffle(quiz.questions[qi].options.map((_, i) => i))))
    setAnswers(new Array(quiz.questions.length).fill(null))
    setIdx(0); setPicked(null); setDone(false); setSaved(false); setStarted(true)
  }

  const q = questions[idx]
  const correctIdx = (qi: number) => {
    if (!quiz) return 0
    const original = order[qi]
    const perm = optOrder[original] ?? []
    return perm.indexOf(quiz.questions[original].answer)
  }

  const submit = async () => {
    const score = answers.reduce<number>((a, picked, i) => a + (picked !== null && picked === correctIdx(i) ? 1 : 0), 0)
    const pct = Math.round((score / questions.length) * 100)
    setDone(true)
    setSaving(true)
    try {
      const res = await fetch('/api/foundation-progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ moduleSlug: slug, completed: true, score: pct, kind: 'exam' }) })
      const j = await res.json()
      setSaved(!!j.ok)
    } catch { setSaved(false) }
    setSaving(false)
  }

  if (!c || !quiz) {
    return (
      <div className="card p-6">
        <h1 className="font-display font-extrabold text-xl">Examination not found</h1>
        <Link href="/member/foundation" className="btn btn--navy mt-3 inline-flex">Back</Link>
      </div>
    )
  }

  if (!started) {
    return (
      <div className="card p-6 max-w-2xl">
        <div className="eyebrow">Class {c.no} · Section C (40% of final standing)</div>
        <h1 className="font-display font-extrabold text-2xl mt-1">{quiz.title}</h1>
        <p className="text-sm text-muted mt-2 leading-6">{questions.length || quiz.questions.length} questions · question order and options are shuffled each attempt · your score is recorded to your student record.</p>
        <div className="mt-3 rounded-xl bg-sand p-3 text-xs leading-5">Manual rule: a score below <strong>50%</strong> requires retaking the class and sitting a makeup exam before graduation. <strong>50–99%</strong> requires a makeup class where missed answers are discussed.</div>
        <button onClick={begin} className="btn btn--navy mt-4">Begin examination</button>
        <Link href={`/member/foundation/${slug}`} className="block text-xs text-muted underline mt-3">Review the class material first</Link>
      </div>
    )
  }

  if (done) {
    const score = answers.reduce<number>((a, picked, i) => a + (picked !== null && picked === correctIdx(i) ? 1 : 0), 0)
    const pct = Math.round((score / questions.length) * 100)
    const pass = pct >= 50
    return (
      <div className="card p-8 max-w-2xl text-center">
        <div className={`h-12 w-12 rounded-full grid place-items-center mx-auto text-white text-xl font-black ${pass ? 'bg-emerald-500' : 'bg-amber-500'}`}>{pct}%</div>
        <h1 className="font-display font-extrabold text-2xl mt-3">{pass ? 'Examination passed' : 'Makeup required'}</h1>
        <p className="text-sm text-muted mt-2 leading-6">
          You scored {score}/{questions.length} ({pct}%) on {quiz.title}.
          {pass ? ' Recorded to your student record — keep going!' : ' Per the Manual, please retake this class and sit the makeup exam. Your result has been recorded.'}
        </p>
        {!saved && <p className="text-xs text-amber-700 mt-2">{saving ? 'Saving your score…' : 'Score could not be saved — please retry from the class page.'}</p>}
        <div className="mt-4 space-y-2 text-left">
          {questions.map((item, i) => {
            const ok = answers[i] === correctIdx(i)
            return (
              <div key={i} className={`rounded-xl border p-3 text-sm ${ok ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`}>
                <div className="font-semibold">{ok ? '✓' : '✗'} {item.q.q}</div>
                {!ok && <div className="text-xs mt-1 text-slate-700">Correct answer: <strong>{item.q.options[item.q.answer]}</strong> {item.q.ref && <em className="text-muted">({item.q.ref})</em>}</div>}
                {ok && item.q.ref && <div className="text-xs mt-1 text-muted"><em>{item.q.ref}</em></div>}
              </div>
            )
          })}
        </div>
        <div className="mt-4 flex gap-2 justify-center">
          <button onClick={begin} className="btn btn--ghost">Retake</button>
          <Link href="/member/foundation" className="btn btn--navy">All classes</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div className="eyebrow">Class {c.no} examination</div>
        <div className="text-xs text-muted">Question {idx + 1} of {questions.length}</div>
      </div>
      <div className="mt-1 h-1.5 rounded-full bg-black/10 overflow-hidden"><div className="h-full bg-navy" style={{ width: ((idx + 1) / questions.length * 100) + '%' }} /></div>
      <h2 className="font-display font-extrabold text-xl mt-4 leading-snug">{q.q.q}</h2>
      <div className="mt-4 space-y-2">
        {q.opts.map(oi => (
          <button
            key={oi}
            onClick={() => { setPicked(oi); const a = [...answers]; a[idx] = oi; setAnswers(a) }}
            className={`block w-full text-left rounded-xl border px-4 py-3 text-sm transition ${picked === oi ? 'border-navy bg-navy text-white' : 'border-black/10 bg-white hover:border-navy/40'}`}
          >
            {q.q.options[oi]}
          </button>
        ))}
      </div>
      <div className="mt-5 flex justify-between">
        <button disabled={idx === 0} onClick={() => { setIdx(i => i - 1); setPicked(answers[idx - 1]) }} className="btn btn--ghost disabled:opacity-40">Previous</button>
        {idx < questions.length - 1
          ? <button disabled={picked === null} onClick={() => { setIdx(i => i + 1); setPicked(answers[idx + 1]) }} className="btn btn--navy disabled:opacity-40">Next</button>
          : <button disabled={answers.some(a => a === null)} onClick={submit} className="btn btn--gold disabled:opacity-40">Submit examination</button>}
      </div>
      {answers.some(a => a === null) && idx === questions.length - 1 && <p className="text-xs text-muted mt-2">Answer every question to submit.</p>}
    </div>
  )
}
