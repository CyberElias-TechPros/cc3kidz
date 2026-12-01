'use client'
import { trackConversion } from '@/components/AnalyticsBeacon'
import { useState } from 'react'
import Link from 'next/link'

export default function RegisterPage() {
  const [s, setS] = useState({ name: '', email: '', phone: '', password: '' })
  const [err, setErr] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [pending, setPending] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErr(null)
    try {
      const r = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(s) })
      const j = await r.json()
      if (!j.ok) throw new Error(j.error)
      trackConversion('register_submit')
      setPending(true)
    } catch (e: any) {
      setErr(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="section">
      <div className="container-cc max-w-md">
        {pending ? (
          <div className="card p-8 text-center">
            <div className="h-10 w-10 rounded-full bg-emerald-700 text-white grid place-items-center mx-auto">✓</div>
            <h1 className="font-display font-black text-2xl mt-3">Registration received</h1>
            <p className="text-sm text-muted mt-2 leading-6">
              Welcome, {s.name.split(' ')[0]}! Your account is <strong>pending activation</strong> — the church office verifies new registrations, usually within a day. You&apos;ll be able to sign in once activated.
            </p>
            <p className="text-xs text-muted mt-2">Questions? Call +234 905 862 8386 or use the <Link className="underline text-navy" href="/contact">contact form</Link>.</p>
            <div className="mt-5 rounded-xl border border-gold/40 bg-gold/5 p-4 text-left">
              <div className="font-display font-extrabold text-navy">You are not &ldquo;done&rdquo; — you are family. Here is your road:</div>
              <ol className="mt-2 space-y-2 text-sm text-slate-700 list-decimal list-inside">
                <li><Link href="/salvation" className="font-bold text-navy underline">Begin with Christ</Link> — if you haven&apos;t yet received Him, start here.</li>
                <li><Link href="/cells" className="font-bold text-navy underline">Join a cell near you</Link> — the family becomes real in a home, not a crowd.</li>
                <li><Link href="/foundation-school" className="font-bold text-navy underline">Start Foundation School</Link> — Classes 1–7 ground you in the Word.</li>
                <li><Link href="/services" className="font-bold text-navy underline">Come this Sunday</Link> — 8AM · 30B Rumuokwuta/NTA Road. Come with expectation.</li>
              </ol>
            </div>
            <Link href="/" className="btn btn--navy mt-4 inline-flex">Back to home</Link>
          </div>
        ) : (
          <div className="card p-8">
            <div className="eyebrow">Member Portal</div>
            <h1 className="font-display font-black text-2xl mt-2">Create account</h1>
            <p className="text-sm text-muted mt-2">New accounts are activated after a quick verification by the church office — you&apos;ll be able to sign in once that&apos;s done.</p>
            <form onSubmit={submit} className="mt-6 space-y-3">
              {err && <div role="alert" className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-2 text-sm">{err}</div>}
              <input required placeholder="Full name" autoComplete="name" value={s.name} onChange={e => setS({ ...s, name: e.target.value })} className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm" />
              <input required placeholder="Email" type="email" autoComplete="email" value={s.email} onChange={e => setS({ ...s, email: e.target.value })} className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm" />
              <input placeholder="Phone / WhatsApp" inputMode="tel" autoComplete="tel" value={s.phone} onChange={e => setS({ ...s, phone: e.target.value })} className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm" />
              <input required placeholder="Password" type="password" autoComplete="new-password" value={s.password} onChange={e => setS({ ...s, password: e.target.value })} className="w-full rounded-xl border border-black/10 px-4 py-3 text-sm" />
              <button disabled={loading} className="btn btn--navy w-full justify-center">
                {loading ? 'Creating…' : 'Create Account'}
              </button>
            </form>
            <div className="mt-4 text-sm text-center">
              Have an account? <Link href="/login" className="text-navy underline">Sign in</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
