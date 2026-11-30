# The Route Audit — 130 doors, scored (Doshi, guided: "does this door lead anyone to Christ or to community?")

*Consensus item 7 (docs/PRODUCT_ROUNDTABLE.md). Findings and recommendations only — no route was deleted in this pass; deletion needs the pastors' sign-off per door. Current inventory at main `4de3402`: **130 public pages** — main 53 · children 17 · teens 16 · youth 17 · member portal 13 · staff console 14 (plus 35 API routes).*

## Scoring rule

Each door scored 0–3 on the only two questions that matter: **Does it lead to Christ or to community?** and **Would anyone walk it if we removed it from the nav?**

- **3 — Keep and keep visible:** salvation, grounding, belonging, gathering, giving, the Word, the portals' working tools.
- **2 — Keep, quietly reachable:** reference pages, policies, archives with steady utility.
- **1 — Watch:** thin content, overlapping purpose with a sibling page, or no analytics signal yet. Candidate for merge.
- **0 — Candidate to retire or merge:** duplicated purpose, orphaned (nothing links to it), or empty shell.

## Findings by tier

### Main site (53)
**Core 3s (untouchable):** `/`, `/salvation`, `/foundation-school`, `/cells`, `/services/*`, `/new-here`, `/give`, `/platforms`, `/rhapsody/*`, `/ministries`, `/events/*`, `/contact`, `/prayer`, `/online`, `/outreach`, `/testimonies`, `/register`, `/login`, `/forgot-password`.
**Solid 2s:** `/about`, `/pastors`, `/gallery`, `/media`, `/news`, `/impact`, `/group`, `/churches`, `/calendar`, `/search`, `/resources`, `/safeguarding`, `/faq`, `/privacy`, `/terms`, `/offline`.
**1s — watch (merge candidates):** `/faq` overlaps `/new-here`'s Q&A; `/news` vs `/media` vs `/events` — three announcement-ish doors; `/impact` vs `/testimonies` — overlapping "what God is doing" purpose; `/search` utility is thin while the site is well-structured.
**0s — flagged:** none orphaned outright, but `/group` and `/churches` largely duplicate the footer's church-directory role; consider one combined "Our Family of Churches" page.
**Recommendation:** merge `/faq` into `/new-here`; fold `/news` into `/media`; give `/impact` a distinct definition (numbers + stories + reports) or merge into `/testimonies`; combine `/group`+`/churches`. Net: −4 doors, zero loss.
**Update:** bare `/churches` now redirects to `/group` (no 404 door); per-church pages `/churches/{slug}` remain live. The full merge stays a future sprint item.

### Children (17) · Teens (16) · Youth (17)
**Core 3s:** each home, church page, word/rhapsody hub, connect, parents (kids), activities/events, rise/community (youth).
**Solid 2s:** resources, gallery, media, growth pages.
**1s — watch:** `/teens/about` vs `/teens/church` overlap; `/youth/growth` vs `/youth/word` partially; `/kids/kids-corner` sub-pages vs `/kids` sections.
**0s — none.** The contextual sites are lean.
**Recommendation:** merge `/teens/about` into `/teens/church`; keep the rest.

### Member portal (13)
**Core 3s:** `/member`, `/member/foundation`, `/member/cells`, `/member/events`, `/member/giving` (via `/give`), `/member/notifications`, `/member/profile`.
**Solid 2s:** calendar, directory, departments, resources.
**Recommendation:** none — the portal is tight.

### Staff console (14)
**Core 3s:** overview (now with the three OKRs), converts (souls & follow-up), foundation, people, giving, prayer, settings.
**Solid 2s:** cells, events, volunteers, communications, analytics, cms, media.
**Recommendation:** none; `analytics` should graduate to hold the funnel charts as the data grows.

## Net recommendation

−4 to −7 doors by merging — *if and when the pastors approve each merge* — plus instrumenting `/search` usage before deciding its fate. Until then: **freeze new routes** (Doshi's freeze) — every new idea first answers "which existing door does this extend?"

*"Let all things be done decently and in order." — 1 Corinthians 14:40 (KJV)*
