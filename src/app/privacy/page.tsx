export const metadata = { title: 'Privacy Policy — CE Central Church 3', description: 'How CE Central Church 3 handles your personal data under the Nigerian Data Protection Act 2023.' }
export default function Privacy() {
  return (
    <section className="section"><div className="container-cc prose-cc max-w-3xl">
      <h1 className="font-display font-black text-[2.4rem]">Privacy Policy</h1>
      <p className="text-muted">Last updated: 26 Nov 2026 · CE Central Church 3, PH Zone 3. Contact: info@cecentralchurch3.org · +234 905 862 8386</p>
      <div className="rounded-xl border border-black/10 bg-white p-4 text-sm leading-6">
        <p><strong>Data controller:</strong> Christ Embassy Central Church 3 (a congregation of Believers&apos; LoveWorld Inc.), 30B Rumuokwuta/NTA Road, Port Harcourt, Rivers State, Nigeria.</p>
        <p className="mt-2"><strong>Data protection contact (DPO function):</strong> <a className="text-navy underline" href="mailto:info@cecentralchurch3.org?subject=Data%20protection%20request">info@cecentralchurch3.org</a> — marked &ldquo;Data protection&rdquo;. We acknowledge requests within 72 hours and respond within 30 days.</p>
        <p className="mt-2"><strong>Lawful bases (NDPA):</strong> consent (newsletters, photography, minors&apos; activities); contract (event registrations you request); legitimate interest (security, audit logs, service administration); legal obligation (financial records). You may withdraw consent at any time without affecting prior processing.</p>
      </div>
      <h2>1. What we collect & why</h2>
      <ul>
        <li><b>Visit / contact / prayer / testimony / volunteer / events</b>: name, phone/email, date, message — to respond, pray, follow up, register you. Consent at submission.</li>
        <li><b>Member portal</b>: name, email, phone, cell/department, foundation progress, attendance — to run cell & discipleship.</li>
        <li><b>Giving</b>: amount, fund, reference, POP image/PDF (stored encrypted-at-rest on Vercel Blob / Postgres) — to reconcile & receipt. We never store card PIN.</li>
        <li><b>Kids</b>: no account for children; parent/guardian submits on behalf. We do not directly collect from under-13 without parental consent.</li>
      </ul>
      <h2>2. Legal basis &amp; controller</h2>
      <p>Consent (Art. 25 NDPA 2023) for enquiries & newsletter; contract for membership/foundation; legitimate interest for security & audit logs; legal obligation for financial records (7 years).</p>
      <h2>3. Cookies</h2>
      <p>Essential cookie <code>cc3_session</code> (HttpOnly, Secure, SameSite=Lax, HMAC-signed) for login. No tracking without explicit consent banner. See <a href="/privacy#cookies">Cookie Consent</a>.</p>
      <h2>4. Who sees your data</h2>
      <p>Only authorised roles: Member (own data), Leader (their cell/dept), Admin/Superadmin (all, audit-logged). Prayer follow-up limited to pastoral team. Vendors: Vercel hosting, Neon Postgres, Resend email, Vercel Blob — under DPA.</p>
      <h2>5. Retention & deletion</h2>
      <p>Prayer/contact 24 months; visit follow-up 12 months; giving 7 years (financial law); audit logs 24 months. Request correction/deletion via info@cecentralchurch3.org — we respond within 30 days. Data portability on request.</p>
      <h2>6. Security</h2>
      <p>HTTPS + HSTS, RBAC, rate-limit, HMAC sessions, CSP, encrypted backups, principle of least privilege. Report vulnerability to admin.</p>
      <h2>6.1 Breach notification</h2>
      <p>If a personal-data breach is likely to risk your rights, we notify the Nigeria Data Protection Commission within 72 hours of becoming aware and affected individuals without undue delay, describing the breach, likely consequences and measures taken.</p>
      <h2>6.2 Children &amp; minors</h2>
      <p>Teens activities (ages 13–17) require parent/guardian consent, collected through the <a className="text-navy underline" href="/teens/parents">Parents &amp; Guardians</a> process. We do not knowingly publish minors&apos; personal details, and photography opt-out is honoured per our safeguarding policy.</p>
      <h2>7. Your rights (NDPA §18)</h2>
      <p>Access, rectify, erase, restrict, object, data portability, withdraw consent. Complaint to <a href="https://ndpc.gov.ng" target="_blank" rel="noreferrer">NDPC</a>.</p>
    </div></section>
  )
}
