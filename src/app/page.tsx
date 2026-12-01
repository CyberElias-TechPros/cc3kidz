import Link from 'next/link'
import Image from 'next/image'
import './kids-layout.css'
import { site } from '@/lib/site'
import { SectionHeading } from '@/components/Section'
import VerseLine from '@/components/VerseLine'
import NewsletterForm from '@/components/forms/NewsletterForm'
import { nextServiceDate } from '@/lib/dates'
import services from '@/data/services.json'
import ministries from '@/data/ministries.json'
import events from '@/data/events.json'
import cc3Photos from '@/data/cc3Photos.json'
import HeroSlider from '@/components/HeroSlider'
import MapFacade from '@/components/MapFacade'
import { WebGLShader } from '@/components/effects/WebGLShader'
import { ScrollReveal, KineticHeading } from '@/components/effects/KineticText'
import ServiceCountdown from '@/components/ServiceCountdown'
import AnnouncementBar from '@/components/AnnouncementBar'
import PlatformHub from '@/components/PlatformHub'
import { getTodayDevotional } from '@/lib/rhapsody/store'
import { announcements } from '@/lib/site'

export default function Home() {
  const next = nextServiceDate('Sunday', '8:00 AM')
  const todayWord = getTodayDevotional('adults')
  // Local CC3 images — stable, no fbcdn expiry/broken optimizer
  const coverUrl = '/assets/images/cc3/service-congregation.webp'
  const sundayServiceUrl = '/assets/images/cc3/service-congregation.webp'
  const wordWorshipUrl = '/assets/images/cc3/service-chairs.jpg'
  const praiseUrl = '/assets/images/cc3/reachout-world.webp'
  const fellowshipUrl = '/assets/images/main-family.webp'
  const outreachUrl = '/assets/images/cc3/reachout-world.webp'
  const familyUrl = '/assets/images/main-family.webp'
  const teensUrl = '/assets/images/cc3/service-congregation.webp'

  // Bento gallery — distinct real images per card
  const galleryItems = [
    { src: praiseUrl, cap: 'Worship & Praise', href: '/gallery' },
    { src: familyUrl, cap: 'Church Family', href: '/gallery' },
    { src: outreachUrl, cap: 'Media & Outreach', href: '/gallery' },
  ]

  return (
    <>
      {/* HERO — Pastor slider: Chris → Linda → Kelson (5s) — Masterclass shader */}
      <section className="kl-hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <WebGLShader className="absolute inset-0" intensity={0.8} opacity={0.15} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(600px 400px at 80% 20%, rgba(198,160,74,0.08), transparent 60%)' }} aria-hidden />
        <div className="container-cc kl-hero__inner" style={{ position: 'relative' }}>
          <div>
            <span className="kl-hero__kicker"><i /> Port Harcourt · 30B Rumuokwuta · Sunday 8AM</span>
            <h1 className="kl-hero__title" style={{marginTop:'1.4rem'}}>
              Christ Embassy:<br/>Giving your life a meaning
            </h1>
            <p className="kl-hero__text">A LoveWorld family at Rumuokwuta — raised in the efficacious Word, led by the Spirit, manifesting the grace and glory of God in righteousness. Glory!</p>
            <p className="text-gold-ink font-extrabold tracking-[0.10em] uppercase text-[0.88rem] mt-3 italic">God&apos;s Word. His Presence. The Glorious Life.</p>
            <div className="kl-hero__cta">
              <Link href="/salvation" className="btn" style={{ background: '#C6A04A', color: '#0E1B33', fontWeight: 800, boxShadow: '4px 4px 0 #080f1f' }}>New Life in Christ</Link>
              <Link href="/new-here" className="btn btn--ghost">Experience the Word this Sunday</Link>
            </div>
            <div className="kl-hero__hairline" />
          </div>
          <div className="kl-hero__art">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* Announcement — moved after hero per request (was site-top Upcoming bar) */}
      <AnnouncementBar items={announcements as any} />

      {/* TODAY'S WORD — the day's actual Rhapsody edition leads the homepage */}
      <section className="section" style={{ background: '#fff', paddingTop: '1.2rem', paddingBottom: '0.6rem' }}>
        <div className="container-cc">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', padding: '1.1rem 1.2rem', background: '#EAF0F7', borderRadius: '18px', borderLeft: '4px solid #C6A04A' }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 'var(--text-2xs)', fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a5c00' }}>Today&apos;s Word — Rhapsody of Realities · {todayWord?.date ?? ''}</div>
              <div style={{ fontFamily: 'var(--font-display),serif', fontWeight: 800, color: '#0E1B33', fontSize: '1.25rem', marginTop: '.25rem' }}>{todayWord?.title}</div>
              <div style={{ fontSize: 'var(--text-sm)', color: '#475569', marginTop: '.2rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '62ch' }}>{todayWord?.scriptureReference} — “{todayWord?.scripture?.slice(0, 130)}…”</div>
            </div>
            <Link href={todayWord ? `/rhapsody/${todayWord.slug}` : '/rhapsody'} className="btn btn--navy" style={{ borderRadius: '999px', flexShrink: 0 }}>Read today →</Link>
          </div>
        </div>
      </section>

      {/* SERVICES — When we gather: real Sunday service image */}
      <section className="section" style={{background:'#fff', borderTop:'1px solid rgba(14,27,51,0.06)'}}>
        <div className="container-cc kl-services">
          <div className="kl-services__sticky">
            <span className="eyebrow" style={{background:'#fff',border:'1.5px solid rgba(14,27,51,0.06)',borderRadius:'999px',padding:'0.35rem 0.8rem'}}>Our Week in the Word</span>
            <h2 style={{fontFamily:'var(--font-display),serif',fontWeight:800,color:'#0E1B33',fontSize:'clamp(1.8rem,3vw,2.4rem)',lineHeight:0.95,marginTop:'0.7rem'}}>Service Times</h2>
            <VerseLine quote="For where two or three are gathered together in my name, there am I in the midst of them." reference="Matthew 18:20" />
            <p style={{color: 'var(--ink-muted)',fontSize: 'var(--text-base)',marginTop:'0.6rem',maxWidth:'32ch'}}>Appointed times to receive the Word and impartation — at Rumuokwuta or online. Come early for prevailing intercession.</p>
            <Link href="/services" style={{display:'inline-flex',marginTop:'1.2rem',fontSize: 'var(--text-sm)',fontWeight:700,color:'#0E1B33',borderBottom:'1.5px solid #0E1B33',paddingBottom:'2px',textDecoration:'none'}}>View full schedule →</Link>
            <p style={{ color: 'var(--ink-muted)', fontSize: 'var(--text-sm)', marginTop: '1rem', maxWidth: '36ch', lineHeight: 1.6 }}>We hunger for the Word and fellowship of the Spirit — raising an ever-winning, joyous people, established in righteousness. Blessed be God!</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.4rem', marginTop: '1rem', background: '#0E1B33', borderRadius: '14px', padding: '0.8rem 0.4rem', color: '#fff' }}>
              {[{ n: '6', l: 'churches · one group' }, { n: '92', l: 'vibrant cells' }, { n: '3', l: 'weekly services' }].map(st => (
                <div key={st.l} style={{ textAlign: 'center', padding: '0.2rem', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ fontFamily: 'var(--font-display),serif', fontWeight: 800, color: '#C6A04A', fontSize: '1.3rem' }}>{st.n}</div>
                  <div style={{ fontSize: '0.6rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' }}>{st.l}</div>
                </div>
              ))}
            </div>
            <div className="kl-services__image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sundayServiceUrl} alt="CC3 Sunday Service — Port Harcourt Zone 3" referrerPolicy="no-referrer" loading="lazy" decoding="async" />
            </div>
          </div>
          <div className="kl-services__list">
            {services.slice(0,4).map((s:any)=>(
              <Link key={s.id} href={`/services/${s.slug}`} className="kl-service-row" style={{textDecoration:'none'}}>
                <span className="kl-service-row__time"><i aria-hidden />{s.day} · {s.time}</span>
                <div style={{minWidth:0}}>
                  <div className="kl-service-row__title">{s.name}</div>
                  <div className="kl-service-row__desc">{s.description}</div>
                </div>
                <span className="kl-service-row__arrow">→</span>
              </Link>
            ))}
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '0.9rem' }}>
              <Link href="/new-here" className="btn btn--navy btn--stamp" style={{ fontSize: 'var(--text-sm)' }}>New here? Plan your visit →</Link>
              <Link href="/online" className="btn" style={{ background: '#fff', border: '1.5px solid #0E1B33', borderRadius: '999px', fontSize: 'var(--text-sm)' }}>Can&apos;t come? Join the stream →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* GROW — Foundation School + Cells: the grounding pathway */}
      <section className="section" style={{ background: '#F8FAFC' }}>
        <div className="container-cc">
          <div style={{ marginBottom: '1.2rem' }}>
            <SectionHeading eyebrow="Grow" title="Grounded. Established. Growing." desc="The Word must be personal — Foundation School grounds the new creation; a cell makes the family real, wherever you live." />
            <VerseLine quote="So then faith cometh by hearing, and hearing by the word of God." reference="Romans 10:17" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))', gap: '0.8rem' }}>
            <Link href="/foundation-school" className="kl-feature-card" style={{ textDecoration: 'none', display: 'block', borderLeft: '4px solid #C6A04A' }}>
              <h3 style={{ fontFamily: 'var(--font-display),serif', fontWeight: 800, color: '#0E1B33', letterSpacing: '-0.01em' }}>Foundation School — Classes 1–7</h3>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '0.4rem', lineHeight: 1.6 }}>The ordained pathway for every new creation — study online at your pace, track your standing, and graduate grounded in the Word.</p>
              <span className="btn btn--navy btn--stamp" style={{ display: 'inline-flex', marginTop: '0.8rem', fontSize: 'var(--text-sm)' }}>Enroll →</span>
            </Link>
            <Link href="/cells" className="kl-feature-card" style={{ textDecoration: 'none', display: 'block', borderLeft: '4px solid #0E1B33' }}>
              <h3 style={{ fontFamily: 'var(--font-display),serif', fontWeight: 800, color: '#0E1B33', letterSpacing: '-0.01em' }}>Join a Cell — no one walks alone</h3>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--ink-muted)', marginTop: '0.4rem', lineHeight: 1.6 }}>92 vibrant cells in 6 churches — one family in Christ. In a cell near you, the Word becomes personal: study, care and growth.</p>
              <span className="btn btn--navy btn--stamp" style={{ display: 'inline-flex', marginTop: '0.8rem', fontSize: 'var(--text-sm)' }}>Find a cell →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CURRENT & UPCOMING — service-aware: next service via live countdown */}
      <section className="section" style={{background:'#fff'}}>
        <div className="container-cc">
          <div style={{marginBottom:'1.2rem'}}>
            <ServiceCountdown />
          </div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:'1rem',flexWrap:'wrap',marginBottom:'1.2rem'}}>
            <SectionHeading eyebrow="Current & Upcoming" title="Your Week Set in Glory" desc="One current focus, then blessed appointments ahead — all for your increase." />
            <Link href="/events" className="btn btn--navy" style={{borderRadius:'999px'}}>View all events →</Link>
          </div>
          {(() => {
            const sorted = [...(events as any[])].sort((a,b)=> new Date(a.date).getTime() - new Date(b.date).getTime())
            const current = sorted[0]
            const upcoming = sorted.slice(1,4)
            return (
              <>
                {current && (
                  <Link href={`/events/${current.slug}`} style={{textDecoration:'none',display:'block',marginBottom:'1.2rem'}}>
                    <div className='kl-event-split' style={{background:'#0E1B33',border:'1.5px solid #080f1f',borderRadius:'24px',overflow:'hidden',boxShadow:'6px 6px 0 #080f1f'}}>
                      <div style={{padding:'1.6rem'}}>
                        <div style={{display:'inline-flex',gap:'0.5rem',alignItems:'center'}}>
                          <span style={{background:'#C6A04A',color:'#0E1B33',borderRadius:'999px',padding:'0.25rem 0.6rem',fontSize: 'var(--text-xs)',fontWeight:800,letterSpacing:'0.08em',textTransform:'uppercase'}}>Current</span>
                          <span style={{background:'rgba(255,255,255,0.1)',color:'#fff',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'999px',padding:'0.25rem 0.6rem',fontSize: 'var(--text-xs)',fontWeight:700}}>{current.category}</span>
                        </div>
                        <h3 style={{fontFamily:'var(--font-display),serif',fontWeight:800,color:'#fff',fontSize:'clamp(1.4rem,2.5vw,1.9rem)',lineHeight:1.05,marginTop:'0.8rem'}}>{current.title}</h3>
                        <p style={{color:'rgba(255,255,255,0.78)',fontSize: 'var(--text-base)',marginTop:'0.5rem',lineHeight:1.6}}>{current.excerpt}</p>
                        <div style={{display:'flex',gap:'0.6rem',marginTop:'0.9rem',flexWrap:'wrap',alignItems:'center'}}>
                          <span style={{background:'#fff',color:'#0E1B33',borderRadius:'999px',padding:'0.4rem 0.7rem',fontSize: 'var(--text-xs)',fontWeight:700}}>{current.date} · {current.time}</span>
                          <span style={{color:'rgba(255,255,255,0.7)',fontSize: 'var(--text-xs)'}}>{current.venue}</span>
                        </div>
                        <div style={{marginTop:'1rem'}}>
                          <span style={{display:'inline-flex',alignItems:'center',gap:'0.4rem',background:'#C6A04A',color:'#0E1B33',borderRadius:'999px',padding:'0.6rem 1rem',fontSize: 'var(--text-sm)',fontWeight:800}}>View details →</span>
                        </div>
                      </div>
                      <div style={{position:'relative',minHeight:'260px',background:'#fff'}}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={current.image} alt={current.title} referrerPolicy="no-referrer" loading="lazy" decoding="async" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}} />
                      </div>
                    </div>
                  </Link>
                )}
                <div className="kl-event-editorial">
                  {upcoming.map((e:any)=>(
                    <Link key={e.id} href={`/events/${e.slug}`} className="kl-event-row kl-event-row--withImg" style={{textDecoration:'none',color:'inherit'}}>
                      <div className="kl-event-row__date"><div className="kl-event-row__day">{e.date.slice(8,10)}</div><div className="kl-event-row__month">{e.date.slice(5,7)}/26</div></div>
                      <div className="kl-event-row__thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={e.image} alt={e.title} referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                      </div>
                      <div>
                        <div className="kl-event-row__cat">{e.category}</div>
                        <div className="kl-event-row__title">{e.title}</div>
                        <div className="kl-event-row__excerpt">{e.excerpt}</div>
                        <div className="kl-event-row__meta"><span>{e.time}</span><span>·</span><span>{e.venue}</span></div>
                      </div>
                      <span className="kl-event-row__arrow">→</span>
                    </Link>
                  ))}
                </div>
              </>
            )
          })()}
        </div>
      </section>

      {/* CONSOLIDATED — Ministries + Gallery bento: real CC3 images per card */}
      <section className="section" style={{background:'#fff', borderTop:'1px solid rgba(14,27,51,0.06)'}}>
        <div className="container-cc">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:'1rem',flexWrap:'wrap',marginBottom:'1.5rem'}}>
            <SectionHeading eyebrow="Life at CC3" title="Be Nurtured. Serve. Shine." desc="From first visit to family — take your place, function in your divine assignment, and shine ever brighter with joy, excellence and the power of the Spirit." />
            <Link href="/ministries" className="btn btn--stamp" style={{background:'#fff',border:'1.5px solid #0E1B33'}}>Directory →</Link>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(150px,100%),1fr))',gap:'0.5rem',margin:'0 0 1rem'}}>
            {[
              {l:'Plan a visit',h:'/new-here'},
              {l:'Join a cell',h:'/cells'},
              {l:'Foundation School',h:'/foundation-school'},
              {l:'New Life in Christ',h:'/salvation'},
            ].map(a=>(
              <Link key={a.l} href={a.h} style={{display:'flex',gap:'0.5rem',alignItems:'center',padding:'0.55rem 0.65rem',background:'#fff',border:'1px solid rgba(14,27,51,0.08)',borderRadius:'12px',fontSize: 'var(--text-sm)',fontWeight:600,color:'#0E1B33',textDecoration:'none'}}>
                <span style={{width:8,height:8,borderRadius:'50%',background:'#C6A04A',flexShrink:0}}/>{a.l}
              </Link>
            ))}
          </div>
          <div className="kl-bento">
            <div className="kl-bento__ministries">
              {ministries.slice(0,4).map((m:any)=>(
                <Link key={m.id} href={m.href} className="kl-class-card" style={{textDecoration:'none'}}>
                  <div className="kl-class-card__media"><Image src={m.image} alt={m.name} width={400} height={300} style={{width:'100%',height:'100%',objectFit:'cover'}} /></div>
                  <div className="kl-class-card__body">
                    <div style={{fontSize: 'var(--text-xs)',fontWeight:700,letterSpacing:'0.08em',textTransform:'uppercase',color: 'var(--ink-muted)'}}>{m.group}</div>
                    <h3>{m.name}</h3>
                    <p style={{fontSize:'0.78rem',color: 'var(--ink-muted)'}}>{m.purpose}</p>
                  </div>
                </Link>
              ))}
            </div>
            <div className="kl-bento__gallery">
              {galleryItems.map((g,i)=>(
                <Link key={i} href={g.href} className="kl-bento__gallery-item">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.src} alt={g.cap} referrerPolicy="no-referrer" loading="lazy" decoding="async" />
                  <span className="kl-bento__gallery-cap">{g.cap}</span>
                </Link>
              ))}
            </div>
          </div>
          <div style={{textAlign:'center',marginTop:'1.2rem'}}>
            <Link href="/gallery" style={{fontSize: 'var(--text-sm)',fontWeight:700,color:'#0E1B33',borderBottom:'1.5px solid #0E1B33',paddingBottom:'2px',textDecoration:'none'}}>View full gallery →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIES — light editorial */}
      <section className="section" style={{background:'#EAF0F7'}}>
        <div className="container-cc">
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',gap:'1rem',flexWrap:'wrap',marginBottom:'1.2rem'}}>
            <SectionHeading eyebrow="Testimonies" title="What God Is Doing Here" />
            <VerseLine quote="The LORD hath done great things for us; whereof we are glad." reference="Psalm 126:3" />
            <div style={{display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
              <Link href="/testimonies" className="btn btn--navy" style={{borderRadius:'999px'}}>Read all testimonies</Link>
              <Link href="/testimonies#submit" className="btn" style={{background:'#fff',border:'1.5px solid #0E1B33',borderRadius:'999px'}}>Share yours</Link>
            </div>
          </div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(260px,100%),1fr))',gap:'0.8rem'}}>
            {[
              {q:'I had struggled with back pain for two years. During prayer meeting, hands were laid on me and the pain left instantly.',w:'Sister Grace E.',c:'Healing',d:'10 Nov 2026'},
              {q:'We joined CC3 after moving to Port Harcourt with no family here. Our cell became our family within one month.',w:'The Adeyemi family',c:'New Members',d:'26 Oct 2026'},
              {q:'My daughter wrote her exams with the confessions from Teens Church. She passed with distinctions — Jesus did it.',w:'Mrs. Nkechi O.',c:'Teens & Family',d:'2 Nov 2026'},
            ].map(t=>(
              <figure key={t.w} style={{background:'#fff',border:'1px solid rgba(14,27,51,0.08)',borderRadius:'20px',padding:'1.4rem',display:'flex',flexDirection:'column',gap:'0.5rem'}}>
                <div style={{width:32,height:2,background:'#C6A04A',borderRadius:999}} />
                <blockquote style={{fontFamily:'var(--font-display),serif',fontWeight:700,fontSize:'1.02rem',lineHeight:1.35,color:'#0E1B33',marginTop:'0.4rem'}}>“{t.q}”</blockquote>
                <figcaption style={{marginTop:'auto',fontSize: 'var(--text-xs)',fontWeight:700,color: 'var(--ink-muted)'}}>{t.w} · <span style={{color:'#7a5c00'}}>{t.c}</span> · {t.d}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOVEWORLD PLATFORMS — ministry arms & resources for every member */}
      <PlatformHub
        eyebrow="LoveWorld Platforms"
        title="One Church Family — Every Platform You Need"
        sub="From the daily Rhapsody to Healing Streams, PCDL, KingsChat and ReachOut World — the official ministry platforms of Believers' LoveWorld, for your daily walk and global impact."
        audience="main"
        max={6}
        viewAllHref="/platforms"
        style={{ background: '#F8FAFC' }}
      />

      {/* PASTORS WELCOME */}
      <section className="section" style={{background:'#fff'}}>
        <div className="container-cc">
          <div className="kl-parents">
            <div>
              <span className="eyebrow" style={{background:'#fff',border:'1px solid rgba(14,27,51,0.06)',borderRadius:'999px',padding:'0.35rem 0.7rem'}}>Pastors, you&apos;re welcome</span>
              <h2 style={{fontFamily:'var(--font-display),serif',fontWeight:800,color:'#0E1B33',fontSize:'1.7rem',lineHeight:1,marginTop:'0.6rem'}}>Dear Guest, You Are Most Welcome!</h2>
              <p style={{color: 'var(--ink-muted)',fontSize: 'var(--text-base)',marginTop:'0.5rem',maxWidth:'48ch'}}>Whether your first time or returning, come with expectation — vibrant worship, prayer in the Spirit, the Word in demonstration, and a warm fellowship in love. Hallelujah!</p>
              <div style={{display:'flex',gap:'0.6rem',marginTop:'1rem',flexWrap:'wrap'}}>
                <Link href="/pastors" className="btn btn--navy btn--stamp">Meet our pastors</Link>
                <Link href="/new-here" className="btn" style={{background:'#fff',border:'1px solid #0E1B33',borderRadius:'999px'}}>Plan your visit</Link>
              </div>
            </div>
            <div className="kl-parents__note">
              <h3 style={{fontFamily:'var(--font-display),serif',fontWeight:800,color:'#0E1B33'}}>What you&apos;ll find</h3>
              <ul style={{marginTop:'0.5rem',display:'flex',flexDirection:'column',gap:'0.3rem'}}>
                {['Warm welcome at the entrance — ushers guide you to your seat.','Vibrant worship, prayer and the Word for about 3 hours on Sunday.','Children & Teens churches run during main service.','Parking off NTA Road — Opposite Patcoin, Rumuokwuta.'].map(li=>(
                  <li key={li} style={{display:'flex',gap:'0.5rem',fontSize: 'var(--text-sm)',color:'#4a3a5c',padding:'0.2rem 0'}}><span style={{color:'#C6A04A'}}>✓</span>{li}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section" style={{background:'#fff'}}>
        <div className="container-cc">
          <div className="kl-final">
            <div style={{position:'relative',zIndex:1}}>
              <span style={{background:'rgba(255,255,255,0.12)',border:'1px solid rgba(255,255,255,0.25)',color:'#fff',borderRadius:'999px',padding:'0.35rem 0.8rem',fontSize: 'var(--text-xs)',fontWeight:700}}>Plan your visit</span>
              <h2 style={{fontFamily:'var(--font-display),serif',fontWeight:800,fontSize:'clamp(1.8rem,3.5vw,2.8rem)',lineHeight:1,marginTop:'0.8rem',maxWidth:'18ch',marginInline:'auto'}}>In Christ, Your Future is Greatness — Shining Ever Brighter.</h2>
              <p style={{color:'rgba(255,255,255,0.8)',maxWidth:'52ch',margin:'0.6rem auto 0',fontSize: 'var(--text-base)'}}>Come this Sunday — come with expectation, come with family. Grow in grace, increase in glory, and take your world for Jesus! Blessed be God!</p>
              <div style={{display:'flex',gap:'0.6rem',justifyContent:'center',marginTop:'1.2rem',flexWrap:'wrap'}}>
                <Link href="/new-here" className="btn" style={{background:'#C6A04A',color:'#0E1B33',borderRadius:'999px',fontWeight:800,boxShadow:'4px 4px 0 #080f1f',padding:'0.9rem 1.4rem'}}>Plan Your Visit</Link>
                <Link href="/contact" className="btn" style={{background:'transparent',color:'#fff',border:'1.5px solid rgba(255,255,255,0.4)',borderRadius:'999px'}}>Contact us</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{background:'#fff'}}>
        <div className="container-cc kl-contact-grid">
          <div>
            <div style={{fontSize: 'var(--text-xs)',fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',color:'#7a5c00'}}>Contact & Location</div>
            <h2 style={{fontFamily:'var(--font-display),serif',fontWeight:800,color:'#0E1B33',fontSize:'1.6rem',marginTop:'0.4rem'}}>Find us in Port Harcourt</h2>
            <p style={{color: 'var(--ink-muted)',marginTop:'0.4rem',fontSize: 'var(--text-base)'}}>{site.address}</p>
            <div style={{display:'flex',gap:'0.5rem',marginTop:'0.9rem'}}>
              <Link href="/contact" className="btn btn--navy" style={{borderRadius:'999px'}}>Get directions</Link>
              <a href={`https://maps.google.com/?q=${site.lat},${site.lng}`} target="_blank" rel="noreferrer" className="btn" style={{background:'#fff',border:'1.5px solid #0E1B33',borderRadius:'999px'}}>Open in maps</a>
            </div>
          </div>
          <div style={{border:'1px solid rgba(14,27,51,0.08)',borderRadius:'16px',overflow:'hidden',height:'280px',position:'relative',boxShadow:'0 8px 24px -12px rgba(14,27,51,0.12)'}}>
            <MapFacade lat={site.lat} lng={site.lng} address={site.addressShort} />
          </div>
        </div>
      </section>

      <section className="section" style={{background:'#EAF0F7'}}>
        <div className="container-cc" style={{background:'#fff',border:'1px solid rgba(14,27,51,0.06)',borderRadius:'16px',padding:'1.5rem',display:'flex',justifyContent:'space-between',gap:'1rem',flexWrap:'wrap',alignItems:'center'}}>
          <div>
            <h3 style={{fontFamily:'var(--font-display),serif',fontWeight:800,color:'#0E1B33'}}>Stay updated — news & events</h3>
            <p style={{fontSize: 'var(--text-sm)',color: 'var(--ink-muted)',marginTop:'0.2rem'}}>Reminders for special programmes, not spam.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  )
}
