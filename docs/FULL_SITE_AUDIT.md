# Full-Depth Site Audit — Every Surface, No Fixes (Report Only)
**Scope:** all 4 sites · 129 pages swept live (main core 32, dynamic 24, teens+youth 29, kids 21, member portal 10, admin portal 13) · 31 API routes probed (GET unauth + POST invalid + CSRF-stripped) · 80 unique internal links crawled · code-level review of CSS keyframes, intervals, third-party deps, form semantics.
**Per page captured:** status, title, h1 count, meta description, canonical, transfer KB, axe WCAG 2.0/2.1AA/2.2AA, console+page errors, broken images, 320px overflow, small tap targets.
**Scale:** 🔴 broken · 🟠 fix before launch · 🟡 should fix · ⚪ polish/note.

---

## 0. Corrections to my own earlier claims (full transparency)

1. **"Contrast clean" was wrong.** My re-audit ran `['wcag2a','wcag21aa']` — but `color-contrast` lives in **wcag2aa**, which that run omitted. The correct rule set shows **654 failing nodes across 107 pages**. The P1 was never resolved; the gold-on-white pattern (2.46:1, verified in screenshot) is site-wide: header motto, `.eyebrow` on every page, slate `text-muted` smalls.
2. **"Contact flow failed" was false** — my test selector matched 5 `type="submit"` buttons (incl. cookie-banner "Accept"). With the correct selector: POST `/api/contact` → **200**, panel swaps to "Message sent — We'll respond via phone soon." Works.
3. **"Kids lessons 404" was false** — my probe used wrong slugs. Real lesson routes (`/kids/lessons/noah-and-the-great-ark` etc.) return 200 with content.
4. **Kids' "no 320px overflow" is misleading.** Sweep reports zero overflow everywhere — but kids achieves this with `overflow-x` clipping: at 375px the header's shell is 424px wide *and physically cut off* (hamburger unreachable, verified by screenshot). Masked overflow is worse than scrollable overflow.

## 1. 🔴 Broken / broken-looking (user-visible today)

1. **Kids events page ships broken images** — `celebration.webp`, `worship.webp`, `drama.webp` → 404. The hero shows a raw broken-image glyph inside the decorative blob (screenshot `kids-events-broken-imgs.png`). On a children's page this is the first thing a parent sees.
2. **Main /gallery: 10 of its images are hotlinked Facebook CDN URLs** (`scontent.fphc2-…fbcdn.net`) — expired/geo/blocked in this environment; they will rot for members too. Fragile, unversioned, privacy-leaking (referrer), and unmoderatable.
3. **Leaflet map assets from unpkg.com** on /cells + /group: stylesheet load **violates the page CSP** (console violation on every visit) and marker icons are hard-coded unpkg URLs. Offline or restricted networks → maps render unmarked; console error spam on 2 high-traffic pages.
4. **Kids' 404 page throws React hydration error #418** (textContent mismatch on server vs client) — the error page itself errors.
5. **/offline weighs 2.1 MB** — the page whose entire purpose is to load without network is one of the heaviest on the site (inherits image-heavy layout). Defeats its purpose on the flaky connections it exists for.

## 2. 🟠 Accessibility (axe full rule set, 129 pages)

