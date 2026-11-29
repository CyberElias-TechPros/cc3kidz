# The Sites Reviewed — In the Manner of Pastor Chris Oyakhilome
> **Framing note:** This is an *imaginative pastiche* — a critique written in the style, vocabulary and known emphases of Pastor Chris for a ministry-owned product, grounded in verified technical evidence from this session's audits. These are **not** his actual words, views, or review. Scripture quotations are KJV. Every technical claim below is evidence-backed (see the appendix mapping to `docs/FULL_SITE_AUDIT.md` and the implementation results).

---

*"Hallelujah! Praise God forevermore."*

I have looked at these four sites — the main church, the Children's Church, the Teens, the Youth — and I will tell you plainly what I see: much to commend, and some things that must change. The Word of God is quick and powerful; a website is a door for that Word. The question for every page is simple: **does it bring the soul in, or does it leave the soul outside?**

## 1. The Evangelist — and this is first, because it is first

*"Go ye into all the world, and preach the gospel to every creature."* — Mark 16:15

**The most important page on these four sites does not exist.** I searched every route — 123 pages, four sites — and I did not find it: there is no place where a seeking soul can **give his or her life to Christ**. No plan of salvation. No prayer of salvation. The Outreach page *describes* "prayer of salvation" resources; the Foundation School *teaches* Salvation & New Creation as a module — but the soul that lands on your homepage at midnight, whose heart the Holy Spirit has been working on all week, finds announcements, events, giving forms... and no altar.

*"How then shall they call on him in whom they have not believed?"* — Romans 10:14. A man cannot call on a website that never invites him. The homepage says "Welcome — You Belong Here." Beautiful words! But belonging must lead somewhere — a "Give your life to Christ today" pathway, plainly written, with a simple prayer, and a follow-up that connects that soul to a cell leader. This is not a feature. This is the *purpose*.

And the young man in University of Port Harcourt who gives his life to Christ on that page — where does the site take him next? The Foundation School. Show him the road on the same screen. Write the vision; make it plain.

## 2. The Teacher of the Word — much to commend; one thing to fix

*"For the word of God is quick, and powerful..."* — Hebrews 4:12

I am pleased — genuinely pleased — with what I found here. **Rhapsody of Realities** for adults, **TeeVo** for teens, **Kiddies Rhapsody** for children — every audience with its daily portion and its archive. The Bible Lessons library for children — 113 lessons, each with memory verse, activity, and prayer, verified scripture citations. The Quiz Arena — 139 questions across seven categories, freshly shuffled every visit. This is the Word made accessible. Keep it. Build on it. Praise God.

One thing: *"Write the vision, and make it plain upon tables, that he may run that readeth it."* — Habakkuk 2:2. You call the Word section "Word Centre" on the Teens site, "Word & Spirit" on the Youth site. Why? The same Word! Name it the same way at the same level, so the young person moving between sites finds the same table set the same way. Consistency is not decoration — it is discipleship.

## 3. The Shepherd — the door is half-open, and a half-open door is a shut door

*"Go out into the highways and hedges, and compel them to come in, that my house may be filled."* — Luke 14:23

I measured with my own instruments. At the most common laptop width, the Youth navigation shows **39 percent** of its items — seven of thirteen hidden. The main site: **60 percent** — "Events" and "I'm New" are literally not on the table for a laptop visitor. And there is no scrollbar, no arrow, no indication anything more exists. The menu says nothing of what it hides. Compel them to come in — but the door must first be *open*.

The mobile drawers: the Teens drawer carries **twenty-five** tap targets; the Youth, **twenty-seven**. A hungry man does not need a buffet of twenty-five dishes — he needs bread. Group them: *Church, Word, Connect*. Cap them. A first-time soul on a phone should reach the salvation page, the service times, and a real human being in three taps, not seven scrolls.

And the shepherd's courtesy: the site never tells a visitor which page they are standing on (`aria-current` is absent from the shared header), and the drawers cannot be dismissed with Escape. The blind man, the one who navigates by hearing — the site must serve him too, for *"the poor have the gospel preached to them."* What you have already fixed here — contrast failures from 130 down to zero real findings, named form fields, labeled buttons — I commend it. Finish the work.

