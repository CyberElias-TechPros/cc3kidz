import { enforceRate } from '@/lib/api-helpers'

/**
 * First-party, cookie-less analytics collector.
 * Aggregated pageview + conversion counters in the JSON store (data/analytics.json).
 * No PII: path, viewport class, event name only.
 */
type Hit = { path?: string; event?: string; vp?: string }

declare global { var __cc3Analytics: { daily: Record<string, number>; events: Record<string, number>; paths: Record<string, number> } | undefined }

function store() {
  const g = globalThis as any
  if (!g.__cc3Analytics) {
    g.__cc3Analytics = { daily: {}, events: {}, paths: {} }
    try {
      const fs = require('fs')
      const p = require('path').join(process.cwd(), 'data', 'analytics.json')
      if (fs.existsSync(p)) g.__cc3Analytics = JSON.parse(fs.readFileSync(p, 'utf8'))
    } catch {}
  }
  return g.__cc3Analytics
}

function persist(s: any) {
  try {
    const fs = require('fs')
    const path = require('path')
    const dir = path.join(process.cwd(), 'data')
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'analytics.json'), JSON.stringify(s))
  } catch {}
}

export async function POST(req: Request) {
  const rl = enforceRate(req, 'analytics'); if (rl) return rl
  // lazy-cron heartbeat: the first pageview after a date change delivers today's Word
  // to opted-in members (see src/lib/daily-word.ts) — fire-and-forget, never blocks the hit
  try { require('@/lib/daily-word').maybeRunDailyWord().catch(() => {}) } catch {}
  const body = (await req.json().catch(() => null)) as Hit | null
  if (!body) return Response.json({ ok: false }, { status: 400 })
  const path = typeof body.path === 'string' ? body.path.slice(0, 120) : null
  const event = typeof body.event === 'string' ? body.event.slice(0, 40) : null
  if (!path && !event) return Response.json({ ok: false }, { status: 400 })
  const s = store()
  const d = new Date().toISOString().slice(0, 10)
  s.daily[d] = (s.daily[d] || 0) + 1
  if (path) s.paths[path] = (s.paths[path] || 0) + 1
  if (event) s.events[event] = (s.events[event] || 0) + 1
  persist(s)
  return Response.json({ ok: true })
}

export async function GET(req: Request) {
  // aggregates are internal traffic data — admin session required (page fetches with its own cookies)
  const { verifySessionCookie } = require('@/lib/session') as typeof import('@/lib/session')
  const { getUsers } = require('@/lib/auth') as typeof import('@/lib/auth')
  const raw = (req.headers.get('cookie') || '').match(/cc3_session=([^;]+)/)?.[1]
  const sid = raw ? verifySessionCookie(decodeURIComponent(raw)) : null
  const user = sid ? getUsers().find((u: any) => u.id === sid) : null
  if (!user || !['admin', 'superadmin'].includes(user.role)) {
    return Response.json({ ok: false, error: 'Forbidden — admin only' }, { status: 403 })
  }
  const s = store()
  return Response.json({ ok: true, analytics: { daily: s.daily, events: s.events, topPaths: Object.entries(s.paths).sort((a: any, b: any) => b[1] - a[1]).slice(0, 20) } })
}
