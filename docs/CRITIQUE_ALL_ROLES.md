# CC3 Websites — Comprehensive Multi-Role Critique
**Scope:** main (`/`), Children (`/kids`), Teens (`/teens`), Youth (`/youth`) — 90 static routes, 4 contextual sites.
**Method:** live evidence, not opinion — axe-core WCAG 2.1 AA audits (7 routes), Playwright performance/resource measurement (3 viewports × 11 routes), impeccable 62-rule slop detector, security probes against the running API, crawl/sitemap comparison, compliance page reviews.
**Findings scale:** P0 blocking · P1 fix before launch · P2 should fix · P3 polish.

---

## 1. Accessibility Specialist (WCAG 2.2 AA)

**P1 — Color contrast failures on every audited page.** axe-core `color-contrast` (serious): home **20 nodes**, youth **13**, events **10**, kids/media **5**, teens **2**, give **3**. The pattern: gold `#C6A04A` and slate `#94A3B8/#64748B` text on white/haze, and white-on-gold small labels. The site already owns ink tokens (`--gold-ink:#8f6e2a`, `--ce-coral-ink`) — the fix is systematic substitution on light surfaces, not per-node patches.
**P1 — Critical: unlabeled form controls.** axe `select-name` (critical) on `/give`: 2 `<select>` elements with no accessible name (fund/currency selectors). Screen-reader users cannot give.
**P2 — Legends/labels in the guarded portals** (member/admin) were not axe-audited behind login; same label discipline should be verified there.
**P2 — Focus order in the mobile drawer** (aria-expanded handled, but drawer focus is not trapped; tab can escape behind the overlay).
**Already good:** skip-links, gold `:focus-visible` ring globally, lang + viewport meta everywhere, alt coverage 100% on audited pages, single `h1` per page, reduced-motion respected site-wide, tap targets ≥26px after audit fixes.

## 2. Performance Engineer (Core Web Vitals / budgets)

**P1 — 2.0–2.4 MB per page transfer, ~1.7 MB of it images on the homepage.** 78 requests on `/`. Static TTFB is excellent (6–8 ms) and `domInteractive` 78–213 ms — but LCP on mobile data (3G-ish, typical Lagos) will suffer from `service-congregation.jpg` and hero JPGs. Actions: hero images to WebP/AVIF (`next/image` is installed — heroes still use raw `<img>`/CSS backgrounds), responsive `srcset`, lazy-load below fold (mostly done), target ≤900 KB.
**P2 — Kids page ships 770 KB JS.** The masterclass effects suite (WebGL/shaders) is heavy; consider route-level dynamic import so a parent on 2G reading a lesson doesn't pay it.
**P2 — Google Fonts stylesheet is render-blocking and third-party** (verified `ERR_CONNECTION_CLOSED` in restricted networks — i.e., it can stall first paint on hostile networks). Self-host the two families via `next/font`.
**P3 — No preload hints for LCP image**; no `fetchpriority="high"` on heroes.

## 3. SEO Consultant

**P1 — Every page's canonical URL is the homepage.** `alternates: { canonical: BASE }` in root layout inherits to all ~90 routes: `/teens`, `/kids`, `/events` all declare `canonical: https://cecentralchurch3.org`. Google will treat interior pages as duplicates of `/`. Fix: per-page canonical from the route path.
**P2 — Sitemap under-inclusive: 79 URLs vs 300+ built pages.** All event detail pages, ministry pages, media archive, and hundreds of Rhapsody devotional pages are missing from `sitemap.ts`.
**P2 — Event JSON-LD added recently — good — but Organization/Church schema is main-site only.** Teens/youth/kids heroes would benefit from scoped `schema.org` (as part of a `sameAs` family) — optional.
**Good:** OG + Twitter cards complete, titles contextual per church, robots.ts, FAQ schema on faq, Church JSON-LD on root.

## 4. Security Engineer

**P1 — Hardcoded fallback `SESSION_SECRET`** (`cc3-dev-secret-change-in-prod-32chars!!`). If production env is missing the var, sessions are forgeable by anyone who reads the public repo. Fix: fail fast in production when unset (or derive + persist a random secret on boot).
**P2 — Rate limiting is in-memory per instance** (`enforceRate`) — resets on restart/reploy and does not scale horizontally. Fine for single-instance preview; use Redis/Upstash for production.
**P2 — Demo credentials live on the /login page** (member/leader/admin @cc3.local) — acceptable for preview, must be removed + seeded out before real launch; also `register` should be gated (open registration gives any visitor a member account).
**Verified good:** admin API returns 401 unauthenticated; CSRF origin-check blocks cross-site posts (400 without Origin); session cookies HttpOnly+SameSite=Lax(+Secure in prod); file-store auth has optional PG mirror; Zod validation on inputs; no Prisma in request path.

## 5. Legal / Compliance (NDPR — Nigeria Data Protection Regulation)

