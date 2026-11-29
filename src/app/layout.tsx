import '@fontsource/plus-jakarta-sans/400.css'
import '@fontsource/plus-jakarta-sans/500.css'
import '@fontsource/plus-jakarta-sans/600.css'
import '@fontsource/plus-jakarta-sans/700.css'
import '@fontsource/plus-jakarta-sans/800.css'
import '@fontsource/plus-jakarta-sans/500-italic.css'
import '@fontsource/plus-jakarta-sans/700-italic.css'
import '@fontsource/dm-serif-display/400.css'
import '@fontsource/dm-serif-display/400-italic.css'
import type { Metadata } from 'next'
import './globals.css'
import SiteShell from '@/components/SiteShell'
import { site } from '@/lib/site'
import PwaRegister from '@/components/PwaRegister'
import AnalyticsBeacon from '@/components/AnalyticsBeacon'
import { ChurchJsonLd } from '@/components/JsonLd'

function safeBase(): string {
  const raw = (process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || 'https://cecentralchurch3.org').trim()
  try { new URL(raw); return raw } catch { return 'https://cecentralchurch3.org' }
}
const BASE = safeBase()

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`
  },
  description: site.description,
  metadataBase: new URL(BASE),
  openGraph: {
    title: site.name,
    description: site.description,
    type: 'website',
    url: BASE,
    siteName: site.name,
    images: [{ url: '/assets/images/cc3/service-congregation.webp', width: 1200, height: 630, alt: site.name }]
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.description, images: ['/assets/images/cc3/service-congregation.webp'] },
  icons: { icon: '/assets/images/loveworld-logo.png?v=2', apple: '/assets/images/loveworld-logo.png?v=2' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Church Main — Plus Jakarta Sans + DM Serif Display now self-hosted via @fontsource (see imports above) */}
        <style
          dangerouslySetInnerHTML={{
            __html: `:root{--font-display:'Plus Jakarta Sans',system-ui,sans-serif;--font-text:'Plus Jakarta Sans',system-ui,sans-serif;--font-sans:'Plus Jakarta Sans',system-ui,sans-serif}`
          }}
        />
      </head>
      <body suppressHydrationWarning>
      <PwaRegister />
      <AnalyticsBeacon />
        <ChurchJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
