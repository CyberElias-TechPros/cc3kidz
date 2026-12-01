import { store } from './store'
import { upsertByKey } from './dal'
import { getTodayDevotional } from './rhapsody/store'

// The daily-Word trigger — consensus item 1 (docs/PRODUCT_ROUNDTABLE.md).
// The habit loop was 75% built: action (read today's Word), variable reward (new edition
// + quiz XP), investment (streaks). Only the trigger was missing — "streaks die of loneliness."
//
// This is a lazy cron: the analytics beacon posts on every page, and the first heartbeat
// after a date change delivers that day's Word to every member who opted in — in-app
// notification, plus best-effort email. Per-user lastDelivered (persisted) prevents
// duplicates across restarts. The notification always carries the Word itself, never a nag
// (Eyal, guided: "the reward is Christ; the design must never compete with its own reward").
const g: any = globalThis as any
g.__cc3_wordRun = g.__cc3_wordRun || { running: false }

export async function maybeRunDailyWord() {
  if (g.__cc3_wordRun.running) return
  g.__cc3_wordRun.running = true
  try {
    const today = new Date().toISOString().slice(0, 10)
    const optedIn = store.preferences.filter((p: any) => p.dailyWord && p.lastDelivered !== today)
    if (!optedIn.length) return
    const dev = getTodayDevotional('adults')
    if (!dev) return
    const { getUsers } = await import('./auth')
    const users = getUsers()
    const { notifyUsers } = await import('./dal')
    for (const pref of optedIn) {
      const user = users.find((u: any) => u.id === pref.userId)
      if (!user) continue
      await notifyUsers([user.id], {
        title: `Today's Word — ${dev.title}`,
        body: `${dev.scriptureReference} — read today's Rhapsody and keep your streak of faithfulness.`,
        href: `/rhapsody/${dev.slug}`,
      })
      pref.lastDelivered = today
      pref.updatedAt = new Date().toISOString()
      upsertByKey('preference', 'userId', pref.userId, { userId: pref.userId, dailyWord: true, lastDelivered: today }, { lastDelivered: today })
      if (user.email) {
        try {
          const { sendEmail } = await import('./email')
          sendEmail({ to: user.email, subject: `Today's Word — ${dev.title}`, text: `${dev.scriptureReference}\n\nRead today's Rhapsody of Realities: /rhapsody/${dev.slug}` }).catch(() => {})
        } catch {}
      }
    }
    try { require('./persist').scheduleFlush('preferences') } catch {}
  } catch {} finally {
    g.__cc3_wordRun.running = false
  }
}
