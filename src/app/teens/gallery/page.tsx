import Link from 'next/link'

const PHOTOS = [
  { src: '/assets/images/cc3/teens/teens-fire-conference.jpg', title: 'Teens Fire Conference', caption: 'Raise the altar. Catch the fire — a teens altar moment.' },
  { src: '/assets/images/cc3/teens/teens-iclc-worship.jpg', title: 'ICLC Worship — PH Zone 3', caption: 'Worship at the International Cell Leaders Conference, Port Harcourt Zone 3.' },
  { src: '/assets/images/cc3/teens/teens-award-celebration.jpg', title: 'Teens Church of the Year', caption: 'Celebrating every worker and every soul won — award day joy.' },
  { src: '/assets/images/cc3/teens/teens-group.jpg', title: 'Teens Church Family', caption: 'One family in the Word — CE CC3 Teens.' },
  { src: '/assets/images/cc3/teens/teens-outreach.jpg', title: 'TeeVo Club Outreach', caption: 'Taking TeeVo to schools — sharing the Word with friends.' },
  { src: '/assets/images/cc3/teens/teens-tap.jpg', title: 'TAP — Teens Alumni Platform', caption: 'Teens with a plan — purpose, platforms and prayer.' },
  { src: '/assets/images/cc3/teens/teens-itplc.jpg', title: 'ITPLC', caption: 'International Teens & Youth Pastors Leadership Conference — raised for leadership.' },
  { src: '/assets/images/cc3/teens/teens-wonders-banner.jpg', title: 'Wonders Youth Camp', caption: 'Camp Wonders — fun, faith and friendship.' },
]

export const metadata = {
  alternates: { canonical: '/teens/gallery' }, title: 'Teens Gallery — CE Central Church 3 Teens' }

export default function Page() {
  return (
    <div className="min-h-screen bg-haze">
      <section className="bg-[#172B76] text-white">
        <div className="container-cc py-10">
          <div className="text-xs font-bold tracking-[0.2em] uppercase text-white/60">CE CC3 Teens · In Pictures</div>
          <h1 className="font-display font-extrabold text-3xl mt-2">Teens Gallery</h1>
          <p className="mt-2 text-white/80 max-w-2xl text-sm leading-6">
            Real moments from our teens — altars, conferences, outreaches, camps and celebrations. Every face here is a story of a teen growing in God&apos;s Word.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <Link href="/teens" className="btn bg-white/10 border border-white/20 text-white !py-2">← Teens Home</Link>
            <Link href="/teens/events" className="btn bg-white/10 border border-white/20 text-white !py-2">Upcoming Events</Link>
          </div>
        </div>
      </section>

      <section className="container-cc py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PHOTOS.map((p) => (
            <figure key={p.src} className="card overflow-hidden group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.title} loading="lazy" className="w-full h-56 object-cover" />
              <figcaption className="p-4">
                <div className="font-display font-extrabold text-navy text-[0.95rem]">{p.title}</div>
                <p className="text-xs text-muted mt-1 leading-5">{p.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="text-center text-xs text-muted mt-8">
          Want your teens moment featured? Send photos with consent to the teens desk via{' '}
          <Link href="/teens/connect" className="underline text-navy font-semibold">Connect</Link>. No teen&apos;s personal details are ever published (photography policy:{' '}
          <Link href="/teens/parents" className="underline text-navy font-semibold">Parents&apos; guide</Link>).
        </p>
      </section>
    </div>
  )
}
