# Navigation Critique — All Four Sites
**Scope:** shared `Header` (main / teens / youth contexts), `KidsNav` (children), drawer/mobile variants, church switcher, footer linkage. Portal navs (MemberNav/AdminNav) noted only in passing.
**Method:** live Playwright measurement at 1280 / 1024 / 375 + screenshots (in `docs/nav-audit/`) + code-level review of `Header.tsx`, `KidsNav.tsx`, `TeensSubNav.tsx`, `site.ts`, kids CSS breakpoints.
**Scale:** P0 broken · P1 fix now · P2 should fix · P3 polish.

---

## P0 — Broken right now

**1. Kids mobile header overflows the viewport — menu unreachable on phones.**
At 375px the `.nav-shell` measures 424px (brand alone 348px); the hamburger renders at x=401 — off the 375px screen (screenshot: brand pill cut mid-word, no search/toggle visible). The primary navigation of the Children's site **cannot be opened** on common phones, violating the "responsive to 320px" requirement. Root cause: no max-width/shrink rule on `.brand__name` at ≤480px.

**2. Main nav truncated at the most common desktop width (1280px).**
Screenshot `main-desktop-1280.png`: items render as `Home About Pastors Services Group Ce…` — **Cells truncated, Events/Media/I'm New fully invisible**, hidden behind the church switcher. The `overflow-x-auto no-scrollbar` container makes the remaining items reachable only by an **invisible, undiscoverable horizontal scroll**. Youth is worse: 13 items needing 1206px in a 483px container at 1024px — **over half the nav hidden**; teens 944px in 459px.

**3. Kids desktop users get a mobile header at 1024px.**
Kids' nav-links collapse below 1180/1024px while the shared sites keep full desktop navs to `lg` — a 1024px laptop visitor to /kids sees a hamburger with no desktop menu (screenshot `kids-desktop-1024.png`). Breakpoint strategy is inconsistent across the four sites.

## P1 — Fix before launch

**4. The church switcher — the product's core differentiator — disappears at 1024–1279px.**
It's `hidden xl:flex`: gone exactly in the laptop band where space is tightest (and where, per #2, items are being truncated to make room for CTAs instead). Meanwhile the *dead weight* (Watch Live ghost + navy CTA + Sign-in ≈ 330px) keeps priority. Invert the priority: switcher deserves the space, or move it to a slim utility strip above the header (it already exists as a pattern — the announcement strip).

**5. Drawer overload: 25 links in the teens drawer.**
Teens drawer = 11 nav items + 3 church chips + TeeVo/Join/Contact/dashboard + phones/address/church text links = **25 tap targets**; youth is comparable. Mobile IA guidance is ~7–10. Group into labelled sections ("Church", "Word", "Connect") or collapse secondary pages under a "More" disclosure.

**6. No `aria-current="page"` in the shared Header.**
KidsNav sets it; Header doesn't — screen-reader users can't tell which page they're on in main/teens/youth navs. Inconsistent between siblings. (Header *does* close the drawer on route change ✓ and has `aria-expanded` ✓.)

**7. Drawer accessibility gaps (all sites).**
No focus trap, no Escape-to-close, body scroll not locked while open, focus not moved into/restored from drawer. Kids' mobile menu does have `aria-hidden` toggling ✓ — again inconsistent between siblings.

## P2 — Should fix

**8. Duplicate nav source-of-truth, already diverged.**
`Header.tsx` carries its own `teensNav`/`youthNav`; `TeensSubNav.tsx` carries *another* pair (with sub-item maps) whose arrays are **dead code** — only its announcement strip is imported. They've already diverged (Header has Gallery + Parents; SubNav doesn't; SubNav youth lacks Creators/Graduates). One shared module or deletion.

