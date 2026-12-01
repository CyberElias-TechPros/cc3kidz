'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

type NavChild = { label: string; href: string; page: string }
type NavItem = { label: string; href?: string; page?: string; children?: NavChild[] }

const NAV: NavItem[] = [
  { label: 'Home', href: '/kids' },
  { label: 'About Us', href: '/kids/about' },
  { label: 'Learn', children: [
    { label: 'Kiddies Rhapsody', href: '/kids/rhapsody' },
    { label: 'Bible Lessons', href: '/kids/lessons' },
    { label: 'Quiz Arena', href: '/kids/quiz' },
  ] as NavChild[] },
  { label: 'Fun', children: [
    { label: 'Kids Corner', href: '/kids/kids-corner' },
    { label: 'Gallery', href: '/kids/gallery' },
  ] as NavChild[] },
  { label: 'Events', href: '/kids/events' },
  { label: 'Contact', href: '/kids/contact' },
]

// Mobile menu: grouped sections; numbering runs continuously across all items
const MOBILE_SECTIONS: { heading?: string; items: NavChild[] }[] = [
  { items: [
    { label: 'Home', href: '/kids', page: '/kids' },
    { label: 'About Us', href: '/kids/about', page: '/kids/about' },
  ] },
  { heading: 'Learn', items: [
    { label: 'Kiddies Rhapsody', href: '/kids/rhapsody', page: '/kids/rhapsody' },
    { label: 'Bible Lessons', href: '/kids/lessons', page: '/kids/lessons' },
    { label: 'Quiz Arena', href: '/kids/quiz', page: '/kids/quiz' },
  ] },
  { heading: 'Fun', items: [
    { label: 'Kids Corner', href: '/kids/kids-corner', page: '/kids/kids-corner' },
    { label: 'Gallery', href: '/kids/gallery', page: '/kids/gallery' },
  ] },
  { items: [
    { label: 'Events', href: '/kids/events', page: '/kids/events' },
    { label: 'Contact', href: '/kids/contact', page: '/kids/contact' },
  ] },
  { heading: 'More', items: [
    { label: 'Our Classes', href: '/kids/classes', page: '/kids/classes' },
    { label: "Parents' Corner", href: '/kids/parents', page: '/kids/parents' },
    { label: 'Resources', href: '/kids/resources', page: '/kids/resources' },
    { label: 'Teens →', href: '/teens', page: '/teens' },
    { label: 'Youth →', href: '/youth', page: '/youth' },
  ] },
]

export default function KidsNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])
  const isActive = (href: string) => pathname === href || (href !== '/kids' && pathname?.startsWith(href))

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header ${open ? 'is-scrolled' : ''}`} id="site-header">
        <div className="container">
          <div className="nav-shell">
            <Link className="brand" href="/kids" aria-label="CE Central Church 3 Ministry of Children's Affairs — home">
              <img className="brand__mark" src="/kids/assets/images/logo.webp" alt="Ministry of Children's Affairs" width={80} height={62} style={{ height: 54, width: 'auto', objectFit: 'contain' }} />
              <span className="brand__text">
                <span className="brand__name">CE Central Church 3 Children&apos;s Church</span>
                <span className="brand__sub">Ministry of Children&apos;s Affairs · PH Zone 3</span>
              </span>
            </Link>
            <nav className="nav-links" aria-label="Main navigation">
              {NAV.map((item) => {
                if (item.children?.length) {
                  const groupActive = item.children.some(c => isActive(c.href))
                  return (
                    <details
                      key={`${pathname}-${item.label}`}
                      className="nav-drop"
                      onKeyDown={(e) => { if (e.key === 'Escape') e.currentTarget.open = false }}
                    >
                      <summary className={groupActive ? 'is-active' : ''} aria-current={groupActive ? 'page' : undefined}>
                        {item.label} <span aria-hidden="true" className="text-[10px]">▾</span>
                      </summary>
                      <div className="nav-drop-panel">
                        {item.children.map(c => (
                          <Link key={c.href} href={c.href} className={isActive(c.href) ? 'is-active' : ''} aria-current={isActive(c.href) ? 'page' : undefined}>
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  )
                }
                return (
                  <Link key={item.href} href={item.href!} className={isActive(item.href!) ? 'is-active' : ''} aria-current={isActive(item.href!) ? 'page' : undefined}>
                    {item.label}
                  </Link>
                )
              })}
            </nav>
            <div className="nav-actions">
              <Link className="icon-btn" href="/" aria-label="Back to Central Church 3 main site" title="Main Church"><svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M15 18l-6-6 6-6" /></svg></Link>
              <Link className="icon-btn" href="/search" aria-label="Search"><svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={11} cy={11} r={7} /><path d="m20 20-3-3" /></svg></Link>
              <Link className="btn btn--primary btn--sm nav-cta" href="/kids/contact">Join Us</Link>
              <button className="nav-toggle" type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
                <svg className="i-menu" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ display: open ? 'none' : 'block' }}><path d="M4 6h16M4 12h16M4 18h16" /></svg>
                <svg className="i-close" width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} style={{ display: open ? 'block' : 'none' }}><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="mobile-menu__links">
          {(() => {
            let n = 0
            return MOBILE_SECTIONS.map((section, si) => (
              <div key={`section-${si}`}>
                {section.heading && <div className="mobile-menu__heading">{section.heading}</div>}
                {section.items.map((item) => {
                  n += 1
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={isActive(item.href) ? 'is-active' : ''}>
                      <span>{item.label}</span><span className="num">{String(n).padStart(2, '0')}</span>
                    </Link>
                  )
                })}
              </div>
            ))
          })()}
        </nav>
        <div className="mobile-menu__foot">
          <Link className="btn btn--primary btn--lg" href="/kids/contact" onClick={() => setOpen(false)}>Plan Your Visit</Link>
          <p className="mobile-menu__note">Sundays · during the main service · Port Harcourt</p>
        </div>
      </div>
    </>
  )
}