**P1 — Privacy page lacks NDPR specifics:** mentions "data protection", consent, retention, children — but no named data controller, no DPO/contact channel for data requests, no lawful-basis statement, no breach-notification window. NDPR compliance for a Nigerian church collecting member data (giving, cells, safeguarding) requires these.
**P2 — Cookie consent has no granular choice** (accept/learn-more; no reject-only path) — NDPR/Kadapa & GDPR ePrivacy expect reject as easy as accept.
**P2 — Minors' data:** teens forms collect phone/WhatsApp of 13–19s; parents page has a photography opt-out register (excellent) but forms should require parent/guardian consent flag for under-16s.
**Good:** safeguarding page, two-leader rule published, photography policy — ahead of most church sites.

## 6. UX / Usability Auditor (heuristics + journeys)

**P2 — Journey gap: "Give" requires account clarity.** Anonymous giving works, but the giving-history fetch gating and portal sign-in mean returning givers need guidance ("already gave before? sign in" microcopy absent).
**P2 — Search discoverability:** `/search` exists and footer links it, but no header search affordance on main site (kids has an icon). Mobile users' first reflex for "service time" is search.
**P2 — Contact routing:** 4 phone numbers listed as tel: links; no indication of who answers which line (teens desk vs office) — teens/youth WhatsApp CTAs recently added; label the phone owners too.
**Good:** fresh-shuffle quizzes, quiz arena categories, devotional archives per audience, contextual navs prevent cross-site confusion, forms give real success states, 404/error/loading pages exist.

## 7. Brand Strategist / Art Director

**P2 — Four sites, four visual dialects, one church.** Main is "River Light & Ankara" (navy/gold editorial), kids is playful color-block, teens is violet "LoveWorld Teens" skin, youth is Swiss/international gold. Intentional per audience — but shared elements (buttons, focus ring, footer) don't carry one recognizable CC3 signature. One shared motif (the gold rule / logo heart-heart mark) repeated across all four would unify without flattening.
**P2 — Logo usage inconsistency:** header main uses heart mark, teens/youth use Teens&Youth lockup, footer transparent variant — verified consistent, but the favicon (`loveworld-logo.png`) is a different mark than the site's brand. Consider a CC3-specific favicon.

## 8. UI / Visual Designer (impeccable detector + craft)

**Findings after prior fixes (detector: 1 finding + 2 advisories, all intentional):** kids gradient text (protected design), kids grid background (protected), bouncy help button (user-requested).
**P2 — Inline style count:** home page carries 100+ inline `style={{}}` blocks — visually fine today, but any future theming pass (dark mode, print styles) will be painful. Extract to CSS custom-property classes incrementally.
**P3 — DM Serif Display loads via `<link>` while `--font-display` also maps Plus Jakarta Sans** (youth layout) — two display-face systems; pick one mapping.

## 9. Copywriter / Content Strategist

**P2 — "As Announced / TBC" appears in youth service-time cards** (honest, evergreen — good!) but the youth home could clarify *who announces where* (Instagram? WhatsApp? from the pulpit?) to make the ambiguity actionable.
**P2 — Voice drift:** main site speaks in "we/our" editorial; teens uses "raise the altar" registers; youth is Swiss-minimal. All fine per audience, but CTA verbs vary ("Join Teens", "Connect", "Get involved") — one verb convention per action would tighten flows.
**P3 — Testimonies/names:** sample testimonies use invented names — fine for preview, must be replaced with real consented stories before launch.

## 10. Theologian / Ministry-Context Reviewer

**Verified across 139 quiz questions + 113 lessons:** scripture references are real and correctly cited (Genesis flood narrative, 1 Kings 17, Acts 2, John 11 etc.); denominational framing is LoveWorld-aligned (Pastor Chris attribution on Rhapsody, "Giving your life a meaning" motto, Communion first-Sunday 3PM consistent with published schedule); no invented church facts (service times single-sourced, "as announced" honesty preserved). **P3:** lesson "duration" labels ("15/20 min read") are heuristics, not measured — harmless, but could read real word counts.

## 11. Product Manager

**P2 — No analytics whatsoever** (no gtag/Plausible/etc.). Every product decision is flying blind: which sites get traffic, where giving drops off, quiz completion rates. Add privacy-respecting analytics (Plausible/Fathom — no cookie banner implications) + 3 conversion events (plan-visit submit, give start→complete, register).
**P2 — No feedback loop:** no survey/nps/feedback widget; FloatingHelp is FAQ-only.
**Roadmap already articulated:** live-stream (done), sermon library (done), PWA (done), WhatsApp (done). Next: events calendar iCal feed exists (/api/export/ics) — surface "Add to calendar" buttons on event cards.

## 12. QA / Test Engineer

**P1 — Zero automated tests.** No unit, no integration, no E2E in CI. The repo relies on manual Playwright-by-agent sweeps. Minimum viable: (a) smoke E2E — 5 journeys (home render, quiz round, login→member, login→admin, give anon), (b) `impeccable detect` in CI (exit 2 on new findings), (c) axe on 4 hub pages, (d) a build-time data-schema assertion for the 139 questions/113 lessons (validation currently run ad-hoc in bash).
**P2 — No error tracking** (Sentry/similar) — error.tsx exists but nothing reports.

