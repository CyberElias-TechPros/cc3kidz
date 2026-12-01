import Link from 'next/link'
import Image from 'next/image'
import './teens.css'
import { TeensAnnouncement } from '@/components/ministry/TeensSubNav'
import { WebGLShader } from '@/components/effects/WebGLShader'
import AnnouncementBar from '@/components/AnnouncementBar'
import ChurchSlider, { type ChurchSlide } from '@/components/ChurchSlider'
import { getTodayDevotional } from '@/lib/rhapsody/store'
import PlatformStrip from '@/components/PlatformStrip'
import VerseLine from '@/components/VerseLine'
import { platformsFor } from '@/data/loveworld-platforms'
import { announcements, serviceTimes } from '@/lib/site'

export const metadata = {
  alternates: { canonical: '/teens' }, title: 'CE Central Church 3 Teens — Christ Embassy Teens Church • PH Zone 3' }

/* Authentic Christ Embassy Teens Ministry photos (Nigeria — zonal & national events) */
const teensHeroSlides: ChurchSlide[] = [
  { src: '/assets/images/cc3/teens/teens-iclc-worship.jpg', alt: 'Teens worship with hands raised — ICLC Exhibition, Christ Embassy Port Harcourt Zone 3', caption: 'Teens worship — Port Harcourt Zone 3', sub: 'ICLC Exhibition — thousands of teens lifting hands to Jesus' },
  { src: '/assets/images/cc3/teens/teens-fire-conference.jpg', alt: 'Teens Easter Eve Fire Conference — Christ Embassy Teens on stage podiums', caption: 'Teens Fire Conference', sub: 'Word, fire & fun — teens taking the mic' },
  { src: '/assets/images/cc3/teens/teens-award-celebration.jpg', alt: 'Teens Church of the Year award celebration — Christ Embassy Teens Nigeria', caption: 'Celebrating excellence', sub: 'Teens Church of the Year — Christ Embassy Nigeria' },
  { src: '/assets/images/cc3/teens/teens-group.jpg', alt: 'Teens Church pod — Christ Embassy teens in matching shirts', caption: 'Your squad in Christ', sub: 'Cells, clubs & community — no junior Holy Ghost' },
]

const teensMomentSlides: ChurchSlide[] = [
  { src: '/assets/images/cc3/teens/teens-fire-conference.jpg', alt: 'Teens Easter Eve Fire Conference stage', caption: 'Fire Conference — teens on the mic', sub: 'Christ Embassy Teens Conference' },
  { src: '/assets/images/cc3/teens/teens-award-celebration.jpg', alt: 'Award night celebration — teens running to the stage', caption: 'Award night — joy unspeakable', sub: 'Recognizing excellence in Teens Ministry' },
  { src: '/assets/images/cc3/teens/teens-iclc-worship.jpg', alt: 'Teens hands raised in worship — ICLC Port Harcourt Zone 3', caption: 'Worship without limits', sub: 'ICLC Exhibition — Christ Embassy Port Harcourt Zone 3' },
  { src: '/assets/images/cc3/teens/teens-itplc.jpg', alt: 'ITPLC — International Teens Pastors & Leaders Conference', caption: 'ITPLC — leaders&rsquo; conference', sub: 'International Teens Pastors & Leaders Conference — in your city' },
  { src: '/assets/images/cc3/teens/teens-outreach.jpg', alt: 'TeeVo Club school outreach — teens in yellow shirts with banners', caption: 'TeeVo Club — school invasion', sub: 'Teens Impact — reaching every teenager' },
  { src: '/assets/images/cc3/teens/teens-tap.jpg', alt: 'LoveWorld Teens Ministry — Teens Advance Partners (TAP) promo', caption: 'TAP — Teens Advance Partners', sub: 'Partnering for the advancement of LW Teens Ministry' },
]

/* LoveWorld platforms for teens — strip after In Pictures */
const teensPlatformItems = platformsFor('teens').filter(p => p.id !== 'affirmation-train')

