'use client'
import { useState } from 'react'
import Link from 'next/link'
import { recordQuiz } from '@/lib/gamification/engine'
import type { LessonQuizQuestion } from '@/lib/kidsLessonQuizzes'

const LETTERS = ['A', 'B', 'C', 'D', 'E']

/** Inline per-lesson assessment — chapter-linked questions from the Kids quiz pool. */
export default function LessonQuiz({ lessonSlug, lessonTitle, questions }: { lessonSlug: string; lessonTitle: string; questions: LessonQuizQuestion[] }) {
  const [round, setRound] = useState<LessonQuizQuestion[]>(() => questions)
  const [qi, setQi] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const [recorded, setRecorded] = useState(false)

  const pct = round.length ? Math.round((score / round.length) * 100) : 0
  const q = round[qi]

  const start = () => {
    const a = [...questions]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    setRound(a)
    setQi(0); setPicked(null); setScore(0); setDone(false); setRecorded(false)
  }

  const pick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    if (i === q.answer) setScore(s => s + 1)
  }

  const next = () => {
    if (qi + 1 >= round.length) {
      setDone(true)
      if (!recorded) {
        recordQuiz(`lesson:${lessonSlug}`, pct, round.length)
        setRecorded(true)
      }
    } else {
      setQi(qi + 1)
      setPicked(null)
    }
  }

  if (!questions.length) return null

  if (done) {
    const great = pct >= 80
    return (
      <div className="game-panel" style={{ marginTop: '1.2rem' }}>
        <div className="quiz-result">
          <div className="result-ring" style={{ ['--score' as any]: `${pct}` }}>
            <div className="result-ring__inner">{pct}%<small>Lesson quiz</small></div>
          </div>
          <h3 className="text-center">{great ? 'Wonderful! Quiz champion! 🌟' : 'Good try — play again! 💪'}</h3>
          <p className="text-center">You got {score} of {round.length} about “{lessonTitle}”. {great ? 'Your XP has been added!' : 'Read the lesson again and play once more to earn full XP.'}</p>
          <div className="flex gap-2 justify-center mt-3">
            <button onClick={start} className="btn btn--primary btn--sm">Play again</button>
            <Link href="/kids/quiz" className="btn btn--secondary btn--sm">Quiz Arena →</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="game-panel" style={{ marginTop: '1.2rem' }}>
      <div className="game-panel__head">
        <h2>❓ Lesson quiz — earn XP!</h2>
        <p>Question {qi + 1} of {round.length} · {score} correct so far</p>
      </div>
      <div className="mt-2 h-2 rounded-full bg-[var(--cream)] overflow-hidden"><div className="h-full bg-[var(--purple)]" style={{ width: `${((qi + 1) / round.length) * 100}%` }} /></div>
      <h3 style={{ marginTop: '0.9rem', marginBottom: '0.8rem' }}>{q.question}</h3>
      <div className="quiz-options">
        {q.options.map((opt, i) => {
          const state = picked === null ? '' : i === q.answer ? 'is-correct' : picked === i ? 'is-wrong' : ''
          return (
            <button key={i} onClick={() => pick(i)} className={`quiz-option ${state} min-h-[44px]`} disabled={picked !== null}>
              <span className="quiz-option__letter">{LETTERS[i]}</span>
              <span>{opt}</span>
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className="rounded-xl p-3 text-sm mt-3" style={{ background: 'var(--purple-soft)' }}>
          <div className="font-semibold text-slate-700">{picked === q.answer ? 'Correct! 🎉' : `The answer is: ${q.options[q.answer]}`}</div>
          <div className="text-slate-500 mt-0.5">💡 {q.fact}</div>
          <button onClick={next} className="btn btn--primary btn--sm mt-2">{qi + 1 >= round.length ? 'See my score' : 'Next question'}</button>
        </div>
      )}
    </div>
  )
}
