// Build-time content assertions: quizzes + lessons schema integrity
import { readFileSync } from 'fs'

const q = JSON.parse(readFileSync('kids/data/quizzes.json', 'utf8')).questions
if (q.length < 130) throw new Error(`quiz pool too small: ${q.length}`)
for (const [i, item] of q.entries()) {
  if (item.options?.length !== 4) throw new Error(`q${i}: options != 4`)
  if (!(item.answer >= 0 && item.answer < 4)) throw new Error(`q${i}: bad answer index`)
  if (!item.reference?.trim() || !item.fact?.trim()) throw new Error(`q${i}: missing reference/fact`)
  if (new Set(item.options).size !== 4) throw new Error(`q${i}: duplicate options`)
}
const l = JSON.parse(readFileSync('kids/data/lessons.json', 'utf8')).lessons
if (l.length < 110) throw new Error(`lesson library too small: ${l.length}`)
const slugs = new Set()
for (const les of l) {
  for (const k of ['slug','title','category','reference','emoji','cover','keyLesson','memoryVerse','intro','activity','prayer'])
    if (!les[k]) throw new Error(`lesson ${les.slug || i}: missing ${k}`)
  if (slugs.has(les.slug)) throw new Error(`dup lesson slug: ${les.slug}`)
  slugs.add(les.slug)
  if (!Array.isArray(les.story) || les.story.length < 3) throw new Error(`${les.slug}: story too short`)
  if (!Array.isArray(les.questions) || les.questions.length < 2) throw new Error(`${les.slug}: needs ≥2 questions`)
}
console.log(`content OK — ${q.length} quizzes, ${l.length} lessons`)
