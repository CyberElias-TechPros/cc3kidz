import events from '@/data/events.json'
import messages from '@/data/messages.json'
import lessons from '../../kids/data/lessons.json'
import adults from '@/data/rhapsody/adults.json'
import teens from '@/data/rhapsody/teens.json'
import earlyReaders from '@/data/rhapsody/early-readers.json'
import groupChurches from '@/data/groupChurches.json'

function safeBase() {
  const raw = (process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://cecentralchurch3.org').trim()
  try { new URL(raw); return raw } catch { return 'https://cecentralchurch3.org' }
}

type Entry = { url: string; lastModified?: Date; changeFrequency?: 'daily'|'weekly'|'monthly'|'yearly'; priority?: number }

export default function sitemap(): Entry[] {
  const base = safeBase()
  const out: Entry[] = []
  const push = (p: string, cf: Entry['changeFrequency'] = 'weekly', pr = 0.8, lm?: Date) =>
    out.push({ url: `${base}${p}`, changeFrequency: cf, priority: pr, ...(lm ? { lastModified: lm } : {}) })

  const routes = [
    ['', 1], ['/about', 0.8], ['/pastors', 0.7], ['/services', 0.9], ['/group', 0.7], ['/ministries', 0.8],
    ['/cells', 0.8], ['/events', 0.9], ['/media', 0.8], ['/testimonies', 0.6], ['/prayer', 0.7], ['/new-here', 0.9],
    ['/foundation-school', 0.7], ['/salvation', 0.9], ['/platforms', 0.6], ['/outreach', 0.6], ['/give', 0.9], ['/contact', 0.8], ['/online', 0.8],
    ['/gallery', 0.5], ['/resources', 0.5], ['/calendar', 0.6], ['/faq', 0.5], ['/safeguarding', 0.6],
    ['/impact', 0.6], ['/search', 0.3], ['/news', 0.6], ['/rhapsody', 0.9],
    ['/teens', 0.9], ['/teens/about', 0.6], ['/teens/church', 0.7], ['/teens/word', 0.6], ['/teens/activities', 0.6],
    ['/teens/gifts', 0.5], ['/teens/events', 0.7], ['/teens/gallery', 0.6], ['/teens/resources', 0.5],
    ['/teens/parents', 0.7], ['/teens/connect', 0.6], ['/teens/rhapsody', 0.9], ['/teens/rhapsody/archive', 0.5],
    ['/teens/achievements', 0.4],
    ['/youth', 0.9], ['/youth/about', 0.6], ['/youth/church', 0.7], ['/youth/word', 0.6], ['/youth/rise', 0.5],
    ['/youth/growth', 0.6], ['/youth/community', 0.6], ['/youth/media', 0.5], ['/youth/events', 0.7],
    ['/youth/connect', 0.6], ['/youth/creators-connect', 0.7], ['/youth/graduate-network', 0.7],
    ['/youth/rhapsody', 0.9], ['/youth/rhapsody/archive', 0.5], ['/youth/achievements', 0.4],
    ['/kids', 0.9], ['/kids/about', 0.6], ['/kids/classes', 0.7], ['/kids/lessons', 0.9], ['/kids/quiz', 0.8],
    ['/kids/events', 0.6], ['/kids/gallery', 0.6], ['/kids/kids-corner', 0.8], ['/kids/parents', 0.7],
    ['/kids/resources', 0.5], ['/kids/contact', 0.5], ['/kids/rhapsody', 0.9], ['/kids/rhapsody/archive', 0.5],
    ['/kids/achievements', 0.4],
    ['/login', 0.2], ['/register', 0.3], ['/privacy', 0.2], ['/terms', 0.2],
  ] as [string, number][]
  for (const [p, pr] of routes) push(p, p === '' || p.endsWith('rhapsody') || p.endsWith('lessons') ? 'daily' : 'weekly', pr)

  for (const c of groupChurches as any[]) push(`/churches/${c.slug}`, 'monthly', 0.7)
  for (const c of groupChurches as any[]) push(`/group/${c.slug}`, 'monthly', 0.5)

  for (const e of events as any[]) push(`/events/${e.slug}`, 'weekly', 0.7, e.date ? new Date(e.date) : undefined)
  for (const m of messages as any[]) push(`/media/${m.slug}`, 'monthly', 0.6, m.date ? new Date(m.date) : undefined)
  for (const l of (lessons as any).lessons as any[]) push(`/kids/lessons/${l.slug}`, 'monthly', 0.7)

  // devotionals — large archive, low priority, monthly
  const dev = (arr: any[], path: (d: any) => string) => { for (const d of arr) if (d.slug) push(path(d), 'monthly', 0.4) }
  dev(adults as any[], (d) => `/rhapsody/${d.slug}`)
  dev(teens as any[], (d) => `/teens/rhapsody/${d.slug}`)
  dev(earlyReaders as any[], (d) => `/kids/rhapsody/${d.slug}`)

  return out
}
