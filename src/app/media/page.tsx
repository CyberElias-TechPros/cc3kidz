import Link from 'next/link'
import messages from '@/data/messages.json'
import MediaLibrary from '@/components/MediaLibrary'

export const metadata = {
  alternates: { canonical: '/media' }, title: 'Media & Messages' }

export default function MediaPage() {
  return (
    <>
      <section className="bg-haze border-b border-black/5">
        <div className="container-cc py-10 md:py-12">
          <div className="flex gap-5 max-w-3xl">
            <div className="hidden sm:block ankara-rule w-[3px] self-stretch shrink-0" aria-hidden />
            <div>
              <div className="text-xs font-semibold tracking-wide text-muted">Library · Word & worship</div>
              <h1 className="font-display font-extrabold text-[2.4rem] md:text-[2.8rem] leading-none tracking-tight mt-2 text-navy">Media &amp; Messages</h1>
              <p className="mt-3 text-[1.02rem] leading-7 text-slate-600 max-w-2xl">Our own media library — not just YouTube links. Video, audio, photos, and documents.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-cc">
          <MediaLibrary messages={messages as any} />


          <div className="mt-10 bg-haze border border-black/5 rounded-xl p-6">
            <h3 className="font-display font-extrabold text-navy">Playlists</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {['Faith', 'Prayer', 'Holy Spirit', 'Christian Living', 'Evangelism', 'Leadership', 'Divine Health', 'New Creation'].map(p => (
                <span key={p} className="bg-white border border-black/5 px-3 py-1.5 text-xs font-medium text-navy">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
