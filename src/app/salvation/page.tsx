import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'New Life in Christ — Begin Today',
  description:
    'Begin a new life in Christ today: God’s Word on salvation, a simple prayer, and the follow-up road — Foundation School, a cell group, and God’s house. Every scripture is from the Holy Bible (KJV).',
  alternates: { canonical: '/salvation' },
}

const steps = [
  {
    n: '1',
    title: 'Come to God’s house',
    body: 'Faith grows in the family. Join us this Sunday — everyone is welcomed, no one is a stranger.',
    cta: { href: '/new-here', label: 'Plan your first visit' },
  },
  {
    n: '2',
    title: 'Enroll in Foundation School',
    body: 'The ordained pathway for every new believer to be grounded in the Word — Classes 1–7, free of charge, in weeks not years.',
    cta: { href: '/foundation-school', label: 'About Foundation School' },
  },
  {
    n: '3',
    title: 'Join a Cell Group',
    body: 'A home near you where the Word is taught, prayers are made, and no member walks alone.',
    cta: { href: '/cells', label: 'Find a cell near you' },
  },
  {
    n: '4',
    title: 'Feed on the Word daily',
    body: 'Rhapsody of Realities — God’s Word for every day — keeps the new life growing strong.',
    cta: { href: '/rhapsody', label: 'Daily devotional' },
  },
]

export default function SalvationPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-cc py-14">
          <div className="eyebrow !text-gold">The front door of the Kingdom</div>
          <h1 className="font-display font-black text-[2.6rem] leading-none mt-2">New Life in Christ</h1>
          <p className="text-slate-200 mt-4 max-w-2xl leading-7">
            God loves you, and He has made a way for you to know Him personally — beginning today,
            right where you are. This page shows you from God’s Word how to be saved, and the road
            that follows.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-cc grid lg:grid-cols-[1.15fr_0.85fr] gap-8">
          <div className="space-y-6">
            <div className="card p-6">
              <h2 className="font-display font-extrabold text-xl">What God’s Word says</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700">
                <div className="rounded-xl bg-sand p-4">
                  <p className="italic">“That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved. For with the heart man believeth unto righteousness; and with the mouth confession is made unto salvation.”</p>
                  <div className="text-xs font-bold text-[#6f5315] mt-2">Romans 10:9–10 (KJV)</div>
                </div>
                <div className="rounded-xl bg-sand p-4">
                  <p className="italic">“For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.”</p>
                  <div className="text-xs font-bold text-[#6f5315] mt-2">John 3:16 (KJV)</div>
                </div>
                <div className="rounded-xl bg-sand p-4">
                  <p className="italic">“For by grace are ye saved through faith; and that not of yourselves: it is the gift of God: not of works, lest any man should boast.”</p>
                  <div className="text-xs font-bold text-[#6f5315] mt-2">Ephesians 2:8–9 (KJV)</div>
                </div>
              </div>
              <p className="text-sm leading-7 text-slate-600 mt-4">
                Salvation is not earned — it is received. When you believe in your heart and confess
                Jesus as your Lord, you are born again: a new creation, old things passed away
                <span className="text-xs"> (2 Corinthians 5:17)</span>.
              </p>
            </div>

            <div className="card p-6">
              <h2 className="font-display font-extrabold text-xl">A prayer you can pray right now</h2>
              <p className="text-xs text-muted mt-1">Pray these words from your heart — mean them, and God receives you.</p>
              <blockquote className="mt-4 rounded-xl border-l-4 border-gold bg-gold-faint p-4 text-sm leading-7 text-slate-700">
                “O Lord God, I believe with all my heart in Jesus Christ, Your Son. I believe He died
                for me and You raised Him from the dead. I confess Jesus Christ as my Lord personal
                Saviour. Thank You, Father, for saving me — I am born again! Amen.”
              </blockquote>
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <strong>If you prayed this prayer, welcome to the family of God!</strong> Tell someone
                today — bring the good news to church with you this Sunday and let us celebrate with
                you and help you take the next steps.
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link href="/new-here" className="btn btn--navy">I prayed this — plan my visit</Link>
                <Link href="/foundation-school" className="btn btn--gold">Start Foundation School</Link>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-6">
              <h3 className="font-display font-extrabold text-lg">Your follow-up road</h3>
              <p className="text-xs text-muted mt-1">Four steps, in order — you don’t walk alone.</p>
              <div className="mt-4 space-y-3">
                {steps.map(s => (
                  <div key={s.n} className="rounded-xl border border-black/10 p-4">
                    <div className="flex items-center gap-2">
                      <span className="h-7 w-7 grid place-items-center rounded-full bg-navy text-white text-xs font-black">{s.n}</span>
                      <div className="font-bold text-navy text-sm">{s.title}</div>
                    </div>
                    <p className="text-xs text-muted mt-2 leading-5">{s.body}</p>
                    <Link href={s.cta.href} className="text-xs font-bold text-navy underline mt-2 inline-block">{s.cta.label} →</Link>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-6">
              <h3 className="font-display font-extrabold text-lg">Questions?</h3>
              <p className="text-sm text-muted mt-2 leading-6">
                Speak with a pastor — call <a href="tel:+2349058628386" className="text-navy font-semibold underline">+234 905 862 8386</a> or
                send a message and someone will reach out to you personally.
              </p>
              <Link href="/contact" className="btn btn--ghost mt-3">Contact the church</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
