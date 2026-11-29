'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

/** Cookie-less pageview beacon (first-party). Skips admin/member portals. */
export default function AnalyticsBeacon() {
  const pathname = usePathname()
  const last = useRef<string | null>(null)

  useEffect(() => {
    if (!pathname) return
    if (pathname.startsWith('/admin') || pathname.startsWith('/member') || pathname.startsWith('/api')) return
    if (last.current === pathname) return
    last.current = pathname
    const vp = window.innerWidth < 480 ? 'sm' : window.innerWidth < 1024 ? 'md' : 'lg'
    const send = () =>
      fetch('/api/analytics/collect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: pathname, vp }),
        keepalive: true,
      }).catch(() => {})
    ;('requestIdleCallback' in window ? (window as any).requestIdleCallback : (cb: () => void) => setTimeout(cb, 400))(send)
  }, [pathname])

  return null
}

/** Conversion event helper used by forms (plan-visit, give complete, register). */
export function trackConversion(event: string) {
  fetch('/api/analytics/collect', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
    keepalive: true,
  }).catch(() => {})
}
