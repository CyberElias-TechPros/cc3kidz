'use client'
import { useEffect, useRef, useState } from 'react'

const SLIDES = [
  {
    src: '/assets/images/leaders/pastor-chris-oyakhilome.jpg',
    alt: 'Pastor Chris Oyakhilome — President, LoveWorld Inc.',
    name: 'Pastor Chris Oyakhilome',
    title: 'President, LoveWorld Inc.',
  },
  {
    src: '/assets/images/leaders/pastor-linda-okocha.webp',
    alt: 'Pastor Linda Okocha — Zonal Director, Port Harcourt Zone 3',
    name: 'Pastor Linda Okocha',
    title: 'Zonal Director, PH Zone 3',
  },
  {
    src: '/assets/images/leaders/pastor-kelson-onoriode.jpg',
    alt: 'Pastor Kelson Onoriode — Pastor, Christ Embassy Central Church 3',
    name: 'Pastor Kelson Onoriode',
    title: 'Pastor, CE Central Church 3',
  },
]

export default function HeroSlider() {
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const touchX = useRef<number | null>(null)

  // obey the hand: touch swipe + arrow keys change slides
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 40) setIdx(i => dx < 0 ? (i + 1) % SLIDES.length : (i - 1 + SLIDES.length) % SLIDES.length)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); setIdx(i => (i - 1 + SLIDES.length) % SLIDES.length) }
    if (e.key === 'ArrowRight') { e.preventDefault(); setIdx(i => (i + 1) % SLIDES.length) }
  }

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (paused || reduced || document.hidden) return
    const t = setInterval(() => setIdx(i => (i + 1) % SLIDES.length), 5000)
    const onVis = () => { if (!document.hidden) setIdx(i => (i + 1) % SLIDES.length) }
    document.addEventListener('visibilitychange', onVis)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', onVis) }
  }, [paused, reduced, idx])

  return (
    <div
      className="kl-hero__slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={onKeyDown}
      tabIndex={0}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Pastors of LoveWorld"
    >
      <div className="flex gap-2 justify-center">
        <button type="button" onClick={() => setIdx(i => (i - 1 + SLIDES.length) % SLIDES.length)} aria-label="Previous pastor" className="rounded-full border border-black/10 bg-white/80 h-8 w-8 grid place-items-center hover:bg-white">‹</button>
        <button type="button" onClick={() => setIdx(i => (i + 1) % SLIDES.length)} aria-label="Next pastor" className="rounded-full border border-black/10 bg-white/80 h-8 w-8 grid place-items-center hover:bg-white">›</button>
      </div>
      {SLIDES.map((s, i) => (
        <div
          key={s.src}
          className={`kl-hero__slide ${i === idx ? 'is-active' : ''}`}
          aria-hidden={i !== idx}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={s.alt} referrerPolicy="no-referrer" style={{ objectPosition: 'top center' }} />
          <div className="kl-hero__slide-caption">
            <div className="kl-hero__slide-name">{s.name}</div>
            <div className="kl-hero__slide-title">{s.title}</div>
          </div>
        </div>
      ))}
      <div className="kl-hero__dots" role="tablist" aria-label="Select pastor">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === idx}
            aria-label={`Go to ${SLIDES[i].name}`}
            className={`kl-hero__dot ${i === idx ? 'is-active' : ''}`}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </div>
  )
}
