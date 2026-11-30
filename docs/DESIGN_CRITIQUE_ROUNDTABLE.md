# The Design Roundtable — ten masters critique the four sites

*Two rounds. First, each design engineer speaks in their own mannerism, on their own expertise. Then the same ten speak again — with one change: they are working as though Pastor Chris Oyakhilome were reviewing the work with them.*

**The work under review** (state at main `fd9dfab`): four homes — Main (`kl-*`), Teens (`lw-*`), Youth (`youth-swiss-*`), Children — one spiritual order (Word → New Life → Gather → Grow → Go), one palette (navy `#0E1B33` / gold `#C6A04A` / white, accents with meaning), two self-hosted font families (DM Serif Display, Plus Jakarta Sans), `--ease-glory` easing, `VerseLine` scripture lines. Measured facts the roundtable worked from:

| Fact | Main | Teens | Youth | Kids |
|---|---|---|---|---|
| Served HTML | 129 KB | 104 KB | 99 KB | 74 KB |
| `<img>` per home | 29 | 33 | 37 | 14 |
| Inline style objects (source) | **110** | **79** | 33 | 22 |
| Muted grays in use | `#5b6b80`×10, `#64748B`×13, `#475569`, `#33415C`, `text-muted` — five different "muted" answers |
| Border radii in use | 4px (youth) · 6px · 10px · 14px · 16px · 18px · 24px · 999px — eight answers |
| Axe (wcag2a/2aa/21aa/22aa) | all four homes **CLEAN** |
| Known heavy asset | `service-congregation.jpg` 575 KB sits beside its own `.webp` twin at 66 KB |
| Slider | autoplay 5.2s, pause button, `role="region"`, honors `prefers-reduced-motion`; drawer has Escape + scroll-lock |
| Not announced | form errors have no `aria-live`; no skip-link pattern confirmed on every scope |

---

## Round One — their own mannerisms

### 1. Josh W. Comeau — the educator; tactile delight
"Oh, I *like* the stamp buttons. That hard `4px 4px 0` shadow on main's primary actions is the kind of tactile, almost-print detail that makes a page feel *authored* — it reads as a wax seal on a letter, and main is a hymnal, so: perfect metaphor. And `VerseLine` is a lovely idea — scripture set like print, not plastered like a banner.

But here's what I'd poke at as the guy who teaches hover states for a living: your delight is unevenly distributed. Main has the seal; teens has soft glow and hover lifts; youth has the gold rule — but the *interactive feedback* between them differs. A teen tapping a teens card feels the lift; a member on main feels… a border color change, maybe. And your focus styles — the keyboard answer to hover — I'd bet my course revenue they're default-blue outlines in places, fighting that navy. Delight should answer the keyboard as readily as the mouse."

**Suggestions:** (a) audit `:focus-visible` per scope — give each voice a focus ring that matches its grammar (seal-offset for main, gold glow for teens, gold rule for youth); (b) one micro-interaction budget per site — teens earns a hover-lift on *every* tappable card, main keeps stillness; (c) the cookie banner is stock — make it yours or shrink it; it's the first thing a first-time visitor meets.

### 2. Emil Kowalski — motion; springs, timing, ergonomics (Sonner, Vaul)
"Your motion problem isn't *too little* animation, it's *unowned* animation. You have `--ease-glory` declared — good — but I count transitions in teens' inline styles and page CSS that still use bare `all .3s` and default easings. An animation system is a contract: one duration scale (I'd say 120ms / 200ms / 350ms for you), one easing per class of motion (enter with `--ease-glory`, exit faster), and *no* transition without a reason.

Second: interruption. Your `HeroSlider` and `ChurchSlider` autoplay on a `setInterval` — what happens when a user clicks the arrow mid-cycle? If the timer isn't reset, the next auto-advance lands awkwardly fast. That's the kind of detail that separates 'has animation' from 'feels right'. And `DecisionForm`'s error and success states swap in without announcement or transition — state changes should be *felt*, not just rendered."

