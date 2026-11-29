import FloatingHelpButton from '@/components/FloatingHelpButton'

export default function YouthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* P0 fix: youth.css specifies 'DM Serif Display' but it was never loaded —
          every editorial headline silently rendered in Georgia. Load it (runtime link,
          same pattern as kids layout; next/font/google is unavailable in this sandbox). */}
      {/* DM Serif Display self-hosted via @fontsource (root layout imports) */}
      <main>{children}</main>
      <FloatingHelpButton />
    </>
  )
}
