import Link from 'next/link'

export const metadata = { title: 'Offline — CE Central Church 3' }

export default function OfflinePage() {
  return (
    <div className="min-h-[70vh] grid place-items-center bg-haze">
      <div className="text-center max-w-md px-6 py-16">
        <div className="text-5xl" aria-hidden>📴</div>
        <h1 className="font-display font-extrabold text-2xl text-navy mt-4">You&apos;re offline</h1>
        <p className="text-sm text-slate-600 mt-2 leading-6">
          No internet right now. Pages you have visited before still work — including Bible lessons and devotionals you&apos;ve already opened.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 justify-center">
          <Link href="/" prefetch={false} className="btn btn--navy">Try home</Link>
          <Link href="/kids/lessons" prefetch={false} className="btn btn--ghost">Bible Lessons</Link>
          <Link href="/rhapsody" prefetch={false} className="btn btn--ghost">Devotionals</Link>
        </div>
      </div>
    </div>
  )
}
