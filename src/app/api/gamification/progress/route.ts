import { upsertByKey } from '@/lib/dal'
import type { NextRequest } from 'next/server'
import { z } from 'zod'
import { store } from '@/lib/store'
import { verifySessionCookie } from '@/lib/session'
import { getUsers } from '@/lib/auth'
import { scheduleFlush } from '@/lib/persist'
import { enforceRate, jsonError, jsonOk } from '@/lib/api-helpers'
import { uid } from '@/lib/store'

// Server-side persistence for the Rhapsody gamification engine.
// The client engine (src/lib/gamification/engine.ts) owns points/streak logic and
// localStorage for instant feedback; this endpoint mirrors a snapshot per user or
// device so progress survives a wiped localStorage and follows the reader across
// devices. Client merges by adopting the higher-points snapshot on load.

const quizStatsSchema = z.object({
  totalAttempts: z.number().int().min(0).max(100000),
  passed: z.number().int().min(0).max(100000),
  perfect: z.number().int().min(0).max(100000),
})

const progressSchema = z.object({
  streak: z.number().int().min(0).max(3650),
  longestStreak: z.number().int().min(0).max(3650),
  lastReadDate: z.string().max(10).nullable(),
  totalPoints: z.number().min(0).max(1000000),
  level: z.number().int().min(1).max(1000),
  badges: z.array(z.string().max(40)).max(20),
  completedSlugs: z.array(z.string().max(160)).max(2000),
  quizStats: quizStatsSchema,
  readCounts: z.object({
    adults: z.number().int().min(0).max(100000),
    teens: z.number().int().min(0).max(100000),
    'early-readers': z.number().int().min(0).max(100000),
  }).passthrough(),
}).passthrough()

const DEVICE_COOKIE = 'cc3_gid'
const DEVICE_MAX_AGE = 60 * 60 * 24 * 365 // 1 year

function resolveKey(req: NextRequest): { key: string; newDeviceId: string | null } {
  // Signed-in members key by user; anonymous readers key by device cookie.
  const raw = req.cookies.get('cc3_session')?.value
  const sid = raw ? verifySessionCookie(raw) : null
  if (sid && getUsers().find(u => u.id === sid)) return { key: `user:${sid}`, newDeviceId: null }
  let gid = req.cookies.get(DEVICE_COOKIE)?.value
  let fresh: string | null = null
  if (!gid || gid.length > 64) {
    gid = uid()
    fresh = gid
  }
  return { key: `device:${gid}`, newDeviceId: fresh }
}

function withDeviceCookie(res: Response, newDeviceId: string | null): Response {
  if (newDeviceId) {
    res.headers.append('Set-Cookie',
      `${DEVICE_COOKIE}=${newDeviceId}; Path=/; Max-Age=${DEVICE_MAX_AGE}; HttpOnly; SameSite=Lax`)
  }
  return res
}

export async function POST(req: NextRequest) {
  const rl = enforceRate(req, 'gamification'); if (rl) return rl
  try {
    const body = await req.json()
    const parsed = progressSchema.safeParse(body)
    if (!parsed.success) return jsonError('Invalid progress payload', 400)
    const { key, newDeviceId } = resolveKey(req)
    const now = new Date().toISOString()
    const existing = store.gamification.find(r => r.key === key)
    if (existing) {
      existing.progress = parsed.data
      existing.updatedAt = now
    } else {
      store.gamification.push({ key, progress: parsed.data, updatedAt: now })
    }
    scheduleFlush('gamification')
    upsertByKey('gamificationProgress', 'key', key, { key, progress: parsed.data as any }, { progress: parsed.data as any })
    return withDeviceCookie(jsonOk({ key, savedAt: now }), newDeviceId)
  } catch (e: any) {
    return jsonError(e?.message ?? 'Bad request', 400)
  }
}

export async function GET(req: NextRequest) {
  const rl = enforceRate(req, 'gamification'); if (rl) return rl
  const { key, newDeviceId } = resolveKey(req)
  const rec = store.gamification.find(r => r.key === key)
  return withDeviceCookie(jsonOk({ progress: rec?.progress ?? null, updatedAt: rec?.updatedAt ?? null }), newDeviceId)
}