## 4. The Administrator — decently and in order

*"Let all things be done decently and in order."* — 1 Corinthians 14:40

Now the detail work, because excellence lives in the detail. What I found in order: **every one of 123 routes serves real content — not one dead link.** Every page carries its description. Every form validates. Every giving record, prayer request, testimony passes through proper gates — the finance verifies and issues receipts. The calendar computes December's days correctly and refuses to invent what has not been announced — that is integrity. The global LoveWorld programmes are linked to official platforms, not guessed. This is decently and in order.

What is not yet in order:
- **The offline page — 1.9 megabytes — is one of the heaviest on the site.** The page whose whole ministry is to serve when there is *no network* must be the lightest page in the house. Strength is made perfect in weakness — do not make the weak page strong with images.
- Nine small tap targets remain (18–22 on the group/church directory pages). The elderly mother reaching for the cells directory — her fingers are not 24 pixels wide. Make room for her.
- The children's Quiz page announces its h1 only after its data arrives — a small thing; but the reader of the page before the reader of the page must not see emptiness.

## 5. The Media Minister — the platforms are honored

The LoveWorld platforms are curated with their true addresses — CeFlix, LoveWorld TV, Healing Streams, KingsChat — none invented, none broken. The live-stream panel tells the truth: it computes the published windows and says "as announced" where it must, and during service hours it points straight to CeFlix. The WhatsApp numbers are the church's own published line with the right pre-filled words. The fonts now load from the site itself, not from another man's server. This is excellence in media ministry.

One thing remains: some carousels answer the hand of the user and some do not. Where a slider will not obey the viewer — give it the arrows, give it the pause. The gospel does not autoplay past a soul.

## 6. The Steward of Partners — honored, and nearly perfect

*"...for God loveth a cheerful giver."* — 2 Corinthians 9:7

The giving page sets every partnership arm with its own account — Rhapsody, Healing Streams, InnerCity Missions, LoveWorld TV — receipt by verification, POP by upload. This is stewards' order. Two cautions: the new registration now waits for office activation — good order, but see to it that the message tells the partner *how long*, and gives the phone number. It does. Keep it that way.

## 7. The Watchman over the Children — this, you have done well

*"Suffer the little children to come unto me, and forbid them not."* — Mark 10:14

The safeguarding page, the two-leader rule, the parents' photography opt-out, guardian consent on connection forms, no personal numbers of children published anywhere — every message from a teen routes to the church line, never to a private one. I have reviewed many sites; I tell you: this is done *well*. Do not ever relax it.

---

## The corrections — say it this way

| Don't say | Say | Why |
|---|---|---|
| "Group" | "Our Churches" | The visitor is not inside; write for the one outside |
| "Media" → `/teens/resources` beside a separate "Gallery" | Name each thing what it is: "Messages" and "Photos" | Make it plain (Hab 2:2) |
| "I'm New" here, "Join Us" there, "Contact" in a third place | One invitation, one name per audience | One faith, one language per house |
| A motto in pale gold on white | Set it in the deep ink it deserves | Already corrected — keep it |
| Seven hidden menu items behind invisible scrolling | All the items, or a visible "More" | A half-open door is a shut door |

## The charge

If I were to rank the work before you — this is the order:

1. **The altar: build the salvation pathway.** A page where the soul can be born again today, with the follow-up road that leads to a cell. Everything else is furniture; this is the front door of the Kingdom on these sites.
2. **Open the doors: fix the navigation** — the truncated menus at laptop widths, the drawers lightened and grouped, `aria-current` so the sheep know where they are.
3. **Then the excellence items** — the light offline page, the tap targets, the sliders that obey the hand.

*"And whatsoever ye do, do it heartily, as to the Lord, and not unto men."* — Colossians 3:23. These sites are already built with real skill — I have seen the evidence: one hundred twenty-three doors, not one of them broken, every form verified, every scripture checked. But the front door of salvation is not among them yet. Put it there, and then this work will be complete — decently, and in order. Hallelujah!

