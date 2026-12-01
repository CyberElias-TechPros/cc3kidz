import Link from 'next/link'
import './youth.css'
import { YouthAnnouncement } from '@/components/ministry/TeensSubNav'
import { WebGLShader } from '@/components/effects/WebGLShader'
import VerseLine from '@/components/VerseLine'
import AnnouncementBar from '@/components/AnnouncementBar'
import YouthHeroSlider from '@/components/YouthHeroSlider'
import ChurchSlider, { type ChurchSlide } from '@/components/ChurchSlider'
import { getTodayDevotional } from '@/lib/rhapsody/store'
import PlatformCard from '@/components/PlatformCard'
import { platformsFor } from '@/data/loveworld-platforms'
import { announcements } from '@/lib/site'

export const metadata = {
  alternates: { canonical: '/youth' }, title: 'CE Central Church 3 Youth — Made for Purpose • PH Zone 3' }

/* Authentic Christ Embassy Youth photos (Nigeria — zonal & national events) */
const youthHeroSlides: ChurchSlide[] = [
  { src: '/assets/images/cc3/youth/youth-arena-crusade.webp', alt: 'Youth crusade night — packed arena worship at a Christ Embassy event in Nigeria', caption: 'Crusade night — packed arena' },
  { src: '/assets/images/cc3/youth/youth-zone3-auditorium.jpg', alt: 'Sunday service congregation — Christ Embassy Port Harcourt Zone 3 auditorium', caption: 'Sunday service — PH Zone 3 auditorium' },
  { src: '/assets/images/cc3/youth/youth-iclc-worship.jpg', alt: 'Youth worship with hands raised — ICLC Exhibition, Christ Embassy Port Harcourt Zone 3', caption: 'Worship without limits — ICLC Zone 3' },
]

const youthMomentSlides: ChurchSlide[] = [
  { src: '/assets/images/cc3/youth/youth-arena-crusade.webp', alt: 'Arena crusade — thousands of young believers', caption: 'Arena nights — faith on another level', sub: 'Christ Embassy youth crusade, Nigeria' },
  { src: '/assets/images/cc3/youth/youth-convention.jpg', alt: 'Youth convention crowd — Christ Embassy Nigeria', caption: 'Convention — a generation for more', sub: 'Christ Embassy national youth gathering' },
  { src: '/assets/images/cc3/youth/youth-iclc-worship.jpg', alt: 'Worship — hands raised at ICLC Port Harcourt Zone 3', caption: 'Worship — ICLC Exhibition', sub: 'Christ Embassy Port Harcourt Zone 3' },
  { src: '/assets/images/cc3/youth/youth-city-serve.jpg', alt: 'City Serve — Rhapsody and missionary outreach in the community', caption: 'City Serve — taking the Word to our world', sub: 'Rhapsody & missionary outreach' },
  { src: '/assets/images/cc3/youth/youth-community.jpg', alt: 'Community groups — church family gathered midweek', caption: 'Community — real people, real faith', sub: 'Midweek groups & cell family' },
  { src: '/assets/images/cc3/youth/youth-zone3-tent.jpg', alt: 'Zonal HQ auditorium — Jessy & Jenny Street, Peter Odili Road, Port Harcourt', caption: 'Zonal HQ — Peter Odili Road', sub: 'Jessy & Jenny Street, Port Harcourt Zone 3' },
]

/* LoveWorld platforms for youth — leadership & outreach hub (G.Y.L.F. featured first) */
const youthPlatformItems = [...platformsFor('youth')].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))

