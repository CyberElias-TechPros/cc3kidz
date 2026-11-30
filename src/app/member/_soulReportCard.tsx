'use client'
import { useState } from 'react'

// "I won a soul" — members report decisions from outreach; each soul enters the
// conservation circuit and lands on the staff follow-up board with a name.
export default function SoulReportCard() {
  const [state, setState] = useState<'form'|'sending'|'done'|'error'>('form')
  const [errMsg, setErrMsg] = useState('')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending'); setErrMsg('')
    const fd = new FormData(e.currentTarget)
    try {
      const r = await fetch('/api/convert', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        name: String(fd.get('name') || ''),
        phone: String(fd.get('phone') || ''),
        ageGroup: String(fd.get('ageGroup') || 'adult'),
        source: 'member-report',
        note: String(fd.get('note') || ''),
      }) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.error || 'Could not submit')
      setState('done')
    } catch (err: any) {
      setErrMsg(err.message || 'Could not submit')
      setState('error')
    }
  }

  return (
    <div className="card p-5">
      <div className="text-xs font-bold tracking-widest uppercase text-gold">I won a soul</div>
      {state === 'done' ? (
        <div className="mt-2 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 text-sm p-3">
          Recorded — he that winneth souls is wise. The follow-up team will take it from here; the soul is on the board with a name, not a number.
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-muted">Led someone to Christ on campus, at work, in outreach? Report the decision so the church can conserve the harvest — follow-up, cell, Foundation School.</p>
          {state === 'error' && <div className="mt-2 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs p-2">{errMsg}</div>}
          <form onSubmit={submit} className="mt-3 space-y-2">
            <input name="name" required minLength={2} maxLength={80} placeholder="Soul’s name" className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm" />
            <input name="phone" required minLength={7} maxLength={20} inputMode="tel" placeholder="Their phone / WhatsApp" className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm" />
            <select name="ageGroup" aria-label="Age group of the soul for follow-up" className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm" defaultValue="adult">
              <option value="adult">Adult</option>
              <option value="youth">Youth (20–35)</option>
              <option value="teen">Teen (13–19)</option>
              <option value="child">Child (pastoral follow-up via guardian)</option>
            </select>
            <textarea name="note" maxLength={500} rows={2} placeholder="Where / when — optional" className="w-full rounded-lg border border-black/15 px-3 py-2 text-sm" />
            <button type="submit" disabled={state === 'sending'} className="btn btn--navy w-full justify-center !py-2 text-xs disabled:opacity-60">
              {state === 'sending' ? 'Sending…' : 'Report the soul → follow-up begins'}
            </button>
          </form>
        </>
      )}
    </div>
  )
}
