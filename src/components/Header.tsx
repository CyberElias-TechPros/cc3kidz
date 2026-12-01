'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { site, type NavItem } from '@/lib/site'

const churches = [
  { href: '/', label: 'Main Church', short: 'Main', sub: 'Central Church 3' },
  { href: '/kids', label: 'Children Church', short: 'Children', sub: 'Ages 4–12' },
  { href: '/teens', label: 'Teens Church', short: 'Teens', sub: 'Ages 13–19' },
  { href: '/youth', label: 'Youth Church', short: 'Youth', sub: 'Ages 20–35' },
]

const teensNav: NavItem[] = [
  { href: '/teens', label: 'Home' },
  { href: '/teens/about', label: 'About' },
  { href: '/teens/church', label: 'Teens Church' },
  { label: 'The Word', children: [
    { href: '/teens/rhapsody', label: 'TeeVo Daily' },
    { href: '/teens/word', label: 'Word Centre' },
  ] },
  { label: 'Church Life', children: [
    { href: '/teens/activities', label: 'Ministry' },
    { href: '/teens/events', label: 'Events' },
  ] },
  { label: 'Media', children: [
    { href: '/teens/gallery', label: 'Gallery' },
    { href: '/teens/resources', label: 'Media & Resources' },
  ] },
  { href: '/teens/parents', label: 'Parents' },
  { href: '/teens/connect', label: 'Contact' },
]

const youthNav: NavItem[] = [
  { href: '/youth', label: 'Home' },
  { href: '/youth/about', label: 'About' },
  { href: '/youth/church', label: 'Youth Church' },
  { label: 'The Word', children: [
    { href: '/youth/rhapsody', label: 'Rhapsody Daily' },
    { href: '/youth/word', label: 'Word & Spirit' },
  ] },
  { label: 'Church Life', children: [
    { href: '/youth/rise', label: 'Outreach' },
    { href: '/youth/events', label: 'Events' },
  ] },
  { label: 'Belong', children: [
    { href: '/youth/growth', label: 'Growth' },
    { href: '/youth/community', label: 'Community' },
    { href: '/youth/creators-connect', label: 'Creators Connect' },
    { href: '/youth/graduate-network', label: 'Graduate Network' },
  ] },
  { href: '/youth/media', label: 'Media' },
  { href: '/youth/connect', label: 'Contact' },
]