export default function TeensPage() {
  const todayWord = getTodayDevotional('teens')
  return (
    <div className="teens-scope">
      {/* HERO — Christ Embassy: LoveWorld Teens, effect change */}
      <section className="lw-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <WebGLShader className="absolute inset-0" intensity={0.6} opacity={0.1} />
        <div className="container-cc lw-hero__inner" style={{ position: 'relative' }}>
          <div>
            <span className="lw-kicker"><i /> LoveWorld Teens • Christ Embassy • CC3 Group • PH Zone 3</span>
            <h1 className="lw-title">EQUIPPED<br />TO <span className="gold">EFFECT</span><br />CHANGE.</h1>
            <p className="lw-sub">
              LoveWorld Teens Ministry — the vibrant teens church of Christ Embassy (Believers&apos; Loveworld).
              For teenagers 13–19: authentic worship, relevant Word, thriving community, mentorship &amp; fun —
              raising a generation who take the Gospel to their world.
            </p>
            <div style={{ marginTop: '1rem', fontSize: 'var(--text-sm)', fontWeight: 700, letterSpacing: '.02em', color: 'var(--ce-gold, #C6A04A)' }}>
              TODAY&apos;S TEEVO — <Link href={todayWord ? `/teens/rhapsody/${todayWord.slug}` : '/teens/rhapsody'} style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: 3 }}>{todayWord?.title} →</Link>
            </div>
            <div className="lw-cta">
              <Link href={todayWord ? `/teens/rhapsody/${todayWord.slug}` : '/teens/rhapsody'} className="btn-lw btn-gold">Read today&apos;s TeeVo →</Link>
              <Link href="/salvation" className="btn-lw" style={{ background: 'transparent', border: '1.5px solid var(--ce-gold)', color: 'var(--ce-gold)' }}>New Life in Christ</Link>
            </div>
            <div className="lw-proof">
              <Image src="/assets/images/leaders/pastor-chris-oyakhilome.jpg" alt="Pastor Chris Oyakhilome — President, Loveworld Inc." width={28} height={28} />
              <span><b>TeeVo</b> by Pastor Chris Oyakhilome DSC DSC DD • President — Loveworld Inc.</span>
            </div>
            <div style={{ marginTop: '0.8rem', display: 'flex', gap: '.4rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.14)', padding: '.32rem .55rem', borderRadius: 999, color: '#fff' }}>{serviceTimes.teens.pill1}</span>
              <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.14)', padding: '.32rem .55rem', borderRadius: 999, color: '#fff' }}>{serviceTimes.teens.pill2}</span>
              <span style={{ fontSize: 'var(--text-2xs)', fontWeight: 800, letterSpacing: '.08em', textTransform: 'uppercase', background: 'var(--ce-gold)', color: 'var(--ce-navy)', padding: '.32rem .55rem', borderRadius: 999 }}>{serviceTimes.teens.pill3}</span>
            </div>
          </div>

            <div className="lw-photoWrap">
              <div className="lw-photo">
                <ChurchSlider slides={teensHeroSlides} className="church-slider--fill" eagerFirst interval={5000} />
                <div className="lw-float">
                  <b>Today&apos;s teen,<br />tomorrow&apos;s impact.</b>
                  <p>You&apos;re not ordinary — you&apos;re set apart to effect change.</p>
                </div>
                <div className="lw-badge">✦</div>
              </div>
            <div className="lw-trust">
              <div><b>In Christ <span>—</span> Excellence & Purpose</b><div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>Foundation School • Cell Ministry • Global Youth Leaders&apos; Forum</div></div>
              <span>★ ★ ★</span>
            </div>
          </div>
        </div>
      </section>

      {/* TODAY'S WORD — TeeVo edition leads the homepage */}
      <section className="section bg-white" style={{ paddingTop: '1.2rem', paddingBottom: '0.6rem' }}>
        <div className="container-cc">
          <div className="lw-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '.9rem', padding: '.9rem 1rem', borderLeft: '4px solid var(--ce-gold, #C6A04A)' }}>
            <span className="lw-card__icon" style={{ background: 'var(--ce-gold, #C6A04A)', color: 'var(--ce-navy)', fontSize: 'var(--text-md)' }} aria-hidden="true">✦</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 'var(--text-2xs)', fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: '#7a5c00' }}>Today&apos;s Word — TeeVo {todayWord?.date ?? ''}</div>
              <div style={{ fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ce-navy)', marginTop: '.15rem' }}>{todayWord?.title}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginTop: '.15rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '62ch' }}>{todayWord?.scriptureReference} — “{todayWord?.scripture?.slice(0, 110)}…”</div>
            </div>
            <Link href={todayWord ? `/teens/rhapsody/${todayWord.slug}` : '/teens/rhapsody'} className="btn-lw btn-gold" style={{ marginLeft: 'auto', padding: '.55rem .9rem', fontSize: 'var(--text-xs)', flexShrink: 0 }}>Read today →</Link>
          </div>
        </div>
      </section>

      {/* WHAT WE DO — 4 pillars from Christ Embassy Teens offer */}
      <section className="section bg-white" style={{ paddingTop: '1.6rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <span className="lw-pill">What we offer — Christ Embassy Teens Church</span>
          <h2 className="lw-h2">Authentic. Relevant. <span className="gold">Thriving.</span></h2>
          <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-base)', marginTop: '.4rem', maxWidth: '60ch' }}>
            In Teens LoveWorld, every week is contemporary worship, Rhapsody (TeeVo) devotion, offering &amp; the Word — plus mentorship for real life.
          </p>

          <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '.8rem' }} className="lw-pillars">
            {[
              { t: 'Authentic Worship', d: 'Electrifying praise led by our teens choir — faith-building, Spirit-filled, Christ Embassy sound.', icon: '♪', a: 'var(--ce-gold)' },
              { t: 'Relevant Teaching', d: 'Bible truth for today: identity, purpose, divine health & spiritual effectiveness via TeeVo.', icon: '📖', a: 'var(--ce-navy)' },
              { t: 'Thriving Community', d: 'Cells, TeeVo Clubs in schools & small groups — no junior Holy Ghost. Real talk, real faith.', icon: '◉', a: 'var(--ce-teal)' },
              { t: 'Mentorship & Fun', d: 'Youth pastors & leaders walk with you — plus events, outreaches & campus influence.', icon: '★', a: 'var(--ce-violet)' },
            ].map(c => (
              <article key={c.t} className="lw-card">
                <div className="lw-card__icon" style={{ background: c.a }} aria-hidden="true">{c.icon}</div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <Link href="/teens/activities" className="lw-link">Learn more <i>→</i></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEEVO DAILY — cornerstone Christ Embassy teens product */}
      <section className="section" style={{ background: '#F8FAFF', paddingTop: '1.2rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <div className="lw-teevo">
            <div>
              <span className="lw-teevo__badge">Rhapsody TeeVo • Pastor Chris Oyakhilome • 8,300+ languages</span>
              <h3>TeeVo Daily — your Word for today</h3>
              <p>Designed to inspire teenagers with answers from God&apos;s Word. We link to the official TeeVo — we do not republish Pastor Chris&apos;s devotional; visit the source.</p>
              <div style={{ display: 'flex', gap: '.5rem', marginTop: '.7rem', flexWrap: 'wrap' }}>
                <a href="https://www.teevotogo.org/" target="_blank" rel="noreferrer" className="btn-lw btn-gold" style={{ padding: '.6rem .9rem', fontSize: 'var(--text-sm)' }}>Read TeeVo →</a>
                <Link href="/teens/word" className="btn-lw btn-ghost" style={{ borderColor: 'rgba(255,255,255,.2)', padding: '.6rem .9rem', fontSize: 'var(--text-sm)' }}>TeeVo Centre</Link>
              </div>
              <div style={{ marginTop: '.6rem', fontSize: 'var(--text-xs)', opacity: .8 }}>TeeVo Club: teen-led outreach in secondary schools — leader + assistant + executives, guided by your Pastor.</div>
            </div>
            <div className="lw-teevo__art">
              
              <img src="/assets/images/cc3/teens/teens-tap.jpg" alt="LoveWorld Teens Ministry — Teens Advance Partners" loading="lazy" decoding="async" />
              <div className="lw-teevo__caption">
                <b>Wonders Conference</b> — annual Teens Rhapsody Wonders: miracles, Word &amp; joy. <a href="https://www.teevotogo.org/trwc/" target="_blank" rel="noreferrer" style={{ color: 'var(--ce-navy)', fontWeight: 800, textDecoration: 'underline' }}>teevotogo.org</a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '.8rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '.6rem' }}>
            <Link href="https://www.teevotogo.org/teevo-club/" target="_blank" rel="noreferrer" className="lw-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '.6rem', padding: '.7rem .8rem' }}>
              <span className="lw-card__icon" style={{ background: 'var(--ce-teal)' }} aria-hidden="true">◉</span>
              <div><b style={{ fontSize: 'var(--text-sm)', color: 'var(--ce-navy)' }}>Start a TeeVo Club</b><div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>In your school — reach every teenager</div></div>
              <span style={{ marginLeft: 'auto', fontWeight: 900 }}>→</span>
            </Link>
            <Link href="/teens/resources" className="lw-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '.6rem', padding: '.7rem .8rem' }}>
              <span className="lw-card__icon" style={{ background: 'var(--ce-gold)' }} aria-hidden="true">♦</span>
              <div><b style={{ fontSize: 'var(--text-sm)', color: 'var(--ce-navy)' }}>Teens Bible (TeeVo Bible)</b><div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>Study help, engaging design for young minds</div></div>
              <span style={{ marginLeft: 'auto', fontWeight: 900 }}>→</span>
            </Link>
            <Link href="/teens/gifts" className="lw-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '.6rem', padding: '.7rem .8rem' }}>
              <span className="lw-card__icon" style={{ background: 'var(--ce-violet)' }} aria-hidden="true">✦</span>
              <div><b style={{ fontSize: 'var(--text-sm)', color: 'var(--ce-navy)' }}>Foundation School (6 weeks)</b><div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>New Creation • Holy Spirit • Cell Ministry • Graduation</div></div>
              <span style={{ marginLeft: 'auto', fontWeight: 900 }}>→</span>
            </Link>
            <a href="https://affirmation-train.org" target="_blank" rel="noreferrer" className="lw-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '.6rem', padding: '.7rem .8rem' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/platforms/affirmation-train.jpg" alt="Affirmation Train" width={36} height={36} loading="lazy" style={{ width: 36, height: 36, borderRadius: 10, objectFit: 'cover', border: '1px solid rgba(14,27,51,.08)', flexShrink: 0 }} />
              <div><b style={{ fontSize: 'var(--text-sm)', color: 'var(--ce-navy)' }}>Affirmation Train</b><div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>Daily affirmations — say what God says about you</div></div>
              <span style={{ marginLeft: 'auto', fontWeight: 900 }}>↗</span>
            </a>
          </div>
        </div>
      </section>
      {/* Global announcement — moved down from above-navbar to here (2-3 sections after hero) */}
      <AnnouncementBar items={announcements as any} />
      <TeensAnnouncement />

      {/* UPCOMING — moved 2-3 sections after hero for cleaner hero → value flow */}
      <section className="section bg-white" style={{ paddingTop: '1.2rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '.8rem', flexWrap: 'wrap', alignItems: 'end' }}>
            <div>
              <span className="lw-pill" style={{ color: 'var(--ce-coral-ink)', background: 'rgba(255,122,89,.08)', borderColor: 'rgba(255,122,89,.18)' }}>Upcoming • Global • Zonal</span>
              <h2 className="lw-h2" style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)' }}>Gather. Grow. <span className="gold">Go.</span></h2>
              <VerseLine quote="Behold, how good and how pleasant it is for brethren to dwell together in unity!" reference="Psalm 133:1" />
            </div>
            <Link href="/teens/events" className="btn-lw" style={{ background: '#fff', border: '1px solid rgba(14,27,51,.08)', color: 'var(--ce-navy)', fontSize: 'var(--text-xs)' }}>All events →</Link>
          </div>

          <div style={{ marginTop: '.8rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '.7rem' }}>
            {[
              { cat: 'Global • Pastor Chris', t: 'Global Communion Service', d: 'First Sunday of every month — millions connected. Healing, Word & impartation.', img: '/assets/images/cc3/youth/youth-zone3-auditorium.jpg', href: '/pastors' },
              { cat: 'Wonders • Annual', t: 'Rhapsody TeeVo Wonders', d: 'Day of miracles, music & Word — 2,000+ teens. Register via teevotogo.org.', img: '/assets/images/cc3/teens/teens-wonders-banner.jpg', href: 'https://www.teevotogo.org/trwc/' },
              { cat: 'Youth • Zonal', t: 'Teens Fire Conference', d: 'Youth Fellowship, campus invasion & GYLF — equipping global leaders.', img: '/assets/images/cc3/teens/teens-fire-conference.jpg', href: '/teens/events' },
            ].map(e => (
              <article key={e.t} className="lw-event">
                <div className="lw-event__img">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={e.img} alt={e.t} loading="lazy" decoding="async" /></div>
                <div className="lw-event__body">
                  <div className="lw-event__meta">{e.cat}</div>
                  <div className="lw-event__title">{e.t}</div>
                  <div className="lw-event__sub">{e.d}</div>
                  <a href={e.href} target={e.href.startsWith('http') ? '_blank' : undefined} rel={e.href.startsWith('http') ? 'noreferrer' : undefined} className="lw-event__cta">Details →</a>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: '.6rem', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', textAlign: 'center' }}>Services: {serviceTimes.teens.line} • Teens Church meets in its dedicated hall during both services.</div>

          {/* in pictures — one visual story inside the gather section */}
          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', gap: '.8rem', flexWrap: 'wrap', alignItems: 'end' }}>
            <div>
              <span className="lw-pill">In pictures • Christ Embassy Teens</span>
              <h2 className="lw-h2" style={{ fontSize: 'clamp(1.4rem,3vw,1.9rem)' }}>Teens Church — <span className="gold">in pictures.</span></h2>
            </div>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)' }}>Real teens. Real fire. Real Word — LoveWorld Teens Ministry.</span>
          </div>
          <div className="lw-moments" style={{ marginTop: '.8rem' }}>
            <ChurchSlider slides={teensMomentSlides} eagerFirst interval={4800} />
          </div>
        </div>
      </section>

      {/* GROW — Foundation School: every teen grounded before youth church */}
      <section className="section bg-white" style={{ paddingTop: '1.2rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <Link href="/foundation-school" className="lw-card" style={{ flexDirection: 'row', alignItems: 'center', gap: '.9rem', padding: '.9rem 1rem', borderLeft: '4px solid var(--ce-violet)', textDecoration: 'none' }}>
            <span className="lw-card__icon" style={{ background: 'var(--ce-violet)', color: '#fff', fontSize: 'var(--text-md)' }} aria-hidden="true">✦</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 'var(--text-2xs)', fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', color: '#7a5c00' }}>Grow — Foundation School · Classes 1–7</div>
              <div style={{ fontSize: 'var(--text-base)', fontWeight: 800, color: 'var(--ce-navy, #0E1B33)', marginTop: '.15rem' }}>The ordained pathway for every new creation — study online, track your standing, graduate.</div>
            </div>
            <span className="btn-lw btn-gold" style={{ marginLeft: 'auto', padding: '.55rem .9rem', fontSize: 'var(--text-xs)', flexShrink: 0 }}>Enroll →</span>
          </Link>
        </div>
      </section>

      {/* LOVEWORLD TEENS PLATFORMS — TAP, ITPLC, ministry hub */}
      <section className="section" style={{ background: '#F8FAFF', paddingTop: '1.2rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <PlatformStrip
            title="LoveWorld Teens platforms — beyond Sunday"
            sub="Partner, lead, and connect with the global teens ministry of Believers' LoveWorld. Official platforms — open in a new tab."
            items={teensPlatformItems}
            columns="repeat(auto-fit,minmax(220px,1fr))"
          />
        </div>
      </section>

      {/* CELLS / CLUBS — Christ Embassy cell ministry */}
      <section className="section" style={{ background: '#EAF0F7', paddingTop: '1.2rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <div className="lw-clubs">
            <div>
              <span className="lw-pill">Cell Ministry • Groups Engine</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--ce-navy)', fontSize: '1.15rem', marginTop: '.4rem' }}>No junior Holy Ghost — real cells, real impact.</h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-muted)', marginTop: '.3rem', lineHeight: 1.6 }}>
                Christ Embassy cell ministry drives everything: 3+ months committed members are trained as cell leaders, fostering evangelism &amp; discipleship under pastoral supervision. Teens: your cell is your family.
              </p>
              <div className="lw-clubs__list">
                {['Rumuokwuta Cell', 'TeeVo Club — CSS Port Harcourt', 'Girls Cell', 'Music/Drama', 'Prayer Team'].map(x => <span key={x} className="lw-chip">{x}</span>)}
              </div>
              <Link href="/cells" className="btn-lw" style={{ marginTop: '.7rem', fontSize: 'var(--text-xs)', background: 'var(--ce-teal)', color: 'var(--ce-navy)' }}>Find a cell →</Link>
            </div>
            <div style={{ borderRadius: 16, overflow: 'hidden', background: '#fff', border: '1px solid rgba(14,27,51,.06)', padding: '.6rem' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/cc3/teens/teens-group.jpg" alt="Teens small group — Christ Embassy Teens" loading="lazy" decoding="async" style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 12 }} />
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', marginTop: '.4rem', textAlign: 'center' }}>Ask Guest Services on Sunday — host will walk you to Teens Church (Dallas model, adapted for CC3).</div>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT / PARENTS TRUST */}
      <section className="section bg-white" style={{ paddingTop: '1rem', paddingBottom: '1.2rem' }}>
        <div className="container-cc">
          <div className="lw-final">
            <div>
              <h3>Welcome, Parents — we take Teens seriously</h3>
              <p>Supervised, pastoral oversight, transparent. Teens Church runs during the Sunday 8AM service and the Wednesday 6PM midweek — same building, dedicated teens hall, vetted leaders.</p>
            </div>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              <Link href="/teens/church" className="btn-lw btn-gold">Join Teens Church →</Link>
              <Link href="/salvation" className="btn-lw" style={{ background: 'transparent', border: '1.5px solid var(--ce-gold)', color: 'var(--ce-gold)' }}>New Life in Christ</Link>
              <Link href="/teens/parents" className="btn-lw" style={{ background: '#fff', color: 'var(--ce-navy)' }}>Parents &amp; safeguarding →</Link>
            </div>
            <div style={{ marginTop: '.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: 'var(--text-xs)' }}>
              <Link href="/teens/connect" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: 3 }}>Talk to youth pastor</Link>
              <Link href="/teens/about" style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: 3 }}>About Teens Ministry</Link>
            </div>
          </div>
          <div style={{ marginTop: '.6rem', fontSize: 'var(--text-xs)', color: 'var(--ink-muted)', textAlign: 'center' }}>
            Christ Embassy is Believers&apos; LoveWorld Incorporated — Pastor Chris Oyakhilome, President. CC3 Group is PH Zone 3 under Zonal Pastor Linda Okocha. Source: Christ Embassy “Our Church” &amp; LoveWorld Networks ministry arms.
          </div>
        </div>
      </section>
    </div>
  )
}
