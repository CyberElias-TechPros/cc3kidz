import { site } from '@/lib/site'

/**
 * WhatsAppCta — deep-link into the church WhatsApp line with a prefilled
 * message. Uses the first published line; renders a plain anchor (no JS).
 */
export default function WhatsAppCta({ message, className = '' }: { message: string; className?: string }) {
  const digits = site.phone.replace(/[^\d]/g, '')
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-center font-bold text-white hover:bg-emerald-700 transition-colors ${className}`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91C21.94 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.5.05-.98.24-3.34-.7-2.85-1.12-4.63-4.03-4.77-4.22-.14-.19-1.12-1.5-1.12-2.85 0-1.36.7-2.02.95-2.3.24-.27.53-.34.7-.34l.5.01c.17 0 .39-.06.6.46.22.53.75 1.85.82 1.98.07.14.12.3.02.48-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.14.14-.29.3-.13.58.17.29.74 1.21 1.58 1.96 1.09.97 2 1.27 2.29 1.41.29.15.46.12.63-.07.17-.2.72-.85.91-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.48.22.55.34.07.12.07.7-.17 1.37Z" />
      </svg>
      Chat on WhatsApp
    </a>
  )
}