## 13. DevOps / SRE

**P2 — Deployment story unconfigured:** no Dockerfile/CI deploy workflow in repo (Vercel projects exist but unrelated). Define the deploy target, env var manifest (`SESSION_SECRET!`, `DATABASE_URL?`), and a post-deploy smoke script.
**P2 — Persistence:** users/giving write to JSON via `persist.scheduleFlush` — fine for preview; document the production migration path (PG mirror exists in auth; giving/cells still file-only).
**P3 — No healthcheck dashboard** (`/api/health` exists — good); wire uptime monitoring to it.

## 14. Backend / API Engineer

**Good:** consistent envelope (`ok`, `error`), Zod validation, CSRF + rate helpers, ICS export.
**P2 — `PUT /api/auth/me` mutates the in-memory user** without email verification or audit trail for name/phone/cell changes; audit-log API exists — route should log there.
**P3 — `GET /api/rhapsody/*` endpoints appear unused by pages (store reads are server-side); either wire client usage or document as public API.

## 15. Data / DB Engineer

**P2 — File-store concurrency:** multiple simultaneous writes use scheduleFlush debouncing — risk of lost updates under load; fine for preview scale, document the ceiling.
**P3 — backups:** none for the JSON store; one-line cron (`tar data/ → offsite`) would de-risk.

## 16. i18n / Localization Reviewer

**P3 — English-only, Nigerian-context assumptions baked in (₦, WAT).** Correct for the audience. Opportunity (not defect): Pidgin glossary for kids' memory verses, French for LoveWorld francophone reach — post-launch.
**P3 — Date formats:** mixes "2026-12-01" (events data) with "Dec 1" (display). Standardize display formats per site.

## 17. Mobile / PWA Specialist

**Verified:** SW registers, offline fallback page, cache strategy sane (network-first pages, cache-first hashed assets, API excluded), apple icon now set, manifest exists.
**P2 — Installability:** manifest lacks `icons: 192/512` PNG entries (favicon only) — Android install prompt won't fire. Add two icon sizes.
**P3 — iOS: no `apple-touch-startup-image`; status-bar styling unset — cosmetic.

## 18. Marketing / Growth

**P2 — Shareability:** devotional/lesson pages have OG tags but no per-page share buttons (WhatsApp share is the dominant channel). One `wa.me/?text=` share link per lesson/quiz-result would compound reach.
**P3 — Newsletter form exists but no double-confirmation or archive — set expectation ("what you'll get, how often").

## 19. Support / Operations

**P2 — Contact ownership unlabeled (4 lines); WhatsApp CTAs new — define response SLA expectation ("we reply within 24h") beside them.
**P3 — FloatingHelp is FAQ-only; add "reach a human" (WhatsApp) as second action.

## 20. AI-Slop / Taste Critic (impeccable + frontend-design skill lens)

**Verified clean:** no cream-default palette, no acid-green-on-black, no card-in-card, no tracked-out eyebrows on every heading, no middle-dot meta strings, no `→` on every link, no gradient text outside kids' protected design. Type hierarchy has a >1.25× step; motion is sparse and purposeful (sliders, one reveal). **The sites do not read as generated.** Remaining advisories are intentional (bouncy button = requested; grid bg = kids brand).

## 21. Information Architect

**P2 — Teens "Media" vs new "Gallery" vs "Resources" overlap:** three destinations for visual/audio content; merge or rename (Gallery → visual, Media → messages, Resources → downloads) with one-line descriptions in nav titles.
**P3 — Main site top-nav "Group" label is insider vocabulary ("group of churches") — "Our Churches" plainer.

## 22. Children's Safety / Minors Reviewer

**Verified strong:** photography opt-out register, two-leader rule, no personal details published, parents page escalation path, teens WhatsApp CTA routes to published church line (never personal numbers).
**P2 — Under-16 form submissions should capture guardian-consent flag** (legal lens overlap).

---

## Priority summary (what actually matters)

| P | Fix | Role |
|---|-----|------|
| **P0** | Give-page selects: accessible names | A11y |
| **P1** | Canonical → homepage on every page | SEO |
| **P1** | SESSION_SECRET fail-fast in prod | Security |
| **P1** | NDPR controller/DPO/lawful-basis on /privacy | Legal |
| **P1** | Contrast sweep (tokens exist; substitute) | A11y |
| **P1** | Minimum E2E smoke + detector in CI | QA |
| **P1** | Remove demo creds + gate register before launch | Security |
| **P1** | Image diet: WebP + responsive heroes (~1.7 MB) | Perf |
| **P2** | Analytics + 3 conversion events | Product |
| **P2** | PWA icons 192/512 (install prompt) | Mobile |
| **P2** | Sitemap completeness (79→300+) | SEO |
| **P2** | Self-host fonts | Perf |

*Evidence generated live on the running build; findings reference exact files/routes. Already-excellent baseline acknowledged per section.*
