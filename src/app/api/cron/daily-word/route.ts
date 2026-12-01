import { NextRequest } from 'next/server'
import { maybeRunDailyWord } from '@/lib/daily-word'

// Vercel Cron entry for the daily Word delivery (see vercel.json — 05:00 daily).
// Guarded: Vercel's cron sends the x-vercel-cron header; manual runs need the
// CRON_SECRET bearer; signed-in admins may also trigger it (pastoral override).
export async function POST(req: NextRequest) {
  const isCron = !!req.headers.get('x-vercel-cron')
  const secretOk = process.env.CRON_SECRET
    ? (req.headers.get('authorization') === `Bearer ${process.env.CRON_SECRET}`)
    : false
  const cookie = req.headers.get('cookie') || ''
  const sid = cookie.match(/cc3_session=([^;]+)/)?.[1]
    ? (await import('@/lib/session')).verifySessionCookie(decodeURIComponent(cookie.match(/cc3_session=([^;]+)/)![1]))
    : null
  const isAdmin = (() => {
    if (!sid) return false
    try {
      const { getUsers } = require('@/lib/auth')
      const u = getUsers().find((x: any) => x.id === sid)
      return u && ['admin', 'superadmin'].includes(u.role)
    } catch { return false }
  })()

  if (!isCron && !secretOk && !isAdmin) {
    return Response.json({ ok: false, error: 'Not authorized to trigger the daily Word' }, { status: 401 })
  }

  await maybeRunDailyWord()
  return Response.json({ ok: true, triggered: 'daily-word' })
}
