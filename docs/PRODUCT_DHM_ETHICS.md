# DHM, the habit loop's ethics, and the sprint — one page

*Companion to `PRODUCT_ROUNDTABLE.md` (consensus items 9 and 10). Pinned product doctrine.*

## DHM — how the church system must be different (Gibson Biddle, guided)

**1. Delight — the joy of the Lord as the product's tone.**
The daily Word with streaks and quizzes is the delight candidate. Finished, not imagined: the trigger ships (opt-in), the streak surfaces with encouragement ("Day 4 — faithful, not by might"), and the reward is always the Scripture itself.

**2. Hard to copy — trust is the moat.**
Any church can publish sermons. Almost none can offer: a conservation pipeline that is *forward-only* (a soul is never demoted, never lost in a queue), a Foundation School certificate a stranger can verify in one URL, giving with POP upload and recorded receipts, an audit log on every pastoral action. Character as competitive advantage — which is really just *"let your yea be yea"* (James 5:12).

**3. Margin — more Gospel per naira.**
Stewardship, not profit: every naira traceable, every fund honored, the follow-up funnel ensuring the harvest already paid for (outreach, events, platforms) is actually conserved.

## The habit loop's ethics (Nir Eyal, guided)

The daily-Word loop (trigger → action → variable reward → investment) exists to make the Word daily bread. The lines we will not cross:

1. **Opt-in only.** No member is subscribed by default; the toggle is plain language: *"Bring the Word to me daily."*
2. **The notification carries the Word itself** — title + scripture reference + the direct link. Never a nag, never a teaser.
3. **Encouragement, never loss-aversion.** No "your streak dies in 3h!" A fallen streak reads as *"grace for a fresh start."* The design must never compete with its own reward.
4. **No dark patterns near giving.** The giving flow is never gamified, urgency-baited, or emotionally leveraged.
5. **Measure kindness.** Success is *did they read*, not *did they open*. KR2 counts members with a synced 7+ day streak — faithfulness, not notifications sent.

## The sprint — how the trigger's assumption gets tested (Jake Knapp)

Riskiest assumption: *"If we bring the Word to members' doors daily, they will actually read it."*

- **Monday (map):** the habit loop on paper; agree the target: members who read 4+ days in the sprint week.
- **Tuesday (sketch):** the trigger variants — morning notification carrying scripture; streak surfaced on member home; quiz as the action.
- **Wednesday (decide):** pick ONE; write the interview script (pastor, teen, mother, designer, developer).
- **Thursday (prototype):** the card and toggle already exist — tape the flow to a real phone; no code beyond what shipped.
- **Friday (test):** five real members, tea, honest reactions. Verdict: ship to all, re-shape, or drop. No zombie prototypes.

The lazy-cron heartbeat (`src/lib/daily-word.ts`) ships *behind* the opt-in toggle — it delivers nothing until a member asks for it.
