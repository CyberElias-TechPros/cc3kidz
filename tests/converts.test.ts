import { describe, it, expect } from 'vitest'
import { CONVERT_STAGES, stageIndex, isForwardMove, nextStage } from '@/lib/converts'
import { convertSchema, convertPatchSchema } from '@/lib/validation'

describe('conservation circuit pipeline', () => {
  it('orders the six stages', () => {
    expect(CONVERT_STAGES).toEqual(['new', 'contacted', 'visited', 'placed', 'enrolled', 'grounded'])
    expect(stageIndex('new')).toBe(0)
    expect(stageIndex('grounded')).toBe(5)
    expect(stageIndex('unknown')).toBe(-1)
  })
  it('moves forward only — a soul is never demoted', () => {
    expect(isForwardMove('new', 'contacted')).toBe(true)
    expect(isForwardMove('new', 'grounded')).toBe(true)
    expect(isForwardMove('contacted', 'contacted')).toBe(true) // idempotent set
    expect(isForwardMove('placed', 'visited')).toBe(false)
    expect(isForwardMove('grounded', 'new')).toBe(false)
    expect(isForwardMove('bogus', 'new')).toBe(false)
  })
  it('knows the next stage and stops at grounded', () => {
    expect(nextStage('new')).toBe('contacted')
    expect(nextStage('enrolled')).toBe('grounded')
    expect(nextStage('grounded')).toBeNull()
  })
})

describe('convert decision schema', () => {
  const base = { name: 'Grace Ekor', phone: '08031234567', ageGroup: 'adult' as const }
  it('accepts a valid salvation-page decision', () => {
    const r = convertSchema.safeParse({ ...base, email: '', note: '' })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.source).toBe('salvation-page')
  })
  it('requires name and phone', () => {
    expect(convertSchema.safeParse({ phone: '08031234567', ageGroup: 'adult' }).success).toBe(false)
    expect(convertSchema.safeParse({ name: 'Ab', phone: '12', ageGroup: 'adult' }).success).toBe(false)
  })
  it('restricts ageGroup and source enums', () => {
    expect(convertSchema.safeParse({ ...base, ageGroup: 'robot' }).success).toBe(false)
    expect(convertSchema.safeParse({ ...base, source: 'invented' }).success).toBe(false)
  })
  it('board patch only allows forward pipeline values', () => {
    expect(convertPatchSchema.safeParse({ id: 'x1', status: 'visited' }).success).toBe(true)
    expect(convertPatchSchema.safeParse({ id: 'x1', status: 'heaven' }).success).toBe(false)
    expect(convertPatchSchema.safeParse({ status: 'new' }).success).toBe(false) // id required
  })
})
