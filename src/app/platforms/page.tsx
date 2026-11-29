import type { Metadata } from 'next'
import PlatformHub from '@/components/PlatformHub'
import { platformsFor } from '@/data/loveworld-platforms'

export const metadata: Metadata = {
  title: 'LoveWorld Platforms — Every Platform You Need | CE Central Church 3',
  description:
    'All official LoveWorld ministry platforms in one place: Rhapsody of Realities, CeFlix, PCDL, KingsChat, Healing Streams, TeeVo, Early Readers and more — for your daily walk and global impact.',
  alternates: { canonical: '/platforms' },
}

/**
 * The full curated platform gateway — every official platform of the ministry,
 * grouped by church site. Links are official only; nothing is rebuilt locally.
 */
export default function PlatformsPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-cc py-12">
          <div className="eyebrow !text-gold">The gateway — official platforms only</div>
          <h1 className="font-display font-black text-[2.4rem] leading-none mt-2">Every Platform You Need</h1>
          <p className="text-slate-200 mt-3 max-w-2xl leading-7">
            From the daily Rhapsody of Realities to CeFlix, PCDL, KingsChat, Healing Streams and
            ReachOut World — the ministry platforms that keep you in the Word, in the Spirit and in
            the work of the ministry, every day. All links open the official platforms.
          </p>
        </div>
      </section>
      <PlatformHub
        eyebrow="For every member"
        title="Main Church platforms"
        sub="Daily Word, live services, learning and impact — the platforms for the whole family."
        items={platformsFor('main')}
        style={{ background: '#fff' }}
      />
      <PlatformHub
        eyebrow="Children Church"
        title="Little champions, big platforms"
        sub="Rhapsody Early Readers and the Children's Ministry hub — the Word at a child's level."
        items={platformsFor('children')}
        style={{ background: '#F8FAFC' }}
      />
      <PlatformHub
        eyebrow="Teens Church"
        title="TeeVo & the Teens Ministry"
        sub="TeeVo Daily, Teens Ministry hub, Affirmation Train and the outreach thrusts."
        items={platformsFor('teens')}
        style={{ background: '#fff' }}
      />
      <PlatformHub
        eyebrow="Youth Church"
        title="Youth platforms — lead & reach"
        sub="Rhapsody, GYLF, Graduate Network, Creators Connect and R.I.S.E. — leading and reaching your world."
        items={platformsFor('youth')}
        style={{ background: '#F8FAFC' }}
      />
    </>
  )
}