**Suggestions:** (a) reset autoplay timers on manual navigation; (b) define the duration scale as tokens and sweep every `transition:` onto them; (c) animate the drawer with transform, not layout properties, and make open/close asymmetric (fast open, faster close); (d) success/error in `DecisionForm` gets a subtle height-animate + `aria-live` (see Sara).

### 3. Rauno Freiberg — hyper-polish; the details are the design
"The screenshots are good. The *gaps* betray you. I see `gap: .6rem` next to `gap: .8rem` next to `gap: '1rem'` in the same section; `fontSize: '.82rem'` beside `.8rem` beside `13px`; `#5b6b80` and `#64748B` used interchangeably for the same role. None of these is a bug. Together they are *texture noise* — the page looks 95% and feels 85%.

Also: your `teens` hero CTA row and your `lw-pill` chips have different corner languages on the same screen (999px pills against 18px cards against a 3px coral rule). Pick per voice: pills for actions, fixed radii for surfaces, rules for accents — and never mix within one component. And the little things: slider dots at 24px is *excellent* (keep); the `↗` external-link glyph should exist in one component, not be re-typed per card."

**Suggestions:** (a) tokenize the muted role — one `--ink-muted` per scope, alias the rest; (b) spacing scale: 4/8/12/16/24/32 only; sweep the three main pages; (c) an `<ExternalGlyph/>` and one `Pill` component; (d) hover the *card*, not the *link inside the card* — unify.

### 4. Paco Coursey — minimalist typography & primitives (cmdk)
"Your typography wants a scale and doesn't have one. I read `0.62rem`, `0.66rem`, `0.68rem`, `0.7rem`, `0.72rem`, `0.75rem`, `0.76rem`, `0.8rem`, `0.82rem`, `0.85rem`, `0.88rem`, `0.9rem`, `0.92rem`, `0.95rem`… those are *nine* sizes doing three jobs. A type scale is an opinion: caption / label / body / emphasized / heading. Everything else is drift.

Line-height also runs free (1.15 to 1.8 in one page). Set two reading rhythms: tight for display, 1.55 for body — nothing else. And a gift from my corner: this is a church site with 123 routes and dense navbars; a **command palette** (⌘K → 'salvation', 'foundation school', 'give', 'cell near me') is the most respectful navigation you can offer a determined visitor. It would also let you keep those navbars calm — you just proved you want them calm."

**Suggestions:** (a) five-step type scale per voice, tokens not literals; (b) two line-heights, tokens; (c) `cmdk`-style palette on all scopes — one primitive, four skins; (d) tabular numerals for times/dates (`font-variant-numeric: tabular-nums`) — service times should not wiggle.

### 5. Sara Soueidan — accessibility & SVG architecture
"Let me start with credit, because it's earned: 24px slider hit areas, `role="region"` + labels on the carousel, a *pause* control on autoplay, Escape + scroll-lock on the drawer, `aria-current` on nav, CLEAN axe runs at four homes. That's better than most church sites I audit.

Now the honest list. One: `DecisionForm` — the most important form in the whole system — announces errors *visually only*. Wrap error and success in `aria-live="polite"` and move focus to the confirmation heading on success. Two: your decorative glyph icons (`✦ ♦ ◉ ★`) are text nodes inside colored chips — screen readers will happily read them; they need `aria-hidden` or real SVGs. Three: the vertical rail on youth's hero (`JESUS · PEOPLE · PURPOSE`) is `aria-hidden` — good — but the *color-only* distinction of active slider dots fails if someone is colorblind; your `.on` state should differ in shape, not just hue. Four: SVG strategy — today icons are emoji/unicode and a couple inline SVGs; if you're going to have icons, have an *icon system* (one sprite, consistent stroke, `currentColor`)."

**Suggestions:** (a) `aria-live` on DecisionForm + focus-to-confirmation; (b) `aria-hidden` all decorative glyphs; (c) shape-differentiated slider dots; (d) one inline-SVG icon set (stroke 1.75, `currentColor`) replacing unicode symbols site-wide.

