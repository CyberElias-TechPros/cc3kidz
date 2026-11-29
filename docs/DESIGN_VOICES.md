# The Three Design Voices — one church, three accents

The layouts (PR #7: Word → New Life → Gather → Grow → Go) and the palette (PR #8: navy/gold/white with meaning) are canon. This document fixes the third dimension: **the visual voice of each site** — so future pages inherit a system, not improvisation.

## Shared grammar (all sites)

| Token | Value | Rule |
|---|---|---|
| Display type | DM Serif Display (self-hosted) | Headlines and scripture; never body text |
| Body type | Plus Jakarta Sans 400–800 | Everything else |
| Easing | `--ease-glory: cubic-bezier(0.22,0.61,0.36,1)` | Every entrance/hover; gentle, no bounce; `prefers-reduced-motion` honored globally |
| The Word visible | `VerseLine` component (`src/components/VerseLine.tsx`) | KJV, full sentence, honest reference; set in display serif italic; gold-ink reference on light, gold on dark |
| Colour | `docs/COLOR_SYSTEM.md` | Gold = the Spirit's offerings; accents only in appointed seats |

## Main — "The Hymnal" (`kl-*`)

Navy · gold · white only. Read like print at worship-folder scale.

- **Buttons:** pill + hard offset "seal" — `.btn--stamp` (`4px 4px 0 #080f1f`) on section-primary actions. The seal says *this is the door*.
- **Cards:** rounded 16–24, hairline border, one soft elevation.
- **Scripture micro-lines** under section headings (Matthew 18:20 at Gather, Romans 10:17 at Grow, Psalm 126:3 at Testimonies).

## Teens — "The Magazine" (`lw-*`, `ce-*` tokens)

The navy-gold foundation plus the joy accents in their appointed seats.

- **Buttons:** pill + soft gold glow — the only glow on the site, reserved for the Word CTAs.
- **Cards:** one anatomy everywhere — icon chip → title → line → link; hover lift answers the hand (`--ease-glory`).
- **Events wear Go:** coral top rule on every event card; event meta in coral-ink.
- **Scripture:** Psalm 133:1 at Gather.

## Youth — "The Poster" (`youth-swiss-*`)

Midnight ramp · restrained gold · ivory silence. Swiss grid, numbered chapters.

- **Chapters:** sections number themselves — `01 — OUR HEART`, `02 — UPCOMING EVENTS`, `03 — IN PICTURES`, `04 — LOVEWORLD PLATFORMS`, `05 — YOUR NEXT STEP` (the closing Visit is an invitation, not a chapter).
- **The gold rule:** every eyebrow carries a 30px gold rule beneath it — one motif repeated through the page.
- **Buttons:** near-sharp 6px radius, solid, no shadow — print confidence.
- **Cards:** nearly square (4px), rule lines; hover is a 2px lift with a gold border whisper.
- **Scripture:** 1 Timothy 4:12 at Our Heart, Isaiah 60:1 at the Visit close (light tone).

## Children — same foundation at a child's eye-level

Yellow-soft/blue-soft carry the ivory role; the Word and the salvation door stay gold. Governed by `docs/COLOR_SYSTEM.md` and the kids layout; no separate voice document yet — add one when the children's home is next redesigned.
