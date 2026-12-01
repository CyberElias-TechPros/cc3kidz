import { describe, it, expect, beforeEach } from 'vitest'
import { mergeRows, rowsToStore } from '@/lib/hydrate'

// Synthetic Prisma rows (what the real client returns: Date objects, Decimal-like
// amounts, parsed JSON, included relations) — proves the mapping into store shapes.
function fakeClient(rows: Record<string, any[]>) {
  return new Proxy({}, {
    get(_t, model: string) {
      return {
        findMany: (_opts?: any) => Promise.resolve(rows[model] || []),
      }
    },
  }) as any
}

const gstore = () => (globalThis as any).__cc3

describe('hydrate — Postgres rows to store shapes', () => {
  beforeEach(() => { (globalThis as any).__cc3 = {} })

  it('mergeRows fills empty keys only', () => {
    mergeRows('converts', [{ id: 'a' }])
    expect(gstore().converts).toHaveLength(1)
    mergeRows('converts', [{ id: 'b' }])
    expect(gstore().converts).toHaveLength(1) // never clobbers
    mergeRows('visits', [{ id: 'v' }])
    expect(gstore().visits).toHaveLength(1)
  })

  it('maps users: passwordHash → password, dates → ISO, nulls → undefined', async () => {
    await rowsToStore(fakeClient({
      user: [{ id: 'u1', name: 'Demo Member', email: 'm@cc3.local', phone: null, passwordHash: 'h', role: 'member', emailVerified: true, cellId: null, department: 'Media', createdAt: new Date('2026-01-01T00:00:00Z') }],
    }))
    const u = gstore().users[0]
    expect(u).toMatchObject({ id: 'u1', password: 'h', role: 'member', emailVerified: true, department: 'Media' })
    expect(u.phone).toBeUndefined()
    expect(u.createdAt).toBe('2026-01-01T00:00:00.000Z')
  })

  it('maps converts: JSONB history passthrough + firstContactAt ISO', async () => {
    await rowsToStore(fakeClient({
      convert: [{ id: 'c1', name: 'Soul', phone: null, email: null, ageGroup: 'teen', source: 'member-report', note: null, status: 'contacted', assignedTo: null, reporterId: null, firstContactAt: new Date('2026-11-30T08:00:00Z'), history: [{ status: 'contacted', at: 'x' }], decisionDate: new Date('2026-11-29T00:00:00Z'), createdAt: new Date('2026-11-29T00:00:00Z') }],
    }))
    const c = gstore().converts[0]
    expect(c.history).toEqual([{ status: 'contacted', at: 'x' }])
    expect(c.firstContactAt).toBe('2026-11-30T08:00:00.000Z')
    expect(c.phone).toBeUndefined()
  })

  it('maps giving: Decimal → number + fund relation → fundSlug/fundName', async () => {
    await rowsToStore(fakeClient({
      givingTransaction: [{ id: 'g1', userId: null, fund: { slug: 'tithe', name: 'Tithe' }, amount: { s: 1, e: 3, d: [12345], toString: () => '12345.00', toNumber: () => 12345 }, currency: 'NGN', reference: 'R1', popUrl: null, popMime: null, note: null, status: 'pending', verifiedBy: null, verifiedAt: null, receiptNo: null, createdAt: new Date('2026-11-30T00:00:00Z') }],
    }))
    const g = gstore().giving[0]
    expect(g).toMatchObject({ id: 'g1', fundSlug: 'tithe', fundName: 'Tithe', amount: 12345, status: 'pending' })
    expect(g.userId).toBeUndefined()
  })

  it('maps preferences into the daily-word shape', async () => {
    await rowsToStore(fakeClient({
      preference: [{ id: 'p1', userId: 'u1', dailyWord: true, lastDelivered: '2026-11-30', updatedAt: new Date('2026-11-30T05:00:00Z') }],
    }))
    const p = gstore().preferences[0]
    expect(p).toEqual({ userId: 'u1', dailyWord: true, lastDelivered: '2026-11-30', updatedAt: '2026-11-30T05:00:00.000Z' })
  })

  it('missing tables resolve to empty arrays without breaking the run', async () => {
    await rowsToStore(fakeClient({ user: [] })) // every other model absent
    expect(gstore().users).toEqual([])
  })

  it('a broken model never aborts hydration of the others', async () => {
    const boom = fakeClient({ user: [{ id: 'u1', name: 'X', email: 'x@x', passwordHash: 'h', role: 'member', emailVerified: true, createdAt: new Date() }] })
    // one model throws at fetch time
    ;(boom as any).prayer = { findMany: () => Promise.reject(new Error('pg down')) }
    await rowsToStore(boom)
    expect(gstore().users).toHaveLength(1)
  })
})
