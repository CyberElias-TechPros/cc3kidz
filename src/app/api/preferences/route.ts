import { upsertByKey } from '@/lib/dal'
import { store } from '@/lib/store'
import { jsonError, jsonOk, parseJson, enforceCsrf, logAudit } from '@/lib/api-helpers'
import { requireRole } from '@/lib/rbac'
import { z } from 'zod'

// Member product preferences. The daily-Word trigger (see docs/PRODUCT_ROUNDTABLE.md,
// consensus item 1) is strictly opt-in: the notification carries the Word itself, never a nag.
const prefSchema = z.object({
  dailyWord: z.boolean(),
})

export async function GET(req: Request) {
  const { error: e, user } = requireRole(req as any, ['member', 'leader', 'admin', 'superadmin'])
  if (e) return e
  const pref = store.preferences.find((p: any) => p.userId === (user as any).id)
  return jsonOk({ dailyWord: pref?.dailyWord ?? false })
}

export async function POST(req: Request) {
  const csrf = enforceCsrf(req); if (csrf) return csrf
  const { error: e, user } = requireRole(req as any, ['member', 'leader', 'admin', 'superadmin'])
  if (e) return e
  const b = await req.json().catch(() => null)
  const { error, data } = parseJson(b, prefSchema)
  if (error) return jsonError(error, 400)
  const uid = (user as any).id
  let pref = store.preferences.find((p: any) => p.userId === uid)
  if (!pref) {
    pref = { userId: uid, dailyWord: data.dailyWord, updatedAt: new Date().toISOString() }
    store.preferences.push(pref as any)
  } else {
    pref.dailyWord = data.dailyWord
    pref.updatedAt = new Date().toISOString()
  }
  try { require('@/lib/persist').scheduleFlush('preferences') } catch {}
  upsertByKey('preference', 'userId', uid, { userId: uid, dailyWord: data.dailyWord }, { dailyWord: data.dailyWord })
  await logAudit(req, 'preferences.dailyWord', 'Preference', uid, { enabled: data.dailyWord })
  return jsonOk({ dailyWord: pref.dailyWord })
}
