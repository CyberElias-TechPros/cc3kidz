import Link from 'next/link'
import DecisionForm from '@/components/DecisionForm'
export const metadata = { title: "Parents' Corner — CE Central Church 3 Children's Church", description: 'Service times, safety, registration and FAQs — plus help with leading your child to Christ.', alternates: { canonical: '/kids/parents' } }
export default function Page(){
  return <>
    <section className="page-hero page-hero--yellow"><div className="container page-hero__inner"><div><nav className="breadcrumb"><Link href="/kids">Home</Link> › <span>Parents</span></nav><h1>Parents&apos; <span className="hl hl--pink">Corner</span></h1><p>Everything you need to know about Sundays, safety, registration and FAQs.</p></div><div className="page-hero__art">👨‍👩‍👧</div></div></section>
    <section className="section"><div className="container"><div className="info-grid"><div className="info-card accent-yellow"><div className="info-card__icon">🕙</div><h3>Service Times</h3><p>Sundays during main service. Check in 15 mins early.</p></div><div className="info-card accent-blue"><div className="info-card__icon">🛡️</div><h3>Child Safety</h3><p>Vetted teachers, sign-in/out, two-adult rule. Safety first.</p></div><div className="info-card accent-pink"><div className="info-card__icon">📝</div><h3>Registration</h3><p>Register your child via contact form — we&apos;ll be in touch.</p></div><div className="info-card accent-green"><div className="info-card__icon">❓</div><h3>FAQs</h3><p>What to bring, allergies, pickup — answered below.</p></div></div></div></section>
    <section className="section section--white" id="safety"><div className="container"><h2>Child Safety &amp; Safeguarding</h2><p>Only approved, vetted personnel serve in Children&apos;s Church. Sign-in/out, authorised pickup, incident reporting. Photos of children used only with parental consent.</p><p style={{marginTop:'1rem'}}>See also <Link href="/safeguarding" style={{textDecoration:'underline'}}>Main safeguarding policy</Link>.</p></div></section>
    <section className="section section--white" id="jesus-and-me"><div className="container">
      <h2>Jesus and Me — leading your little one to Christ</h2>
      <p style={{marginTop:'.6rem',maxWidth:'680px'}}>Children come to Jesus freely — He said, &quot;Suffer the little children to come unto me, and forbid them not&quot; (Mark 10:14). If your child has been asking about Jesus, here is a simple way to help them receive Him. You can pray these words together, in your own words, at home:</p>
      <div className="verse-block" style={{marginTop:'1rem',background:'var(--yellow-soft)'}}><div className="verse-block__label">A prayer you and your child can pray together</div><blockquote>&quot;Dear Lord Jesus, I believe You are the Son of God. I believe You love me and died for me. Come into my heart. Be my Lord and my friend forever. Thank You for loving me. Amen!&quot;</blockquote></div>
      <ul style={{marginTop:'1rem',maxWidth:'640px',lineHeight:1.8}}>
        <li>🎉 If your child prayed this — celebrate! Jesus welcomed them, and so do we. Tell us so we can rejoice with you and follow up with love.</li>
        <li>📖 Read the <Link href="/kids/lessons" style={{textDecoration:'underline'}}>Bible lessons</Link> together — each one has a memory verse and a prayer.</li>
        <li>🙏 Bring them on Sunday — our teachers will greet them personally and help them grow.</li>
      </ul>
      <div className="btn-row" style={{marginTop:'1rem'}}>
        <Link className="btn btn--primary" href="#decide">Tell us — my child received Jesus ↓</Link>
        <Link className="btn btn--secondary" href="/salvation">Read the full salvation page</Link>
      </div>
      <DecisionForm source="kids-parent" />
    </div></section>
    <section className="section"><div className="container"><div className="registration-panel"><div><h2>Register your child</h2><p>We&apos;d love to prepare a place for your family. Fill the contact form and choose &quot;Children&apos;s Registration&quot;.</p><div className="btn-row"><Link className="btn btn--primary" href="/kids/contact">Register now</Link><Link className="btn btn--secondary" href="/safeguarding">Safeguarding policy</Link></div></div><div className="big-emoji">🎉</div></div></div></section>
  </>
}