- **color-contrast: 654 nodes / 107 pages** — dominant offenders: gold `#C6A04A` text on white (header motto + `.eyebrow` on ~every page, 2.46:1), slate smalls. Systematic token fix (`--gold-ink`), not per-node.
- **select-name: 23 nodes / 16 pages** — my P0 fix covered CellFinder/Contact/Event/Give, but filter `<select>`s on **/faq, /foundation-school, /new-here (×3), /outreach, /prayer, /testimonies** remain unnamed.
- **label: 1** — required date input on /new-here has no label.
- **target-size (2.2AA): 7 nodes** on / and /teens; kids/group pages carry 18–22 sub-24px targets each (directory link lists).
- **h1 missing on 11 pages** — the entire member portal (10 pages) + kids rhapsody quiz. Screen readers land with no page heading.
- **Auth forms lack `autocomplete`** (`email`, `current-password`, `new-password`) — password managers and iOS autofill can't cooperate; also no `inputmode` on phone fields.
- **No skip-link in the shared Header** (kids has one; main/teens/youth don't) + nav findings from the nav audit still open (no `aria-current`, no focus trap/Esc/scroll-lock in drawers).
- Verified good: every icon button is aria-labeled (dismiss/toggle/search/help all confirmed), meta description 100% present, kids' `aria-hidden` mobile menu, one `h1` on all public content pages.

## 3. 🟠 SEO / metadata

- **Duplicate titles: 14 kids pages share one title; 13 main pages share the root title; all event detail pages render generic "Event · …" and all message pages "Message · …"** — dynamic routes have no per-slug `generateMetadata` titles. Event pages are the site's most shareable URLs and they're indistinguishable to crawlers.
- **~20 pages have no canonical at all** (my earlier pass covered 16 pages; the rest — /cells, /faq, /prayer, /new-here, /online, portals, etc. — carry none). Not wrong like before, just absent/inconsistent.
- Sitemap/canonicals for portal pages should be `noindex` (login-gated content in sitemap candidates: none found — good), but member/admin pages currently emit full meta + canonical-less heads; add robots noindex.

## 4. 🟠 Performance

- **Heaviest pages:** /kids 2277 KB · /kids/gallery 2225 · /youth 2198 · /kids/rhapsody 2142 · **/offline 2128** · /ministries 1976. The kids masterclass effects suite is paid-for on every kids page.
- **FloatingHelpButton polls every 600 ms** (`setInterval(check, 600)`) forever on every page — constant main-thread wake-ups, battery drain on phones. Should be an IntersectionObserver/MediaQuery listener or event-driven.
- **Slider autoplay (3 sliders + announcement bar, 5s setInterval)**: no pause-on-hover/focus, no `document.visibilitychange` guard, no reduced-motion gate — they animate in background tabs and for motion-sensitive users.
- WebP conversion from the earlier pass holds (hero 64 KB) ✓; remaining weight is count-of-images, not format.
- Leaflet from unpkg: render-blocking third-party + CSP violation (see #1.3).

## 5. 🟠 API surface (31 routes probed)

Verified strong: Zod 400s with field-level messages on every POST; CSRF origin-check uniformly enforced (all POSTs → 400 without Origin); authz correct (admin-only 403s, member 401s); `/health` 200. Findings:

- **Envelope inconsistency:** `/attendance` & `/audit-log` & `/visit` return raw arrays/shapes, `/notifications` returns `{notifications:[]}` (no `ok`), while the rest use `{ok,…}`. Clients must special-case.
- **`POST /api/auth/logout` accepts any body** and returns `{ok:true}` — harmless but sloppy contract (should ignore body explicitly / accept empty).
- **`GET /api/analytics/collect` is public** — aggregates only (no PII), but it's an unauthenticated read of traffic data; move behind admin gate (the admin page fetches it directly).
- **`GET /attendance` and `/foundation` are public** while sibling data endpoints are member-gated — inconsistent exposure of (empty today) attendance records.
- **Rate limiter is too tight for shared IPs:** during the sweep, `/api/analytics/collect` 429'd on ~28 pages (office NAT = one IP; beacon undercounting guaranteed). Either exempt `collect` or raise its bucket.
- `GET /api/rhapsody/list|today` public and unused by client code (documented before — still open).

## 6. 🟡 Usability / interaction

- **Hero sliders have no visible manual controls** (no arrows found on home; autoplay only). Users can't advance at will; WCAG 2.2.2 pause control also absent.
- **Cookie banner: Accept-only** (no reject path — carried from compliance critique, still open).
- **Drawer overload** (25 links teens) + no grouping — carried.
- **Success states replace forms entirely** (contact: form vanishes → "Message sent") — works, but no reference code echoed for follow-ups (prayer/contact promise responses; a ref helps the office track).
- **Search**: works for text queries; no sort/filter of results, no "did you mean" — acceptable for now.
- **Member portal**: profile editable ✓, but zero `h1`s and page titles don't change per tab (all "Member Portal"-ish) — deep-linking within the portal is disorienting.
- Quiz flow: category chips include counts ("Everything (139)") ✓, feedback ✓ — genuinely good.

## 7. 🟡 Buttons / colors / effects

- **Gold-on-white is the systemic failure** (2.46:1): header motto, `.eyebrow`s, gold chips, "Global" grid labels, `•` event dots on calendar. Gold works on navy — it must never carry small text on light backgrounds.
- `animate-pulse` live-dot not reduced-motion gated (carried).
- Numbered markers (01–14) in kids mobile menu — AI-tell, decorative (carried).
- Kids events hero: broken-image glyph where a decorative emoji-image should be (ties to #1.1).
- Kids' playful palette: coral/pink CTAs ("Join us") on cream pass contrast ✓ visually; the failures are text-token level, not palette-level.

## 8. 🟡 Transitions/animation inventory

11 CSS keyframes (bob, drift, fadeUp, float, marquee, pop-in, twinkle, confetti-fall, spin-slow, bob-tilt±r). `prefers-reduced-motion` coverage: globals.css ✓(1), kids-animations ✓(1), **kids-style 0, kids-components 0, youth.css 0** — youth's hover lifts/transitions and kids' base animations aren't gated. No transition >700ms found ✓. 8 `setInterval` loops enumerated in §4 — the two 1s countdowns are fine; 600ms poll and 5s sliders need hygiene.

## 9. 🟡 Layout/structure notes

- Brand block wraps to 4–5 stacked lines at ≤1280 (screenshot) — main header carries 3 text lines + logo; needs a compact variant below xl.
- Group/churches pages: dense link tables with 21–22 small targets each — need card-ization with proper hit areas.
- `/admin/giving` nav link 307s when signed out (correct auth gate — flagged by link crawler, verified intentional).
- 80 unique internal links crawled: **zero broken** (all 200 after auth-aware handling) — information architecture wiring is solid.

## 10. ⚪ What's verified genuinely solid

- **Zero dead routes** across all 123 pages (my only 404s were wrong probe paths) — every dynamic route (events, messages, ministries, churches, group, lessons, rhapsody ×3 audiences) serves 200 with real content.
- **Zero missing meta descriptions** (129/129).
- **API security posture**: uniform Zod validation, CSRF origin enforcement, correct 401/403 ladders, bcrypt storage, HMAC-signed cookies — probed, not assumed.
- **Core flows all succeed end-to-end**: login (both roles), register→pending, contact ✓ ("Message sent"), prayer, newsletter, event register, anonymous giving, quiz round, cell finder, media search, ICS export, logout, analytics beacon, WhatsApp deep-links (correct number + prefilled text).
- **No horizontal scroll at 320px** on main/teens/youth/portals (kids' case is clipping, §0.4).
- Fonts fully self-hosted (0 Google requests) ✓; webp heroes ✓; robots/sitemap present; 404 page styled with way home ✓ (except kids' hydration quirk).

## Priority (when you say go)

| # | Item | Effort |
|---|------|--------|
| 1 | Kids events images 404 + kids 404-page hydration error | S |
| 2 | Gallery: stop hotlinking FB CDN (download/replace with owned assets) | M |
| 3 | Contrast token sweep (gold-ink on light, slate minimums) — 654 nodes collapse to ~2 token changes | M |
| 4 | Name remaining filter selects (16 pages) + date label | S |
| 5 | Per-slug metadata for events/messages (+ portal noindex, canonical completion) | S |
| 6 | Self-host Leaflet assets or bundle via npm (CSP + offline) | S |
| 7 | Slider controls + pause/hover/visibility/reduced-motion hygiene; kill 600ms poll | M |
| 8 | Rate-limit bucket for collect + analytics GET admin gate + envelope consistency | S |
| 9 | Member portal h1s + titles; auth `autocomplete` attrs | S |
| 10 | /offline diet (strip to text+links) | S |

*All evidence from live runs this session; screenshots in `docs/nav-audit/`; sweep JSONL retained in /tmp (regenerable via `sweep.mjs`/`portals.mjs` at repo root — scratch files, not committed).*

---

## Implementation results (commit f88ff1c)

| Item | Before | After (verified live) |
|------|--------|----------------------|
| Contrast (wcag2aa, 26 representative pages) | ~130 nodes | **6 — all emoji false-positives** (axe reads container color; glyphs render as emoji) |
| select-name | 23 / 16 pages | **0** |
| label (date input) | 1 | **0** |
| Soft-404 (200 + not-found UI) | all dynamic routes | **real 404 status** (dynamicParams=false) |
| Per-slug titles | generic "Event/Message · …" | **unique** (events, media, kids lessons, 3× rhapsody) |
| Portal h1 / titles / noindex | 0 h1s, generic, indexable | **h1:1 each, per-tab titles, noindex all portals + auth pages** |
| Canonicals | ~20 missing | **17 more pages covered** |
| Leaflet | unpkg CSP violations | **self-hosted, console clean** |
| Gallery | 10 dead fbcdn hotlinks | **10 local real photos** |
| Kids events images | 4 broken paths | **all 200** |
| Slider hygiene | autoplay always | **reduced-motion + visibility + hover/focus pause + manual controls** |
| 600ms forever-poll | FloatingHelpButton | **bounded checks + ResizeObserver** |
| Analytics rate limit | 20/min (429 spam) | **240/min** (12 rapid beacons all 200) |
| analytics GET | public | **admin-only** |
| API envelopes | 5 inconsistent | **{ok:true} everywhere** |
| Auth forms | no autocomplete | **email/current-password/new-password/name/tel** |
| Kids hamburger @375 | x=401 off-screen | **x=299 reachable, menu opens** |
| Reduced-motion gates | 3 bare stylesheets | **all covered** |
| /offline | 2128 KB | **1908 KB (prefetch off; remainder = shared shell)** |

Remaining known items (deliberate): 9 target-size nodes (structural, P3), kids-quiz loading state has no h1 during fetch (artifact), /offline residual weight is the shared app shell (SW serves it from cache in real offline use).
