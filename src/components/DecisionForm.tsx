'use client'
import { useRef, useState } from 'react'
import Link from 'next/link'

// Decision capture at the moment of decision — the conservation circuit's front door.
// A child decision requires guardian details; follow-up goes through the guardian.
export default function DecisionForm({ defaultAgeGroup, source = 'salvation-page' }: { defaultAgeGroup?: 'adult'|'youth'|'teen'|'child'; source?: 'salvation-page'|'kids-parent' }) {
  const [state, setState] = useState<'form'|'sending'|'done'|'error'>('form')
  const confirmRef = useRef<HTMLHeadingElement>(null)
  const [errMsg, setErrMsg] = useState('')
  const [name, setName] = useState('')
  const [ageGroup, setAgeGroup] = useState<'adult'|'youth'|'teen'|'child'>(defaultAgeGroup || 'adult')
  const isChild = ageGroup === 'child' || source === 'kids-parent'

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setErrMsg('')
    const fd = new FormData(e.currentTarget)
    const payload: any = {
      name: String(fd.get('name') || ''),
      phone: String(fd.get('phone') || ''),
      email: String(fd.get('email') || ''),
      ageGroup: source === 'kids-parent' ? 'child' : ageGroup,
      source,
      note: String(fd.get('note') || ''),
    }
    if (source === 'kids-parent' || ageGroup === 'child') {
      payload.guardianName = String(fd.get('guardianName') || '')
      payload.guardianContact = String(fd.get('guardianContact') || '')
    }
    try {
      const r = await fetch('/api/convert', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.error || 'Something went wrong')
      setState('done')
      // a soul's decision must be announced and confirmed — focus lands on the welcome heading
      requestAnimationFrame(() => confirmRef.current?.focus())
    } catch (err: any) {
      setErrMsg(err.message || 'Something went wrong')
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900" aria-live="polite">
        <h3 ref={confirmRef} tabIndex={-1} className="font-display font-extrabold text-xl" style={{ outline: 'none' }}><span aria-hidden="true">🎉 </span>Welcome to the family of God!</h3>
        <p className="text-sm mt-2">Your decision is recorded and a pastor will contact you. Heaven rejoices over one soul that repents — and so do we. Here is your road:</p>
        <ol className="text-sm mt-2 space-y-1 list-decimal list-inside">
          <li>A shepherd contacts you and visits if you wish</li>
          <li>You are placed in a cell group near you — the family becomes real</li>
          <li>Foundation School grounds you in the Word (Classes 1–7)</li>
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/foundation-school" className="btn btn--gold">Start Foundation School</Link>
          <Link href="/cells" className="btn btn--ghost !text-navy">Find a cell near you</Link>
          <Link href="/new-here" className="btn btn--ghost !text-navy">Come to church this Sunday</Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="mt-6 rounded-xl border border-black/10 bg-white p-5" id="decide">
      <h3 className="font-display font-extrabold text-xl">{isChild && source === 'kids-parent' ? 'Tell us — my child received Jesus' : 'I have received Christ today'}</h3>
      <p className="text-sm text-muted mt-1">
        {isChild && source === 'kids-parent'
          ? 'Share the good news with us. A children’s pastor will follow up with you — the guardian — with love and next steps; we never contact your child directly.'
          : 'Share your details and a pastor will walk with you from this day. Your information is kept with care.'}
      </p>
      {state === 'error' && <div role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm p-2">{errMsg}</div>}
      <div className="grid sm:grid-cols-2 gap-3 mt-3">
        <label className="text-sm font-bold block">{isChild ? 'Child’s name' : 'Your name'}
          <input name="name" required minLength={2} maxLength={80} className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal" />
        </label>
        <label className="text-sm font-bold block">Phone / WhatsApp
          <input name="phone" required minLength={7} maxLength={20} inputMode="tel" className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal" />
        </label>
        {source !== 'kids-parent' && (
          <label className="text-sm font-bold block">I am a…
            <select name="__ag" value={ageGroup} onChange={e => setAgeGroup(e.target.value as any)} className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal">
              <option value="adult">Adult</option>
              <option value="youth">Youth (20–35)</option>
              <option value="teen">Teen (13–19)</option>
              <option value="child">Child (guardian required)</option>
            </select>
          </label>
        )}
        <label className="text-sm font-bold block">Email (optional)
          <input name="email" type="email" maxLength={120} className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal" />
        </label>
        {isChild && (
          <>
            <label className="text-sm font-bold block">Your name (guardian)
              <input name="guardianName" required minLength={2} maxLength={80} className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal" />
            </label>
            <label className="text-sm font-bold block">Guardian phone / email
              <input name="guardianContact" required minLength={7} maxLength={80} className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal" />
            </label>
          </>
        )}
        <label className="text-sm font-bold block sm:col-span-2">Anything you’d like to tell us? (optional)
          <textarea name="note" maxLength={500} rows={3} className="mt-1 w-full rounded-lg border border-black/15 px-3 py-2 text-sm font-normal" />
        </label>
      </div>
      <button type="submit" disabled={state === 'sending'} className="btn btn--gold mt-4 disabled:opacity-60">
        {state === 'sending' ? 'Sending…' : 'Praise God — send my decision'}
      </button>
    </form>
  )
}
