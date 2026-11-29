/**
 * Per-lesson quiz linkage for Kids Bible lessons.
 * Matches a lesson's scripture reference (e.g. "Genesis 6–9", "Luke 2:41–52",
 * "1 Samuel 17") against the Kids quiz pool (kids/data/quizzes.json — same
 * reference grammar) by book + chapter-range overlap, falling back to same-book
 * matches so every lesson gets an assessment. Deterministic (stable order).
 */

export type LessonQuizQuestion = {
  question: string
  options: string[]
  answer: number
  reference: string
  fact: string
}

type Parsed = { book: string; chFrom: number; chTo: number }

function parseRef(ref: string): Parsed | null {
  const m = ref.trim().match(/^((?:[1-3]\s+)?[A-Za-z]+)\s+(\d+)(?:[:\u2013\-\u2014](\d+))?(?:\s*[\u2013\-\u2014]\s*(\d+)(?:[:\u2013\-\u2014](\d+))?)?/)
  if (!m) return null
  const book = m[1].toLowerCase().replace(/\s+/g, ' ')
  const chFrom = parseInt(m[2], 10)
  // "Luke 2:41–52" → verses within ch2; treat end as same chapter
  const chTo = m[4] ? parseInt(m[4], 10) : chFrom
  if (!Number.isFinite(chFrom) || !Number.isFinite(chTo)) return null
  return { book, chFrom: Math.min(chFrom, chTo), chTo: Math.max(chFrom, chTo) }
}

function overlap(a: Parsed, b: Parsed): boolean {
  return a.book === b.book && a.chFrom <= b.chTo && b.chFrom <= a.chTo
}

export function questionsForLesson(lessonRef: string, pool: LessonQuizQuestion[], max = 5): LessonQuizQuestion[] {
  const lesson = parseRef(lessonRef)
  if (!lesson) return pool.slice(0, max)
  const exact = pool.filter(q => {
    const p = parseRef(q.reference)
    return p && p.book === lesson.book && p.chFrom === lesson.chFrom && p.chTo === lesson.chTo
  })
  const overlap_ = pool.filter(q => {
    const p = parseRef(q.reference)
    return p && overlap(lesson, p) && !exact.includes(q)
  })
  const sameBook = pool.filter(q => {
    const p = parseRef(q.reference)
    return p && p.book === lesson.book && !overlap(lesson, p) && !exact.includes(q)
  })
  const picked = [...exact, ...overlap_, ...sameBook].slice(0, max)
  return picked
}
