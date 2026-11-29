'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import quizzes from '../../../../kids/data/quizzes.json'
import { recordQuiz } from '@/lib/gamification/engine'

type QuizQ = { question: string; options: string[]; answer: number; reference: string; fact: string }
const POOL = (quizzes as any).questions as QuizQ[]

/** Book-group classifier — groups the 139 questions into kid-friendly categories. */
function categoryOf(reference: string): string {
  const r = reference.toLowerCase()
  if (/\b(genesis|creation|eden|babel)\b/.test(r) || r.startsWith('genesis')) return 'In the Beginning'
  if (/\b(exodus|leviticus|numbers|deuteronomy|joshua|judges|ruth)\b/.test(r)) return 'Moses & the Journey'
  if (/\b(1 samuel|2 samuel|1 kings|2 kings|1 chronicles|2 chronicles|esther|nehemiah|ezra|job|ruth)\b/.test(r)) return 'Heroes & Kings'
  if (/\b(psalm|proverbs|isaiah|jeremiah|ezekiel|daniel|hos|joel|amos|obadiah|jonah|micah|nahum|habakkuk|zephaniah|haggai|zechariah|malachi)\b/.test(r)) return 'Prophets & Poems'
  if (/\b(matthew|mark|luke|john)\b/.test(r)) return 'Life of Jesus'
  if (/\bacts\b/.test(r)) return 'The First Church'
  return 'Letters & Promises'
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function makeRound(pool: QuizQ[]): QuizQ[] {
  return shuffle(pool).slice(0, Math.min(10, pool.length)).map((q) => {
    const correct = q.options[q.answer]
    const options = shuffle(q.options)
    return { ...q, options, answer: options.indexOf(correct) }
  })
}

const ROUND_SIZE = 10

export default function QuizArenaPage() {
  const categories = useMemo(() => {
    const map: Record<string, QuizQ[]> = {}
    for (const q of POOL) {
      const c = categoryOf(q.reference)
      ;(map[c] = map[c] || []).push(q)
    }
    return map
  }, [])
  const catNames = Object.keys(categories)

  const [cat, setCat] = useState<string>('All')
  const [round, setRound] = useState<QuizQ[] | null>(null)
  const [qi, setQi] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [done, setDone] = useState(false)

  useEffect(() => { setRound(makeRound(POOL)) }, [])

  const start = (c: string) => {
    const pool = c === 'All' ? POOL : categories[c] || POOL
    setCat(c)
    setRound(makeRound(pool))
    setQi(0); setScore(0); setPicked(null); setDone(false)
  }

  const q = round?.[qi]
  const pick = (i: number) => {
    if (picked !== null || !q) return
    setPicked(i)
    if (i === q.answer) setScore((s) => s + 1)
  }
  const next = () => {
    if (!round) return
    if (qi + 1 >= round.length) {
      setDone(true)
      recordQuiz('quiz-arena', Math.round((score / round.length) * 100), round.length)
    } else { setQi(qi + 1); setPicked(null) }
  }

  return (
    <div className="min-h-screen bg-haze">
      <section className="page-hero page-hero--purple">
        <div className="container page-hero__inner">
          <div>
            <nav className="breadcrumb"><Link href="/kids">Home</Link> › <span>Quiz Arena</span></nav>
            <h1>The Great Bible <span className="hl hl--yellow">Quiz Arena</span></h1>
            <p>Pick a world of Bible stories and play — {POOL.length} questions, and a fresh set of {ROUND_SIZE} every single time. The answers move around, so stay sharp!</p>
          </div>
          <div className="page-hero__art">🏆</div>
        </div>
      </section>

      <section className="section" id="arena">
        <div className="container">
          <div className="flex flex-wrap gap-2 justify-center mb-5">
            <button onClick={() => start('All')} className={`chip ${cat === 'All' ? 'is-active' : ''} min-h-[34px]`}>
              🌍 Everything ({POOL.length})
            </button>
            {catNames.map((c) => (
              <button key={c} onClick={() => start(c)} className={`chip ${cat === c ? 'is-active' : ''} min-h-[34px]`}>
                {c} ({categories[c].length})
              </button>
            ))}
          </div>

          {!round ? (
            <div className="game-panel"><p className="text-center">Shuffling your questions…</p></div>
          ) : done ? (
            <div className="game-panel">
              <div className="quiz-result">
                <div className="result-ring" style={{ ['--score' as any]: `${Math.round((score / round.length) * 100)}` }}>
                  <div className="result-ring__inner">{score}/{round.length}<small>Score</small></div>
                </div>
                <h3>{score === round.length ? 'PERFECT! Quiz Champion! 🏆' : score > round.length / 2 ? 'Great job, champion! 🌟' : 'Nice try — play again! 💪'}</h3>
                <p>You scored {score} out of {round.length} in {cat === 'All' ? 'Everything' : cat}.</p>
                <div className="flex gap-2 justify-center flex-wrap mt-3">
                  <button className="btn btn--primary" onClick={() => start(cat)}>Play again (new questions)</button>
                  <button className="btn btn--secondary" onClick={() => start('All')}>Try Everything mode</button>
                </div>
              </div>
            </div>
          ) : q && (
            <div className="game-panel">
              <div className="game-panel__head">
                <div className="game-panel__icon accent-yellow">🎯</div>
                <div><h2>{cat === 'All' ? 'Everything mode' : cat}</h2><p>Question {qi + 1} of {round.length}</p></div>
              </div>
              <div className="quiz-progress"><div className="quiz-progress__bar" style={{ width: `${((qi + 1) / round.length) * 100}%` }} /></div>
              <div className="quiz-meta"><span>Score: {score}</span><span>{q.reference}</span></div>
              <div className="quiz-question">{q.question}</div>
              <div className="quiz-options">
                {q.options.map((opt, i) => (
                  <button key={i} disabled={picked !== null} onClick={() => pick(i)}
                    className={`quiz-option ${picked === i ? (i === q.answer ? 'is-correct' : 'is-wrong') : ''} ${picked !== null && i === q.answer ? 'is-correct' : ''}`}>
                    <span className="quiz-option__letter">{String.fromCharCode(65 + i)}</span>{opt}
                  </button>
                ))}
              </div>
              {picked !== null && (
                <div className={`quiz-feedback is-show ${picked === q.answer ? 'quiz-feedback--correct' : 'quiz-feedback--wrong'}`}>
                  {picked === q.answer ? 'Well done! ' : 'Not quite — '}{q.fact}
                </div>
              )}
              <div className="quiz-actions">
                <span className="quiz-score">Score: {score}/{round.length}</span>
                {picked !== null && <button className="btn btn--primary" onClick={next}>{qi + 1 === round.length ? 'See result' : 'Next question'}</button>}
              </div>
            </div>
          )}

          <p className="text-center text-xs text-muted mt-6">
            Want the daily devotional quiz too? Visit <Link href="/kids/rhapsody" className="underline text-navy font-semibold">Kiddies Rhapsody</Link> — or learn the stories first in <Link href="/kids/lessons" className="underline text-navy font-semibold">Bible Lessons</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
