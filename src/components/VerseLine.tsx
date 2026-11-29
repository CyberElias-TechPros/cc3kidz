// The Word made visible — a small scripture line set in the display serif.
// Not decoration: the visitor reads the Bible incidentally while browsing.
// All quotations are KJV, quoted honestly and in full sentence.
export default function VerseLine({ quote, reference, tone = 'dark' }: { quote: string; reference: string; tone?: 'dark' | 'light' }) {
  return (
    <p
      style={{
        fontFamily: 'var(--font-display), serif',
        fontStyle: 'italic',
        fontSize: '0.88rem',
        lineHeight: 1.5,
        marginTop: '0.45rem',
        color: tone === 'light' ? 'rgba(255,255,255,0.82)' : '#5b6b80',
      }}
    >
      “{quote}” — <span style={{ fontWeight: 700, fontStyle: 'normal', color: tone === 'light' ? '#C6A04A' : '#7a5c00' }}>{reference}</span>
    </p>
  )
}