### 6. Adam Wathan & Steve Schoger — Refactoring UI; utility-first discipline
*(Schoger speaks; Wathan nods.)* "One hundred and ten inline style objects on the main home page. Seventy-nine on teens. Every one of those is a token that isn't a token. You've *declared* a palette and a scale — then written `fontSize: '0.82rem'`, `color: '#5b6b80'`, `padding: '1.1rem 1.2rem'` straight into JSX 200+ times. Refactoring UI rule one: **start with a system, then deviate on purpose** — you're deviating by accident, 200 times.

And hierarchy: several sections differentiate by *size alone* when weight + color would do (your own hymnal voice proves it — the stamp buttons carry hierarchy with weight and shadow, not size). The bento gallery caps, the event rows, the stats band — could each lose 30% of their decoration and gain authority."

**Suggestions:** (a) freeze new inline styles; convert the three homes to utility classes or scope tokens, one section per PR; (b) hierarchy checklist per card: does it use weight/color before size? (c) delete one decoration per section until it hurts, then put the best one back.

### 7. Jen Simmons — intrinsic layout; editorial design on the web
"I came expecting a church bulletin and found — on youth — an actual *editorial* grid. The numbered chapters, the asymmetric hero, the rail: that's the closest to real web-native editorial design I've seen on a ministry site. Main's hymnal instinct is also right: centered, calm, print-derived.

Where I'd push: you lean on `repeat(auto-fit, minmax(...))` everywhere. It's honest work — but it *averages* your layouts. Your teens pillars should never collapse to one column of four identical cards; a magazine would run 2+1 with the fourth spanning. The youth events could take a 3-track grid where one event is *the* event. And container queries exist now: your cards should respond to their *container*, not the viewport — a card in a sidebar shouldn't pretend it's full-width."

**Suggestions:** (a) one named-grid per signature section (teens pillars 2+1; youth events 3-track with a lead); (b) `@container` on cards, so components adapt locally; (c) `text-wrap: balance` on every display heading — lines should break like a designer set them.

### 8. Una Kravets — modern CSS; color spaces; browser-native
"Hex is fine; `oklch()` is better — and yours is a *theological* palette, so perceptual uniformity matters: in OKLCH, your navy ramp `#0E1B33 → #080F1F` becomes two stops on one lightness/hue axis, and the gold ink (`#7a5c00`/`#8F6E2A`) resolves as the same gold, chroma-clamped — you'd *see* that they're one family, and `color-mix(in oklch, …)` would give you hover states without new hex codes. Also: cascade layers. You have four scope stylesheets fighting the cascade with specificity hacks (`!text-gold-ink`, inline overrides) — `@layer reset, base, scope-main, scope-teens, scope-youth` would retire a class of bugs. And `:has()` would let you do 'card containing an external link gets the ↗' without a component."

**Suggestions:** (a) re-express the canonical palette as OKLCH tokens (keep hex aliases for older browsers); (b) adopt `@layer` in the four scope sheets; (c) `color-mix()` hovers — no more hand-picked hover shades; (d) feature-detect `@container`/`:has()` where Jen's upgrades land.

### 9. Jhey Tompkins — creative coding; CSS wonder
"Two words: *that shader*. A WebGL wash on main and youth heroes — on a *church* site — is exactly the kind of subtle wonder I want more of the web to attempt. My question is always the same though: does the wonder serve the story? On main, mostly yes — it reads as light through stained glass. On youth it's 0.12 opacity behind a photo — honest, but then why is it there? Either let it speak in one hero moment or let it rest.

What I'd *add* — carefully: scroll-driven animations are CSS now (`animation-timeline: view()`); your `ScrollReveal` JS could become pure CSS in the supporting browsers, and *degrade silently*. One candidate moment per site, not five: main — the seal pressing in on the final CTA; teens — the coral rule drawing itself across event cards on first view; youth — the gold rule under eyebrows extending on scroll. And `view-transition` API on the scope switcher (Main → Teens) would make *moving between the churches* feel like walking between halls of one building."

**Suggestions:** (a) one scroll-tied moment per home, CSS-first; (b) `@view-transition` on the four-scope navigation; (c) shader gets one hero moment or gets quiet; (d) 3D nowhere — this is a church, not a pen demo. (I said what I said.)

