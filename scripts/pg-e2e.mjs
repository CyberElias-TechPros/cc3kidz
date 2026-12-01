// Live-Postgres E2E for the production read/write path.
// Phase "live":      write through the app, confirm rows persist.
// Phase "persisted": after a full server restart (fresh memory), the boards must
//                    be hydrated back from Postgres — data survives.
const BASE = process.env.BASE_URL || 'http://127.0.0.1:3000'
const phase = process.argv[2] || 'live'
const jar = { admin: '', member: '' }
let failures = 0
const ok = (cond, label) => { console.log(`${cond ? 'PASS' : 'FAIL'} — ${label}`); if (!cond) failures++ }

async function api(path, opts = {}, who) {
  const headers = { 'Content-Type': 'application/json', Origin: BASE, ...(opts.headers || {}) }
  if (who && jar[who]) headers.Cookie = jar[who]
  const r = await fetch(BASE + path, { ...opts, headers })
  const setCookie = r.headers.get('set-cookie')
  if (setCookie && who) jar[who] = setCookie.split(';')[0]
  return { status: r.status, json: await r.json().catch(() => null) }
}
const login = async (who, email, password) =>
  api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }, who)

if (phase === 'live') {
  // 1. anon writes — visit + contact + convert + giving
  const v = await api('/api/visit', { method: 'POST', body: JSON.stringify({ name: 'PG E2E Visitor', phone: '08000000001', date: '2026-12-06', visitors: 2, firstTime: 'First time', children: true, note: 'live-pg-e2e' }) })
  ok(v.status === 200 && v.json?.ok, `visit POST persisted (${v.json?.id || 'no id'})`)
  globalThis.__visitId = v.json?.id

  const c = await api('/api/convert', { method: 'POST', body: JSON.stringify({ name: 'PG E2E Soul', phone: '08000000002', ageGroup: 'teen', source: 'member-report' }) })
  ok(c.status === 200 && c.json?.ok, `convert POST persisted (${c.json?.id || 'no id'})`)
  globalThis.__convertId = c.json?.id

  const g = await api('/api/giving/submit', { method: 'POST', body: JSON.stringify({ fundSlug: 'tithe', fundName: 'Tithe', amount: 12345, currency: 'NGN', reference: 'PG-E2E-REF-1', note: 'live-pg-e2e' }) })
  ok(g.status === 200 && g.json?.ok, `giving POST persisted (${g.json?.id || 'no id'})`)
  globalThis.__givingId = g.json?.id

  // 2. staff actions — pipeline move + verify
  const a = await login('admin', 'admin@cc3.local', 'admin123')
  ok(a.status === 200 && a.json?.ok, 'admin login (PG users seeded)')

  const m = await login('member', 'member@cc3.local', 'member123')
  ok(m.status === 200 && m.json?.ok, 'member login')

  const p = await api('/api/preferences', { method: 'POST', body: JSON.stringify({ dailyWord: true }) }, 'member')
  ok(p.status === 200 && p.json?.dailyWord === true, 'member opts into the Daily Word')

  const patch = await api('/api/admin/converts', { method: 'PATCH', body: JSON.stringify({ id: globalThis.__convertId, status: 'contacted', assignedTo: 'PG E2E Shepherd' }) }, 'admin')
  ok(patch.status === 200 && patch.json?.convert?.history?.length >= 1, 'convert moves to contacted (history + firstContactAt)')

  const gv = await api('/api/giving/verify', { method: 'POST', body: JSON.stringify({ id: globalThis.__givingId, action: 'verify' }) }, 'admin')
  ok(gv.status === 200 && gv.json?.giving?.status === 'verified' && !!gv.json?.giving?.receiptNo, 'giving verified with receipt number')

  // 3. the boards (same instance, dual-write memory) show the rows
  const visits = await api('/api/visit', {}, 'admin')
  ok(visits.json?.visits?.some(x => x.id === globalThis.__visitId), 'visits board shows the new row')
} else {
  // persisted: fresh process hydrated from Postgres — everything must still be there
  const a = await login('admin', 'admin@cc3.local', 'admin123')
  ok(a.status === 200, 'admin login after restart')
  await login('member', 'member@cc3.local', 'member123')

  const visits = await api('/api/visit', {}, 'admin')
  ok(visits.json?.visits?.some(x => x.name === 'PG E2E Visitor'), 'hydrate: visits board restored from Postgres')

  const convs = await api('/api/admin/converts', {}, 'admin')
  const soul = convs.json?.converts?.find(x => x.name === 'PG E2E Soul')
  ok(!!soul && soul.status === 'contacted', 'hydrate: convert pipeline state restored')
  ok(!!soul?.firstContactAt && soul?.history?.length >= 1, 'hydrate: 48h timestamp + history restored')
  ok(convs.json?.converts?.some(x => x.assignedTo === 'PG E2E Shepherd'), 'hydrate: shepherd assignment restored')

  const giving = await api('/api/giving/submit', {}, 'admin')
  const tx = giving.json?.giving?.find(x => x.reference === 'PG-E2E-REF-1')
  if (!tx) console.log('DEBUG hydrated giving rows:', JSON.stringify(giving.json?.giving?.map(g => ({ id: g.id, ref: g.reference, slug: g.fundSlug, status: g.status })), null, 1))
  ok(!!tx && tx.status === 'verified' && !!tx.receiptNo, 'hydrate: giving + receipt restored')

  const prefs = await api('/api/preferences', {}, 'member')
  ok(prefs.json?.dailyWord === true, 'hydrate: Daily Word opt-in restored')

  const kr = await api('/api/admin/overview-metrics', {}, 'admin')
  ok((kr.json?.kr?.contactedIn48?.measured || 0) >= 1, 'hydrate: KR1 measures the contacted soul')
}

console.log(`\n${phase} phase: ${failures === 0 ? 'ALL PASS' : failures + ' FAILURES'}`)
process.exit(failures === 0 ? 0 : 1)
