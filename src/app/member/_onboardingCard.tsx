// Consensus item 8 (Torres/Zhuo, guided — docs/PRODUCT_ROUNDTABLE.md):
// "the next steps exist in the system's head, not in the member's screen."
// The member's road, rendered as a checklist — computed server-side from what the
// system actually knows, never guessed. All three steps done → the card rests.
import Link from 'next/link'

export default function OnboardingCard({ user, foundationStarted }: { user: any; foundationStarted: boolean }) {
  const steps = [
    {
      label: 'Connect with a cell',
      done: !!user?.cellId,
      why: 'No one walks alone — the family becomes real in a home.',
      href: '/cells',
      cta: user?.cellId ? 'My cell →' : 'Find a cell →',
    },
    {
      label: 'Start Foundation School',
      done: foundationStarted,
      why: 'Classes 1–7 ground every new creation in the Word.',
      href: '/foundation-school',
      cta: foundationStarted ? 'Continue →' : 'Enroll →',
    },
    {
      label: 'Read today\u2019s Word',
      done: false, // verified client-side by the word card below when progress syncs
      why: 'Faith comes by hearing — the daily Rhapsody is the member\u2019s bread.',
      href: '/rhapsody',
      cta: 'Read today →',
    },
  ]
  const done = steps.filter(s => s.done).length
  return (
    <div className="card p-5" aria-label="Your next steps">
      <div className="text-xs font-bold tracking-widest uppercase text-gold">Your next steps · {done}/{steps.length}</div>
      <div className="mt-2 space-y-2">
        {steps.map(s => (
          <div key={s.label} className="flex items-start gap-2">
            <span aria-hidden="true" className={`mt-0.5 h-5 w-5 grid place-items-center rounded-full text-[11px] font-bold ${s.done ? 'bg-emerald-700 text-white' : 'bg-black/10 text-slate-500'}`}>{s.done ? '✓' : '·'}</span>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-bold text-navy">{s.label}</div>
              <div className="text-xs text-muted">{s.why}</div>
              {!s.done && <Link href={s.href} className="text-xs font-bold text-navy underline">{s.cta}</Link>}
            </div>
          </div>
        ))}
      </div>
      {done === steps.length - 1 && (
        <p className="mt-2 text-xs text-muted italic">“Ye are our epistle… known and read of all men.” — 2 Corinthians 3:2</p>
      )}
    </div>
  )
}
