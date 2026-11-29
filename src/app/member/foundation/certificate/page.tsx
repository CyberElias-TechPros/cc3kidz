'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'

type Cert = { number: string; name: string; weighted: number; examPct: number; attendancePct: number; assignmentPct: number; completedAt: string; programme: string; issuer: string }

export default function FoundationCertificate() {
  const [cert, setCert] = useState<Cert | null>(null)
  const [detail, setDetail] = useState<any>(null)
  const [err, setErr] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/foundation/certificate')
      .then(r => r.json())
      .then(j => {
        if (j.ok) setCert(j.certificate)
        else { setErr(j.error || 'Not eligible yet'); setDetail(j.detail || null) }
      })
      .catch(() => setErr('Could not verify eligibility'))
      .finally(() => setLoading(false))
  }, [])

  const print = () => window.print()

  if (loading) return <div className="card p-6 text-sm text-muted">Verifying graduation eligibility…</div>

  if (!cert) {
    return (
      <div className="card p-6 max-w-xl">
        <h1 className="font-display font-extrabold text-xl">Certificate not yet available</h1>
        <p className="text-sm text-muted mt-2 leading-6">{err}. Complete all 7 classes — attendance (30%), assignments (30%) — and pass every examination with at least 50% (40%).</p>
        {detail && <div className="mt-3 grid grid-cols-3 gap-2 text-xs text-center">{detail.attendancePct != null && <div className="rounded-lg bg-black/5 p-2">Attendance {detail.attendancePct}%</div>}{detail.assignmentPct != null && <div className="rounded-lg bg-black/5 p-2">Assignments {detail.assignmentPct}%</div>}{detail.examPct != null && <div className="rounded-lg bg-black/5 p-2">Exam avg {detail.examPct}%</div>}</div>}
        <Link href="/member/foundation" className="btn btn--navy mt-4 inline-flex">Back to my classes</Link>
      </div>
    )
  }

  const date = new Date(cert.completedAt || Date.now()).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-muted">Certificate verified against your student record — number <strong>{cert.number}</strong>. Print it, or present it at the graduation ceremony.</div>
        <button onClick={print} className="btn btn--navy">🖨 Print / Save as PDF</button>
      </div>
      <div className="certificate-sheet" role="article" aria-label="Foundation School graduation certificate">
        <div className="cert-inner">
          <div className="cert-heart" aria-hidden>
            <img src="/assets/images/loveworld-logo.png" alt="" width={84} height={84} />
          </div>
          <div className="cert-org">{cert.issuer}</div>
          <h1 className="cert-title">Certificate of Completion</h1>
          <p className="cert-sub">This certifies that</p>
          <div className="cert-name">{cert.name}</div>
          <p className="cert-body">
            has faithfully completed the <strong>{cert.programme}</strong> — attending all seven classes
            (Classes 1–7), completing all take-home assignments, and passing the final examinations
            in accordance with the Foundation School Manual, and is hereby presented as a graduate,
            equipped for a vibrant and glorious lifetime of Christian service.
          </p>
          <div className="cert-stats">
            <div><strong>{cert.attendancePct}%</strong><span>Attendance (30%)</span></div>
            <div><strong>{cert.assignmentPct}%</strong><span>Assignments (30%)</span></div>
            <div><strong>{cert.examPct}%</strong><span>Examination (40%)</span></div>
            <div><strong>{cert.weighted}%</strong><span>Overall standing</span></div>
          </div>
          <div className="cert-foot">
            <div className="cert-sig">
              <div className="cert-line" />
              <div>Pastor Kelson Onoriode</div>
              <div className="cert-role">Group Pastor, CC3 Group Family</div>
            </div>
            <div className="cert-meta">
              <div>Certificate No. <strong>{cert.number}</strong></div>
              <div>Completed {date}</div>
              <div className="cert-verse">“Study to shew thyself approved unto God…” — 2 Timothy 2:15</div>
            </div>
          </div>
        </div>
      </div>
      <style jsx global>{`
        .certificate-sheet {
          background: #fffdf6;
          border: 2px solid #0e1b33;
          border-radius: 4px;
          padding: 6px;
        }
        .cert-inner {
          border: 1px solid #c6a04a;
          outline: 1px solid #c6a04a;
          outline-offset: -7px;
          padding: 40px 44px;
          text-align: center;
          color: #0e1b33;
        }
        .cert-org { font-size: 0.72rem; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase; color: #6f5315; }
        .cert-title { font-family: var(--font-display), serif; font-size: 2.4rem; font-weight: 900; margin-top: 10px; line-height: 1; }
        .cert-sub { margin-top: 18px; font-size: 0.9rem; letter-spacing: 0.06em; text-transform: uppercase; color: #5b6b80; }
        .cert-name {
          font-family: var(--font-display), serif;
          font-size: 2.6rem;
          font-weight: 900;
          color: #6f5315;
          margin: 10px auto 0;
          padding-bottom: 8px;
          border-bottom: 2px solid #c6a04a;
          display: table;
          padding-left: 30px; padding-right: 30px;
        }
        .cert-body { max-width: 640px; margin: 22px auto 0; font-size: 0.92rem; line-height: 1.75; color: #33415c; }
        .cert-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; max-width: 560px; margin: 26px auto 0; }
        .cert-stats div { border: 1px solid rgba(198,160,74,0.5); border-radius: 10px; padding: 10px 6px; }
        .cert-stats strong { display: block; font-family: var(--font-display), serif; font-size: 1.3rem; color: #0e1b33; }
        .cert-stats span { font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.08em; color: #5b6b80; }
        .cert-foot { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 44px; gap: 20px; text-align: left; }
        .cert-line { width: 190px; border-bottom: 1px solid #0e1b33; margin-bottom: 6px; }
        .cert-sig div { font-size: 0.8rem; font-weight: 700; }
        .cert-sig .cert-role, .cert-meta div { font-weight: 400; font-size: 0.7rem; color: #5b6b80; }
        .cert-meta { text-align: right; line-height: 1.8; }
        .cert-verse { font-style: italic; color: #6f5315 !important; }
        @media print {
          .no-print { display: none !important; }
          body { background: #fff; }
          .certificate-sheet { border: none; }
          .cert-inner { outline-offset: -6px; }
        }
        @media (max-width: 640px) {
          .cert-inner { padding: 26px 18px; }
          .cert-title { font-size: 1.6rem; }
          .cert-name { font-size: 1.6rem; }
          .cert-foot { flex-direction: column; align-items: center; }
          .cert-meta { text-align: center; }
          .cert-stats { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>
    </div>
  )
}