**9. Label/destination mismatches.**
Teens: "Media" → `/teens/resources` while a separate "Gallery" exists (three visual/audio destinations, overlapping semantics); "Ministry" → `/teens/activities`. Youth: "Growth" and "Community" are vague single-word labels for distinct pages; "Creators"/"Graduates" are niche sub-pages occupying top-level slots while 7 items get truncated at 1024 (they should be the first candidates to move under "More"/footer).

**10. Action-name drift across the family.**
Main "I'm New" / kids header "Join Us" + drawer "Plan Your Visit" (two names for the same `/kids/contact`) / teens-youth "Contact" + "Join Teens/Join Youth". One verb per action, consistently (skill: consistent action naming).

**11. "Group" label is insider vocabulary** (main nav) — "Our Churches" is plainer and matches the switcher's mental model (flagged in the general critique; still open).

**12. Kids cross-site links break the family pattern.**
KidsNav mobile ends with "Teens →", "Youth →" (arrow-suffixed labels) while every other site uses the chip switcher ("Teens", "Youth", "Main"). Also a left-chevron icon as "back to main site" is ambiguous affordance (back? collapse? previous?).

**13. Brand-block inconsistency.**
Main brand reads "Central Church 3 / Port Harcourt · Zone 3" — no "CE"/"Christ Embassy" anywhere in the header; kids/teens/youth all carry the full "CE Central Church 3 …" name. At 1024px the sub-lines wrap to 4–5 stacked lines (screenshots), driving the height chaos.

**14. Numbered markers in kids' mobile menu** (`01…14`) — decorative sequence for a non-sequential list (AI-tell per the design skill); harmless but it's the kind of detail that reads generated.

**15. Constant `animate-pulse` on the "live" dot** isn't gated by `prefers-reduced-motion`, and the dot implies a live state that's always on (the /online page computes real live state — reuse it or drop the pulse).

## P3 — Polish

- **Sign-in pill wraps to two lines** at 1024–1100px (visible in screenshots) — symptom of #2/#13.
- **Flash of wrong auth state**: Sign-in pill renders before `/api/auth/me` resolves, so signed-in members see "Sign in" blink on every cold load — gate with a `loaded` flag.
- **No breadcrumbs** anywhere; depth recovery relies on the back button (kids lessons/quiz nesting is 3 deep).
- **Footer ↔ nav duplication without "Group" coverage in main nav drawer**: main drawer lists churches but not the group/churches pages the footer carries.
- **MemberNav/AdminNav**: consistent with the family pattern, but they inherit the same no-`aria-current` issue.

## What's genuinely good (verified)

- Contextual single-nav-per-site works: each site presents exactly one main nav, no competing headers (kids suppresses the global header cleanly).
- Dynamic switcher correctly excludes the current site and updates per context ✓.
- Drawer closes on navigation ✓; `aria-expanded` on toggles ✓; kids sets `aria-current` + `aria-hidden` ✓; skip-link present on kids ✓; drawer carries real contact info (phones/address) ✓.
- CTAs are contextual and sensible (Watch Live/Plan Your Visit · Contact/Join Teens · Contact/Join Youth).
- Kids' icon+CTA cluster (search, back-to-main, Join Us) is the right *idea* — it just doesn't fit the phone viewport (#1).

## Priority fix order

| # | Fix | Why first |
|---|-----|-----------|
| 1 | Kids `.brand__name` shrink/hide at ≤480px + actions priority | Menu is *unusable* on phones |
| 2 | Nav overflow policy: never rely on invisible scroll — collapse to "More" or move switcher to utility strip at <1280 | Core nav truncated at common widths |
| 3 | Switcher into utility strip (or dropdown) visible from `lg` | Core feature missing in laptop band |
| 4 | Drawer grouping + caps (~12 links), share nav data module | 25-link drawer, diverged duplicates |
| 5 | `aria-current` + focus trap + Esc + scroll-lock | A11y parity with kids |
| 6 | Naming sweep (I'm New/Join/Contact, Group→Our Churches, Growth/Community labels) | Family consistency |
