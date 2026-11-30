import { store } from '@/lib/store'
import { jsonOk } from '@/lib/api-helpers'
import { requireRole } from '@/lib/rbac'
import { CONVERT_STAGES } from '@/lib/converts'

// The three OKRs (Ken Norton, guided — docs/PRODUCT_ROUNDTABLE.md) computed live:
//   O1 — No decision goes unattended: % of souls contacted within 48 hours
//   O2 — The Word is a daily habit: % of members with a synced 7+ day streak
//   O3 — No one walks alone: % of members connected to a cell
// Conservative by design: device-only gamification snapshots don't count toward KR2,
// and a member whose streak lives only in localStorage isn't counted until synced.
function hoursBetween(a: string, b: string) {
  return (new Date(b).getTime() - new Date(a).getTime()) / 3_600_000
}

export async function GET(req: Request) {
  const { error: e } = requireRole(req as any, ['admin', 'superadmin'])
  if (e) return e

  const converts: any[] = store.converts
  const measured = converts.filter(c => c.status !== 'new' && c.firstContactAt)
  const contactedIn48 = measured.filter(c => hoursBetween(c.createdAt, c.firstContactAt) <= 48).length
  const ageing = converts.filter(c => c.status === 'new' && hoursBetween(c.createdAt, new Date().toISOString()) > 48).length

  const users = (() => { try { return require('@/lib/auth').getUsers() } catch { return [] } })()
  const members = users.filter((u: any) => ['member', 'leader', 'admin', 'superadmin'].includes(u.role))
  const streak7 = store.gamification.filter((g: any) => g?.progress?.streak >= 7).length
  const inCell = members.filter((u: any) => u.cellId).length

  // no family member waits unseen: self-registered accounts waiting for the church office
  // (same 48h ageing courtesy as the souls board)
  const pendingActivations = users.filter((u: any) => u.emailVerified === false)
  const actAgeing = pendingActivations.filter((u: any) => hoursBetween(u.createdAt, new Date().toISOString()) > 48).length

  // funnel: how far souls have travelled — reached(N) = souls at stage ≥ N
  const reached = CONVERT_STAGES.map((_, i) => converts.filter(c => CONVERT_STAGES.indexOf(c.status) >= i).length)
  const funnel = CONVERT_STAGES.slice(0, -1).map((s, i) => ({
    from: s, to: CONVERT_STAGES[i + 1],
    reached: reached[i],
    advanced: reached[i + 1],
    rate: reached[i] ? Math.round((reached[i + 1] / reached[i]) * 100) : null,
  }))

  return jsonOk({
    kr: {
      contactedIn48: { value: measured.length ? Math.round((contactedIn48 / measured.length) * 100) : null, contactedIn48, measured: measured.length, ageing },
      streak7: { value: members.length ? Math.round((streak7 / members.length) * 100) : null, streak7, members: members.length },
      inCell: { value: members.length ? Math.round((inCell / members.length) * 100) : null, inCell, members: members.length },
      activations: { pending: pendingActivations.length, ageing: actAgeing },
    },
    funnel,
    totalDecisions: converts.length,
  })
}