### 10. Lynn Fisher — inventive responsive; CSS art
"I reverse-engineered your mobile experience the way I'd reverse-engineer a single div: the main hero re-stacks, the youth rail disappears (`aria-hidden` friend, you collapse gracefully), teens goes single column at 900px — all competent. But competent is a word I use about other people's sites. Nobody here has *art-directed* mobile; you've *stacked* it. The hymnal on a phone could set the hero title like a book cover; the magazine could flow the TeeVo block like a cover story with a pull-quote; the poster could keep one fragment of its rail — a single vertical word — at every width. Responsive should be a *re-composition*, not a collapse.

And there's a 575 KB JPEG sitting next to its own 66 KB WebP twin. We'll let Addy shout about that, but from an art direction view: that file *is* your visual credibility. Serve the twin."

**Suggestions:** (a) per-breakpoint *art direction* (grid re-assignments, not stacks) on the three signature sections; (b) retire the 575KB jpg; (c) one pure-CSS decorative element per voice (main: the hairline seal motif; teens: the coral rule; youth: the rail word) drawn in CSS, not images.

---

## Round Two — the same ten, guided by Pastor Chris Oyakhilome

*The craft is the same; the judge is different. Each master now measures their own counsel against the ministry's aim: the Word leads, souls are conserved, all things decently and in order, glory not noise, excellence as worship.*

**Comeau, guided:** "The delight budget gets re-prioritized: the most important interactive moment on every site is the **salvation door** — so the tactile attention I'd spend anywhere goes there first. The seal on 'New Life in Christ' should press and settle like something *confirmed*. Joy belongs to the Gospel, but whimsy never touches the prayer itself."

**Kowalski, guided:** "Motion now has a hierarchy of reverence: nothing animates in front of the Word; the Today's Word band is *still* — it is read, not watched. And the conservation circuit's states (decision sent → welcomed) deserve the most careful motion on the site: a soul's first confirmation should feel like a hand on the shoulder — gentle enter, unhurried."

**Freiberg, guided:** "'Decently and in order' is my detail doctrine now. The five muted grays and nine type sizes are not a style problem anymore — they are *order* problem, and order is scripture here (1 Cor 14:40). The first sweep I'd run is the one that makes every page say the same thing the same way — because the message is one."

**Coursey, guided:** "My command palette earns its keep: a distressed parent typing 'salvation' at midnight must land on the prayer in one keystroke. Typography stops being taste and becomes * legibility of Scripture* — the VerseLine lines get the best reading rhythm on the page, because that's the text that matters."

**Soueidan, guided:** "Accessibility becomes explicit theology: love your neighbor as yourself includes the neighbor who cannot see the gold on white. My `aria-live` fix on DecisionForm is now the *first* item, not the fifth — a soul's decision must be announced and confirmed. And 'the least of these' includes the old phone on 3G — so Lynn's image debt is mine too."

**Wathan & Schoger, guided:** "Sincerity is the design principle now: 'not with eye-service' — no decoration that exists to impress. The 110 inline styles become a stewardship issue: a system is *maintainable by the team God has* — the next volunteer developer inherits clarity, not cleverness. Simplicity so the Word is the ornament."

**Simmons, guided:** "Editorial layout becomes *giving Scripture room to breathe*: the VerseLine sections get their named grids — the verse never crowds, never wraps awkwardly mid-thought. The magazine layout on teens exists to make the day's TeeVo feel like the cover story, because the Word *is* the cover story."

**Kravets, guided:** "Color as theology, now literal: gold reserved for the Spirit's offerings is *easier to keep* in OKLCH — one chroma axis, clamp the noise. And `prefers-reduced-motion` stops being an a11y checkbox and becomes courtesy to the widow on the old phone: modern CSS that degrades silently is love in the cascade."

**Tompkins, guided:** "Wonder is welcome — God's house should be beautiful (Psalm 96:6) — but every moment of visual wonder must point past itself to Him. One shader moment, one scroll moment per site, and none of them delay a click toward Christ by a single frame. If a pen-demo trick competes with the Gospel for attention, it goes."

