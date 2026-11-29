import Link from 'next/link'
import type { Platform, PlatformAudience } from '@/data/loveworld-platforms'
import { platformsFor } from '@/data/loveworld-platforms'
import PlatformCard from '@/components/PlatformCard'

/**
 * PlatformHub — full grid section of LoveWorld platforms for a scope.
 * Static server component (zero client JS), lazy-safe, no effects.
 */
export default function PlatformHub({
  eyebrow = 'LoveWorld Platforms',
  title,
  sub,
  items,
  audience,
  max = 12,
  style,
  viewAllHref,
  viewAllLabel = 'All platforms →',
}: {
  eyebrow?: string
  title: string
  sub?: string
  items?: Platform[]
  audience?: PlatformAudience
  max?: number
  style?: React.CSSProperties
  viewAllHref?: string
  viewAllLabel?: string
}) {
  const list = (items || (audience ? platformsFor(audience) : [])).slice(0, max)
  if (list.length === 0) return null
  return (
    <section className="section" style={{ background: '#fff', borderTop: '1px solid rgba(14,27,51,0.06)', ...style }}>
      <div className="container-cc">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
          <div>
            <span style={{ fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a5c00' }}>{eyebrow}</span>
            <h2 style={{ fontFamily: 'var(--font-display),serif', fontWeight: 800, color: '#0E1B33', fontSize: '1.7rem', lineHeight: 1.1, marginTop: '0.4rem' }}>{title}</h2>
            {sub && <p style={{ color: '#64748B', fontSize: '0.88rem', marginTop: '0.4rem', maxWidth: '62ch' }}>{sub}</p>}
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.7rem', color: '#64748B' }}>Official platforms — opens in a new tab ↗</span>
            {viewAllHref && (
              <Link href={viewAllHref} style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0E1B33', borderBottom: '1.5px solid #0E1B33', paddingBottom: 2, textDecoration: 'none' }}>
                {viewAllLabel}
              </Link>
            )}
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: '0.7rem' }}>
          {list.map(p => (
            <PlatformCard key={p.id} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