function getChurch(pathname: string | null) {
  if (!pathname) return '/'
  if (pathname === '/teens' || pathname.startsWith('/teens/')) return '/teens'
  if (pathname === '/youth' || pathname.startsWith('/youth/')) return '/youth'
  if (pathname === '/kids' || pathname.startsWith('/kids/')) return '/kids'
  return '/'
}

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [me, setMe] = useState<{ name: string; role: string } | null>(null)

  useEffect(() => {
    let alive = true
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => { if (alive && j?.user) setMe({ name: j.user.name, role: j.user.role }) })
      .catch(() => {})
    return () => { alive = false }
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // Escape closes the drawer; lock body scroll while it is open
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const current = getChurch(pathname)
  const isTeens = current === '/teens'
  const isYouth = current === '/youth'
  const isContextual = isTeens || isYouth

  const navItems = isTeens ? teensNav : isYouth ? youthNav : site.nav
  const otherChurches = churches.filter(c => c.href !== current)

  // branding — per user: CE Central Church 3 Youth / Teens (no ages)
  const brand = isTeens
    ? {
        logo: '/assets/images/loveworld-teens-youth.webp',
        title: 'CE Central Church 3 Teens',
        sub: 'Teens & Youth Ministry · PH Zone 3',
        sub2: 'Giving your life a meaning',
        href: '/teens',
        alt: 'LoveWorld Teens & Youth Ministry',
      }
    : isYouth
    ? {
        logo: '/assets/images/loveworld-teens-youth.webp',
        title: 'CE Central Church 3 Youth',
        sub: 'Teens & Youth Ministry · PH Zone 3',
        sub2: 'Giving your life a meaning',
        href: '/youth',
        alt: 'LoveWorld Teens & Youth Ministry',
      }
    : {
        logo: '/assets/images/loveworld-logo.webp?v=3',
        title: 'Central Church 3',
        sub: 'Port Harcourt · Zone 3',
        sub2: 'Giving your life a meaning',
        href: '/',
        alt: 'Christ Embassy LoveWorld',
      }

  return (
    <header
      className={`sticky top-0 z-40 border-b transition ${
        scrolled ? 'bg-white/95 backdrop-blur-xl border-black/5 shadow-sm' : 'bg-white border-transparent'
      }`}
    >
      <div className="container-cc flex items-center justify-between gap-4 py-3">
        <Link href={brand.href} className="flex items-center gap-3">
          <img
            src={brand.logo}
            alt={brand.alt}
            width={isContextual ? 52 : 56}
            height={isContextual ? 52 : 56}
            className="h-11 w-11 md:h-14 md:w-14 object-contain flex-shrink-0"
            style={{ filter: 'drop-shadow(0 1px 2px rgba(14,27,51,0.10))' }}
          />
          <div className="leading-tight max-w-[170px] xl:max-w-[210px]">
            <div className="brand-title font-display font-extrabold text-[0.95rem] tracking-tight text-navy">{brand.title}</div>
            <div className="brand-sub text-[0.70rem] font-semibold tracking-[0.12em] uppercase text-muted">{brand.sub}</div>
            <div className="hidden md:block text-[0.62rem] font-bold tracking-[0.14em] uppercase text-[#6f5315] leading-none mt-0.5">{brand.sub2}</div>
          </div>
        </Link>

        {/* Desktop nav — contextual; grouped items render as native <details> dropdowns
            (keyboard/touch friendly, close on Escape and on navigation via the pathname key) */}
        <nav className="hidden xl:flex flex-wrap items-center gap-x-0.5 gap-y-0.5" aria-label="Primary">
          {navItems.map(l => {
            if (l.children?.length) {
              const groupActive = l.children.some(c => pathname === c.href || pathname?.startsWith(c.href + '/'))
              return (
                <details
                  key={`${pathname}-${l.label}`}
                  className="relative"
                  onKeyDown={e => { if (e.key === 'Escape') e.currentTarget.open = false }}
                >
                  <summary
                    aria-current={groupActive ? 'page' : undefined}
                    className={`px-2.5 py-2 text-[13px] font-medium transition border-b-2 whitespace-nowrap cursor-pointer list-none [&::-webkit-details-marker]:hidden ${
                      groupActive
                        ? 'text-navy border-gold'
                        : 'text-charcoal border-transparent hover:text-navy hover:border-black/10'
                    }`}
                  >
                    {l.label} <span aria-hidden="true" className="text-[10px] align-middle">▾</span>
                  </summary>
                  <div className="absolute left-0 top-full pt-2 z-50 w-72">
                    <div className="rounded-xl border border-black/10 bg-white shadow-lg overflow-hidden">
                      {l.children.map(c => {
                        const childActive = pathname === c.href || pathname?.startsWith(c.href + '/')
                        return (
                          <Link
                            key={c.href}
                            href={c.href}
                            aria-current={childActive ? 'page' : undefined}
                            className={`flex justify-between items-center gap-2 px-4 py-2.5 text-sm hover:bg-sand transition ${childActive ? 'font-bold text-navy bg-sand/60' : 'text-charcoal'}`}
                          >
                            <span>{c.label}</span>
                            {c.note && <span className="text-[0.65rem] text-muted text-right leading-tight">{c.note}</span>}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </details>
              )
            }
            const href = l.href ?? '/'
            const isActive = href === '/teens' || href === '/youth' || href === '/'
              ? pathname === href
              : pathname === href || pathname?.startsWith(href + '/') || pathname?.startsWith(href)
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 py-2 text-[13px] font-medium transition border-b-2 whitespace-nowrap ${
                  isActive
                    ? 'text-navy border-gold'
                    : 'text-charcoal border-transparent hover:text-navy hover:border-black/10'
                }`}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>

        {/* Site-switcher pills removed from the desktop bar per request — the group doors stay
            in the footer strip and the mobile drawer quick actions */}
        <div className="hidden lg:flex items-center gap-2">
          {isTeens ? (
            <Link href="/teens/church" className="btn btn--navy !py-2">Join Teens</Link>
          ) : isYouth ? (
            <Link href="/youth/community" className="btn btn--navy !py-2">Join Youth</Link>
          ) : (
            <Link href="/new-here" className="btn btn--navy !py-2">Plan Your Visit</Link>
          )}
          {me ? (
            <Link
              href={me.role === 'admin' || me.role === 'superadmin' ? '/admin' : '/member'}
              className="btn btn--gold !py-2 !px-4 text-sm"
              title={`Signed in as ${me.name}`}
            >
              {me.role === 'admin' || me.role === 'superadmin' ? 'Admin' : 'My CC3'} ↗
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 px-4 py-2 text-sm font-bold text-navy hover:border-gold hover:bg-gold-faint transition-colors whitespace-nowrap"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
              </svg>
              Sign in
            </Link>
          )}
        </div>

        <button
          onClick={() => setOpen(v => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="xl:hidden h-10 w-10 grid place-items-center rounded-lg border border-black/10 bg-white"
        >
          <span className="space-y-1.5">
            <span className={`block h-0.5 w-5 bg-navy transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block h-0.5 w-5 bg-navy transition ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-navy transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </span>
        </button>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="xl:hidden border-t border-black/5 bg-white max-h-[calc(100vh-72px)] overflow-y-auto">
          <div className="container-cc py-4 flex flex-col gap-1">
            <div className="text-[0.62rem] font-bold tracking-[0.14em] uppercase text-muted px-1 pb-1">Menu</div>
            {navItems.map(l => {
              if (l.children?.length) {
                return (
                  <div key={`drawer-${l.label}`} className="flex flex-col gap-1">
                    <div className="text-[0.62rem] font-bold tracking-[0.14em] uppercase text-muted px-4 pt-3 pb-1">{l.label}</div>
                    {l.children.map(c => {
                      const childActive = pathname === c.href || pathname?.startsWith(c.href + '/')
                      return (
                        <Link
                          key={`drawer-${c.href}`}
                          href={c.href}
                          aria-current={childActive ? 'page' : undefined}
                          className={`ml-3 px-4 py-2.5 rounded-lg text-[0.85rem] transition ${childActive ? 'bg-navy text-white font-bold' : 'text-charcoal bg-black/[0.02] hover:bg-black/[0.05]'}`}
                        >
                          {c.label}
                          {c.note && <span className="block text-[0.62rem] text-muted">{c.note}</span>}
                        </Link>
                      )
                    })}
                  </div>
                )
              }
              const href = l.href ?? '/'
              const active = pathname === href || (href !== '/' && pathname?.startsWith(href))
              return (
                <Link
                  key={`drawer-${href}`}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-4 py-3 rounded-lg text-[0.95rem] font-medium ${
                    active ? 'bg-navy text-white' : 'bg-black/[0.03] text-charcoal'
                  }`}
                >
                  {l.label}
                </Link>
              )
            })}
            <div className="text-[0.62rem] font-bold tracking-[0.14em] uppercase text-muted px-1 pt-3 pb-1">Quick actions</div>
            <div className="flex gap-2 pt-3 border-t border-black/5 mt-2">
              {otherChurches.map(c => (
                <Link key={c.href} href={c.href} className="flex-1 btn btn--ghost justify-center text-sm">
                  {c.short}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              {isTeens ? (
                <>
                  <Link href="/teens/word" className="btn btn--ghost justify-center">TeeVo</Link>
                  <Link href="/teens/church" className="btn btn--gold justify-center">Join Teens</Link>
                </>
              ) : isYouth ? (
                <>
                  <Link href="/youth/word" className="btn btn--ghost justify-center">Word & Spirit</Link>
                  <Link href="/youth/community" className="btn btn--gold justify-center">Join Youth</Link>
                </>
              ) : (
                <>
                  <Link href="/online" className="btn btn--ghost justify-center">Watch Live</Link>
                  <Link href="/give" className="btn btn--gold justify-center">Give</Link>
                </>
              )}
              <Link href={isTeens ? '/teens/connect' : isYouth ? '/youth/connect' : '/prayer'} className="btn btn--navy col-span-2 justify-center">
                {isContextual ? 'Contact' : 'Prayer Request'}
              </Link>
              {!isContextual && (
                <Link href="/salvation" className="btn btn--ghost col-span-2 justify-center !text-gold-ink">
                  New Life in Christ
                </Link>
              )}
              {isContextual && (
                <>
                  <a href="https://ceflix.org" target="_blank" rel="noreferrer" className="btn btn--ghost col-span-2 justify-center">
                    Watch Live — CeFlix ↗
                  </a>
                  <Link href="/prayer" className="btn btn--ghost col-span-2 justify-center">
                    Prayer &amp; Counselling
                  </Link>
                </>
              )}
              {me ? (
                <Link
                  href={me.role === 'admin' || me.role === 'superadmin' ? '/admin' : '/member'}
                  className="btn btn--gold col-span-2 justify-center"
                >
                  {me.role === 'admin' || me.role === 'superadmin' ? 'Admin dashboard' : 'My CC3 dashboard'}
                </Link>
              ) : (
                <Link href="/login" className="btn btn--ghost col-span-2 justify-center">
                  Member sign in
                </Link>
              )}
            </div>
            <div className="pt-3 text-xs text-muted border-t mt-3">
              <div>{site.addressShort}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {((site as any).phones || [site.phone]).map((ph: string)=> (
                  <a key={ph} href={`tel:${ph}`} className="underline text-navy font-medium">
                    {ph}
                  </a>
                ))}
              </div>
              <div className="mt-2 flex gap-2 flex-wrap">
                {otherChurches.map(c => (
                  <Link key={c.href} href={c.href} className="font-semibold text-navy underline text-xs">
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