**Fisher, guided:** "Art direction on mobile is now *reaching the many*: most of Port Harcourt meets these sites on a phone. The hymnal as a book cover on a 360px screen is not vanity — it's the front door where the people actually are. And serving the 66KB twin over the 575KB jpg is stewardship of a young man's data plan."

---

## The consensus & the order of work

**All ten would sign these** (highest confidence, highest value):

| # | Item | Owner voices | Effort | Status |
|---|---|---|---|---|
| 1 | `aria-live` + focus management in `DecisionForm` | Soueidan, Kowalski | S | **BUILT** ✓ (welcome block `aria-live`, success focuses heading, errors `role=alert`) |
| 2 | Retire `service-congregation.jpg` (575KB) → WebP everywhere | Fisher, Osmani¹ | S | **BUILT** ✓ (jpg deleted; events/ministries data now serve the 66KB webp) |
| 3 | Muted-gray consolidation: one `--ink-muted` per scope | Freiberg, Coursey | S | **BUILT** ✓ (token per scope; 23 inline literals swept; cream surfaces keep #475569) |
| 4 | Type scale tokens (5 steps) + 2 line-heights; sweep literals | Coursey, Simmons | M | **BUILT** ✓ (--text-2xs/xs/sm/base/md; 122 inline sizes swept; display sizes stay per-voice) |
| 5 | Autoplay timer reset on manual navigation | Kowalski | S | **BUILT** ✓ (both sliders' clock resets on any slide change) |
| 6 | `:focus-visible` grammar per voice | Comeau, Soueidan | S | **BUILT** ✓ (gold ring default; teens glow; youth offset rule; verified computed) |
| 7 | Decorative glyphs `aria-hidden`; inline-SVG icon set | Soueidan | M | **PARTIAL** ✓ (all glyph chips hidden on teens/kids; the SVG icon *system* remains a follow-up) |
| 8 | Inline-style → tokens conversion, one section per PR | Wathan/Schoger | L | **PARTIAL** ✓ (muted + type now tokens — ~145 inline objects tokenized; structural conversion remains multi-PR) |
| 9 | Named grids for signature sections + `text-wrap: balance` | Simmons | M | **BUILT** ✓ (teens pillars 2+1 editorial; youth events 1.5fr lead; balance on h1–h3) |
| 10 | `@view-transition` across the four scopes | Tompkins, Freiberg | S | **BUILT** ✓ (progressive; unsupported browsers just navigate) |

¹ *From the framework bench — see below.*

**The framework bench, in one line each** (their counsel is already partly in the repo): **Dan Abramov** — "your dual-path store and DAL are sound; keep server components as the default and the client islands small." **Evan You** — "your token layer wants to be *one* file per scope, compiled, not four sheets." **Rich Harris** — "the 129KB of HTML on main is mostly repeated payload; leaner is quieter." **Ryan Carniato** — "the sliders are fine-grained enough; don't add reactivity you don't need." **Guillermo Rauch** — "your Next.js is idiomatic; ship the image fix and the preview env stays fast." **Addy Osmani** — "575KB jpg beside a 66KB webp is the performance story; fix it and check CWV on mid-tier Android." **Kent C. Dodds** — "21 tests is a start; the forward-only pipeline test is the pattern — test the *rules* users can break."

**If Pastor Chris reviews this document:** items 1, 2 and 5 go first — a soul's decision announced properly, the poor man's data respected, the Word never interrupted. Then 3, 4, 6 — decently and in order. Then the rest, "being mindful of the poor" and joyful all at once.

*"Let all things be done decently and in order." — 1 Corinthians 14:40 (KJV)*


---

## Execution note (same session)

The consensus list above was executed in one PR (branch `arena/ef4e301e-cc3kidz`). Verification: tsc fresh ✓ · lint ✓ · vitest 21/21 ✓ · build ✓ · axe CLEAN on /, /teens, /youth, /kids, /salvation · decision E2E (announced + focused) ✓ · focus ring computed gold ✓ · the cream-surface contrast regression the sweep introduced was caught by axe and corrected (#475569 on #F7F6F2).
