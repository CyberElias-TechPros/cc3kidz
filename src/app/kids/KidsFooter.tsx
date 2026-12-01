import Link from 'next/link'

export default function KidsFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand" href="/kids">
              <img className="brand__mark" src="/kids/assets/images/logo.webp" alt="Ministry of Children's Affairs" width={80} height={62} style={{ height: 58, width: 'auto', objectFit: 'contain' }} />
              <span className="brand__text">
                <span className="brand__name">CE Central Church 3 Children&apos;s Church</span>
                <span className="brand__sub">Ministry of Children&apos;s Affairs · PH Zone 3</span>
              </span>
            </Link>
            <p>Raising champions for Christ in Port Harcourt — a place where children discover God&apos;s Word, grow in faith and shine.</p>
          </div>
          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><Link href="/kids/about">About Us</Link></li>
              <li><Link href="/kids/classes">Our Classes</Link></li>
              <li><Link href="/kids/lessons">Bible Lessons</Link></li>
              <li><Link href="/kids/events">Events</Link></li>
              <li><Link href="/kids/gallery">Gallery</Link></li>
              <li><Link href="/kids/kids-corner">Kids Corner</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>For Parents</h3>
            <ul>
              <li><Link href="/kids/parents">Parents&apos; Corner</Link></li>
              <li><Link href="/kids/resources">Resources</Link></li>
              <li><Link href="/kids/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Visit Us</h3>
            <ul className="footer-contact">
              <li><span>Christ Embassy Central Church 3 Group<br />PH Zone 3, Port Harcourt</span></li>
              <li><span>Children&apos;s Church holds on Sundays during the main service</span></li>
              <li><span>30B Rumuokwuta/NTA Road</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CE Central Church 3 Children&apos;s Church. All rights reserved.</span>
          <span className="mt-2 flex flex-wrap gap-2 justify-center text-xs"><Link href="/salvation" className="underline">New Life in Christ</Link> · <Link href="/teens" className="underline">Teens Church</Link> · <Link href="/youth" className="underline">Youth Church</Link> · <Link href="/" className="underline">Main Church</Link></span>
          <span>Back to <Link href="/">Main Church</Link></span>
        </div>
      </div>
    </footer>
  )
}