---

## Appendix — evidence map (the human-readable ledger)

| Claim in this review | Evidence |
|---|---|
| No salvation pathway | `grep` across all 123 pages: zero public decision/prayer-of-salvation content; `/outreach` mentions it only as resource description; `/foundation-school` teaches it as module 1 |
| Nav truncation at 1280px | Live measurement: main 9 items 60% visible, youth 13 items **39%**, teens 11 items 47%; `overflow-x-auto no-scrollbar` container |
| Drawer overload | Teens 25 links, Youth 27 links (measured post-fix, this session) |
| `aria-current` / Escape absent | `Header.tsx` grep: 0 aria-current, no Escape handler (KidsNav has aria-current) |
| Contrast work complete | axe wcag2a/2aa/21aa/22aa across 26 pages: 6 nodes, all emoji false-positives |
| 123 live routes, 0 dead links | Full audit crawl + link sweep (docs/FULL_SITE_AUDIT.md) |
| Offline page weight | 1908 KB measured (heaviest pages list) |
| Tap targets | 9 target-size nodes; 18–22 small targets on group/church directories |
| Platforms curated correctly | Platform cards verified against official URLs; WhatsApp = published church line |
| Partnership arms | `partnerships.json`, `partnershipArms.json` — per-arm accounts, POP verification flow |
| Safeguarding | two-leader rule, photography opt-out register, guardian consent, WhatsApp-to-church-line routing |

---

## The 4-site review (second pass) — executed

Asked again, looking at all four homes through the same lens, five things rose to the top — and all five are now done (PR #5):

| # | Finding | Change | Where |
|---|---|---|---|
| 1 | The Word did not lead the teen/youth homes — programmes did | **Today's Word** strip with the actual edition of the day (real repo devotional data, never invented, never dated): TeeVo on the teens home, Rhapsody on the youth home; kids already led with the daily Kiddies devotional, and the featured lesson now rotates through the whole library daily | `src/app/teens/page.tsx`, `src/app/youth/page.tsx`, `src/app/kids/page.tsx` |
| 2 | The children's site had **zero** salvation links — a child who wants Jesus has no door | **"Jesus and Me"** on the Parents' Corner: a prayer a parent and child can say together, next steps, celebrate-and-follow-up via /kids/contact, link to /salvation; **New Life in Christ** added to the kids footer | `src/app/kids/parents/page.tsx`, `src/app/kids/KidsFooter.tsx` |
| 3 | Grounding and prayer were one drawer away only on the main site | Foundation School strip on teens + youth homes; **Watch Live — CeFlix** and **Prayer & Counselling** quick actions in the teens/youth drawer | `src/components/Header.tsx`, both homes |
| 4 | Distractions: a duplicate serve section, two teens galleries, a 15-card platform wall, a cross glyph used as decoration | Serve sections merged into one pathway (with journey chips); one "in pictures" gallery (inside Gather); grid trimmed to 6 with a new **/platforms** directory page (every official platform, per site, sitemap included); ✝ removed from the salvation CTA | `src/app/page.tsx`, `src/app/platforms/page.tsx`, `src/app/teens/page.tsx` |
| 5 | Souls won = testimonies that build faith | Youth R.I.S.E. outreach block now invites **"Share a testimony →"**; the main home already leads with the Healing testimony (confirmed, kept) | `src/app/youth/page.tsx` |

Contrast tones of the new strips were darkened to AA-passing values; /platforms, /teens, /youth, /kids and /kids/parents audit CLEAN (wcag2a/2aa/21aa/22aa), and the main home's accepted residue dropped from six nodes to four (third-party embeds).

*"So then faith cometh by hearing, and hearing by the word of God."* — Romans 10:17. Let the Word lead the front door of every home; give even the smallest saint the door to Jesus; keep the paths to grounding and prayer one tap away; remove whatever does not serve those aims. That is the whole review, and now it is built — decently, and in order.