export default function YouthPage() {
  const todayWord = getTodayDevotional('adults')
  return (
    <div className="youth-scope">
      {/* ===== SWISS CINEMATIC HERO — Midnight Navy full-bleed ===== */}
      <section className="youth-swiss-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <WebGLShader className="absolute inset-0" intensity={1} opacity={0.12} />
        <YouthHeroSlider slides={youthHeroSlides} interval={6000} />
        <div className="youth-swiss-hero__overlay" />
        <div className="container-cc youth-swiss-hero__inner">
          <div className="youth-swiss-hero__left">
            <div className="youth-swiss-kicker">CC3 YOUTH CHURCH</div>
            <h1 className="youth-swiss-title">
              <span>Made for</span>
              <span className="gold">Purpose.</span>
            </h1>
            <p className="youth-swiss-sub">A generation discovering Jesus, living with purpose<br />and making an impact — in our city and beyond.</p>
            <div className="youth-swiss-cta">
              <Link href={todayWord ? `/youth/rhapsody/${todayWord.slug}` : '/youth/rhapsody'} className="btn-gold">READ TODAY&apos;S RHAPSODY →</Link>
              <Link href="/youth/community" className="btn-ghost">◎ JOIN A COMMUNITY</Link>
            </div>
            <div style={{ marginTop: '.7rem', fontSize: 'var(--text-xs)', fontWeight: 700 }}>
              <Link href="/salvation" style={{ color: 'var(--gold, #C6A04A)', textDecoration: 'underline', textUnderlineOffset: 3 }}>New life in Christ — begin here →</Link>
            </div>
            <div className="youth-swiss-meta">
              <div><b>REAL PEOPLE</b><br /><span>REAL FAITH</span></div>
              <div><b>BOLD PURPOSE</b><br /><span>BRIGHTER TOMORROWS</span></div>
              <div><b>A GENERATION</b><br /><span>FOR MORE</span></div>
            </div>
          </div>
          <div className="youth-swiss-hero__right" aria-hidden>
            <div className="youth-swiss-rail">
              <span>JESUS</span><span>PEOPLE</span><span>PURPOSE</span><span>OUR CITY</span><span>AND BEYOND</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TODAY'S WORD — Rhapsody leads the homepage ===== */}
      <section className="section bg-white" style={{ paddingTop: '1.4rem', paddingBottom: '0.8rem' }}>
        <div className="container-cc">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(420px,100%),1fr))', gap: '.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.9rem', padding: '1rem 1.1rem', background: '#F7F6F2', borderRadius: '14px', borderLeft: '4px solid var(--gold, #C6A04A)' }}>
              <div style={{ minWidth: 0 }}>
                <div className="youth-swiss-eyebrow" style={{ fontSize: 'var(--text-2xs)' }}>Today&apos;s Word — Rhapsody {todayWord?.date ?? ''}</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--ce-navy, #0E1B33)', marginTop: '.2rem' }}>{todayWord?.title}</div>
                <div style={{ fontSize: 'var(--text-xs)', color: '#475569', marginTop: '.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '58ch' }}>{todayWord?.scriptureReference} — “{todayWord?.scripture?.slice(0, 120)}…”</div>
              </div>
              <Link href={todayWord ? `/youth/rhapsody/${todayWord.slug}` : '/youth/rhapsody'} className="btn" style={{ marginLeft: 'auto', background: 'var(--ce-navy, #0E1B33)', color: '#fff', borderRadius: '999px', padding: '.55rem .95rem', fontSize: 'var(--text-xs)', flexShrink: 0 }}>Read today →</Link>
            </div>
            <Link href="/foundation-school" style={{ display: 'flex', alignItems: 'center', gap: '.9rem', padding: '1rem 1.1rem', background: '#F7F6F2', borderRadius: '14px', borderLeft: '4px solid var(--ce-navy, #0E1B33)', textDecoration: 'none' }}>
              <div style={{ minWidth: 0 }}>
                <div className="youth-swiss-eyebrow" style={{ fontSize: 'var(--text-2xs)' }}>Grounded in the Word</div>
                <div style={{ fontSize: 'var(--text-md)', fontWeight: 800, color: 'var(--ce-navy, #0E1B33)', marginTop: '.2rem' }}>Foundation School — Classes 1–7</div>
                <div style={{ fontSize: 'var(--text-xs)', color: '#475569', marginTop: '.15rem' }}>The ordained pathway for every new creation — study online, track your standing, graduate.</div>
              </div>
              <span className="btn" style={{ marginLeft: 'auto', background: 'var(--gold, #C6A04A)', color: 'var(--ce-navy, #0E1B33)', borderRadius: '999px', padding: '.55rem .95rem', fontSize: 'var(--text-xs)', flexShrink: 0 }}>Enroll →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== OUR HEART — More Than a Church. A Movement. ===== */}
      <section className="section bg-white" style={{ padding: '2.2rem 0' }}>
        <div className="container-cc youth-swiss-heart">
          <div className="youth-swiss-heart__img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/cc3/youth/youth-convention.jpg" alt="Youth convention crowd — Christ Embassy Nigeria" loading="lazy" decoding="async" />
            <div className="caption">
              <div className="text-xs font-black">SAME<br />PEOPLE<br />A BRIGHTER<br />TOMORROW<br /><span style={{ color: 'var(--gold)' }}>CC3</span></div>
            </div>
          </div>
          <div className="youth-swiss-heart__copy">
            <div className="eyebrow">01 — OUR HEART</div>
            <h3>More Than a Church.<br /><span className="gold">A Movement.</span></h3>
            <VerseLine quote="Let no man despise thy youth: but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity." reference="1 Timothy 4:12" />
            <p>CC3 exists to see a generation know Jesus, live with purpose and bring hope to the world. We&apos;re a community of young adults (20–35) learning to follow, grow and make a difference together.</p>
            <Link href="/youth/about" className="link">OUR STORY <span>→</span></Link>
          </div>
          <div className="youth-swiss-heart__values">
            {[
              { t: 'DEEPER WITH JESUS', d: 'Real faith for real life.', icon: '†' },
              { t: 'STRONGER TOGETHER', d: 'Authentic community.', icon: '◐' },
              { t: 'GREATER IMPACT', d: 'A generation that serves.', icon: '▦' },
            ].map(v => (
              <div key={v.t} className="val">
                <div className="icon">{v.icon}</div>
                <div>
                  <div className="t">{v.t}</div>
                  <div className="d">{v.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Global announcement — moved down from above-navbar to here (2 sections after hero) */}
      <AnnouncementBar items={announcements as any} />
      <YouthAnnouncement />

      {/* ===== UPCOMING EVENTS — Swiss grid — moved 2 sections after hero for cleaner hero → heart flow */}
      <section className="section youth-swiss-events">
        <div className="container-cc">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="youth-swiss-eyebrow">02 — UPCOMING EVENTS</div>
              <h2 className="youth-swiss-h2">Come Together.<br /><span className="gold">Go Further.</span></h2>
            </div>
            <Link href="/youth/events" className="hidden sm:inline-flex text-xs font-bold border border-black/10 rounded-full px-4 py-2 bg-white">VIEW ALL EVENTS →</Link>
          </div>
          <div className="mt-6 grid gap-4 youth-swiss-event-grid">
            {[
              { m: 'MONTHLY', d: 'FRI', t: 'CC3 Night', sub: 'WORSHIP • WORD • COMMUNITY', img: '/assets/images/cc3/youth/youth-choir.jpg', alt: 'Youth worship choir leading CC3 Night' },
              { m: 'WEEKLY', d: 'SUN', t: 'Community Groups', sub: 'REAL CONVERSATIONS • REAL CHANGE', img: '/assets/images/cc3/youth/youth-community.jpg', alt: 'Youth community group gathered midweek' },
              { m: 'QUARTERLY', d: 'SAT', t: 'City Serve', sub: 'LOVE OUR CITY • MAKE A DIFFERENCE', img: '/assets/images/cc3/youth/youth-city-serve.jpg', alt: 'Youth City Serve outreach in the community' },
            ].map(e => (
              <Link key={e.t} href="/youth/events" className="youth-swiss-event" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                <div className="youth-swiss-event__img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.img} alt={e.alt} loading="lazy" />
                </div>
                <div className="youth-swiss-event__body">
                  <div className="date">
                    <span className="m">{e.m}</span>
                    <span className="d">{e.d}</span>
                  </div>
                  <div className="meta">
                    <div className="t">{e.t}</div>
                    <div className="sub">{e.sub}</div>
                  </div>
                  <span className="arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== IN PICTURES — authentic youth moments slider ===== */}
      <section className="section bg-white" style={{ padding: '2.2rem 0' }}>
        <div className="container-cc">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="youth-swiss-eyebrow">03 — IN PICTURES</div>
              <h2 className="youth-swiss-h2">Youth Church.<br /><span className="gold">In Pictures.</span></h2>
            </div>
            <span className="hidden sm:inline text-xs text-black/60">Real people. Real faith. Real impact.</span>
          </div>
          <div className="youth-swiss-moments" style={{ marginTop: '1.2rem' }}>
            <ChurchSlider slides={youthMomentSlides} eagerFirst interval={4800} />
          </div>
        </div>
      </section>

      {/* ===== LOVEWORLD YOUTH PLATFORMS — leadership & outreach ===== */}
      <section className="section" style={{ background: '#F7F6F2', padding: '2.2rem 0' }}>
        <div className="container-cc">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="youth-swiss-eyebrow">04 — LOVEWORLD PLATFORMS</div>
              <h2 className="youth-swiss-h2">Lead. Reach.<br /><span className="gold">Rise Higher.</span></h2>
            </div>
            <span className="hidden sm:inline text-xs text-black/60">Official platforms — opens in a new tab ↗</span>
          </div>
          <div style={{ marginTop: '1.2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: '0.7rem' }}>
            {youthPlatformItems.map(p => (
              <PlatformCard key={p.id} p={p} />
            ))}
          </div>
          <div style={{ marginTop: '.9rem', display: 'flex', justifyContent: 'space-between', gap: '.8rem', flexWrap: 'wrap', alignItems: 'center', background: '#fff', border: '1px solid rgba(14,27,51,.08)', borderRadius: '14px', padding: '.8rem 1rem' }}>
            <span style={{ fontSize: 'var(--text-sm)', color: '#33415C' }}>Real lives, real outreach — every soul reached has a story. Read what God is doing, and share yours.</span>
            <Link href="/testimonies#submit" className="btn" style={{ background: '#fff', border: '1.5px solid #0E1B33', borderRadius: '999px', fontSize: 'var(--text-xs)' }}>Share a testimony →</Link>
          </div>
        </div>
      </section>

      {/* ===== PATHWAYS — Creators Connect & Graduate Network ===== */}
      <section className="section" style={{ background: '#fff', padding: '2rem 0' }}>
        <div className="container-cc">
          <div className="youth-swiss-eyebrow">05 — YOUR NEXT STEP</div>
          <h2 className="youth-swiss-h2" style={{ fontSize: 'clamp(1.6rem,3vw,2.1rem)' }}>Two pathways for<br /><span className="gold">gifted &amp; growing</span> young adults.</h2>
          <div style={{ marginTop: '1.2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(280px,100%),1fr))', gap: '0.7rem' }}>
            <Link href="/youth/creators-connect" className="youth-swiss-event" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <div className="youth-swiss-event__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/images/platforms/creators-connect.jpg" alt="Creators Connect — creative and digital tracks" loading="lazy" />
              </div>
              <div className="youth-swiss-event__body">
                <div className="date"><span className="m">CREATE</span><span className="d">🎬</span></div>
                <div className="meta"><div className="t">Creators Connect</div><div className="sub">DESIGN • FILM • MUSIC • TECH — YOUR GIFT IS MINISTRY</div></div>
                <span className="arrow">→</span>
              </div>
            </Link>
            <Link href="/youth/graduate-network" className="youth-swiss-event" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <div className="youth-swiss-event__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/images/platforms/graduate-network.jpg" alt="LoveWorld Graduate Network — mentorship after campus" loading="lazy" />
              </div>
              <div className="youth-swiss-event__body">
                <div className="date"><span className="m">GROW</span><span className="d">🎓</span></div>
                <div className="meta"><div className="t">Graduate Network</div><div className="sub">MENTORSHIP • CAREER PURPOSE • GLOBAL IMPACT</div></div>
                <span className="arrow">→</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== VISIT ===== */}
      <section className="section" style={{ background: 'var(--navy)', color: '#fff', padding: '2rem 0' }}>
        <div className="container-cc flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black">Find your community — 20 to 35 · Led by Brother Kelvin</h3>
            <VerseLine quote="Arise, shine; for thy light is come, and the glory of the LORD is risen upon thee." reference="Isaiah 60:1" tone="light" />
            <p className="text-sm text-white/70">30B Rumuokwuta / NTA Road • Sunday Service + midweek cells · Youth Leader: Brother Kelvin</p>
          </div>
          <div className="flex gap-2">
            <Link href="/youth/connect" className="rounded-full bg-[#C6A04A] text-[#0E1B33] px-5 py-2.5 text-sm font-black">Plan a Visit →</Link>
            <Link href="/youth/rise" className="rounded-full border border-white/20 text-white px-5 py-2.5 text-sm font-bold">YOU R.I.S.E.</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
