'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type Result = { valid: boolean; reason?: string; name?: string; programme?: string; weighted?: number; completedAt?: string; issuer?: string }

export default function VerifyCertificatePage() {
  const [no, setNo] = useState('')
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<Result | null>(null)

  const lookup = async (value: string) => {
    setBusy(true); setRes(null)
    try {
      const r = await fetch('/api/foundation/certificate/verify?no=' + encodeURIComponent(value.trim()))
      const j = await r.json()
      setRes(j)
    } catch { setRes({ valid: false, reason: 'Lookup failed — please retry.' }) }
    setBusy(false)
  }

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get('no')
    if (initial) { setNo(initial); lookup(initial) }
  }, [])

  return (
    <section className="section">
      <div className="container-cc max-w-2xl">
        <div className="card p-6">
          <div className="eyebrow">Foundation School · Certificate verification</div>
          <h1 className="font-display font-black text-2xl mt-2">Verify a Foundation School certificate</h1>
          <p className="text-sm text-muted mt-2 leading-6">
            Enter the certificate number printed on a Foundation School completion certificate
            (format <strong>CC3FS-YYYY-ID</strong>) to confirm it was issued by this church.
          </p>
          <form
            className="mt-4 flex flex-col sm:flex-row gap-2"
            onSubmit={e => { e.preventDefault(); if (no.trim()) lookup(no) }}
          >
            <input
              value={no}
              onChange={e => setNo(e.target.value)}
              placeholder="CC3FS-2026-2U4"
              aria-label="Certificate number"
              className="flex-1 rounded-xl border border-black/10 px-4 py-3 text-sm uppercase tracking-wide"
            />
            <button disabled={busy || !no.trim()} className="btn btn--navy justify-center disabled:opacity-50">
              {busy ? 'Checking…' : 'Verify'}
            </button>
          </form>

          {res && (
            <div className={`mt-5 rounded-xl border p-5 text-sm ${res.valid ? 'border-emerald-300 bg-emerald-50' : 'border-amber-300 bg-amber-50'}`}>
              {res.valid ? (
                <div>
                  <div className="flex items-center gap-2 font-bold text-emerald-800 text-base">
                    <span className="h-8 w-8 grid place-items-center rounded-full bg-emerald-600 text-white">✓</span>
                    Verified — genuinely issued
                  </div>
                  <dl className="mt-3 space-y-1.5 text-slate-700">
                    <div><dt className="inline font-semibold">Graduate: </dt><dd className="inline">{res.name}</dd></div>
                    <div><dt className="inline font-semibold">Programme: </dt><dd className="inline">{res.programme}</dd></div>
                    <div><dt className="inline font-semibold">Overall standing: </dt><dd className="inline">{res.weighted}%</dd></div>
                    <div><dt className="inline font-semibold">Completed: </dt><dd className="inline">{new Date(res.completedAt as string).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</dd></div>
                    <div><dt className="inline font-semibold">Issued by: </dt><dd className="inline">{res.issuer}</dd></div>
                  </dl>
                </div>
              ) : (
                <div className="text-amber-900 font-medium">{res.reason}</div>
              )}
            </div>
          )}

          <p className="text-xs text-muted mt-5">
            Certificates are issued to graduates who attended all seven classes, completed every
            assignment, and passed every examination — verified server-side against the student
            record. Questions? <Link href="/contact" className="underline text-navy">Contact the church office</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
