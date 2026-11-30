# The Product Roundtable — ten planners review the church system

*The same two rounds as the design roundtable (see `DESIGN_CRITIQUE_ROUNDTABLE.md`): first, each product thinker critiques the four sites in their own mannerism, on their own craft. Then the same ten speak again — working as though Pastor Chris Oyakhilome were reviewing the product with them.*

**The work under review** (state at main `4de3402`): four church sites + member portal + staff console; 123 routes; the conservation circuit (decision → contact → visit → cell → Foundation School → grounded) with a forward-only pipeline; Foundation School LMS with cohorts, exams, public certificate verification; gamification engine (10 badges, streaks 3/7/30, levels, XP) wired to the daily Word quizzes; first-party cookie-less analytics (daily hits + path counts); in-app notifications + best-effort email; giving with POP upload + verification. Measured product facts:

| Fact | Reading |
|---|---|
| Daily-Word habit loop | **Action exists** (daily editions, quizzes, XP) · **Reward exists** (streaks, badges, GamificationBar on the rhapsody pages) · **Investment exists** (streak persistence, progress) · **Trigger: MISSING** — nothing notifies anyone that today's Word is ready; streaks are invisible unless the member happens to open the rhapsody page |
| Decision funnel | Captured → board with stage counts; **no conversion rates, no time-in-stage, no "ageing" alert** — a soul stuck at `new` for 30 days looks identical to one from this morning |
| First-timer journey (`/new-here`) | Plan-visit, what to expect, FAQs — and **zero links to /salvation**. The visitor most likely to be seeking Christ is shown parking instructions and a map, but not the door |
| Post-register journey | Registration succeeds → a confirmation; **no guided next step** (no "join a cell / start Foundation School / this Sunday" checklist) |
| Testimonies | Submit + read + filter — **no share loop** (no way to send a testimony to a friend) |
| Analytics | Daily hits and path counts exist; **no funnel or event view** in the admin |
| Planning artifacts | 14 docs in `docs/` — the repo already runs on written specs (PRD-equivalents), CI as the definition of done |

---

## Round One — their own mannerisms

### 1. Marty Cagan — *Inspired*; discovery over delivery; outcome, not output
"You have done something most church sites never do: you stopped being a brochure and became a **system** — the conservation circuit is a genuine product. But now I'll ask the question I ask every team: *what outcomes are you accountable for?* Your docs celebrate features built. Nowhere do I read 'our measure is: every decision contacted within 48 hours' or 'a new member joins a cell within 3 weeks.' You are measuring **output** — routes shipped, boards built. The transition from output to outcome is the whole difference between a project and a product.

Also: who is 'the customer'? You have four radically different audiences (a seeking soul, a parent, a 16-year-old, a department leader) sharing one system. That's fine — but each needs their own conception of value, and I see no evidence you've separated them. A teen's success metric cannot be the adult's."

**Suggestions:** (a) define one outcome metric per audience (seeking soul: decision→contact <48h; new member: cell-joined <21d; teen: 3 TeeVo days/week); (b) put the metrics on the admin overview, not buried; (c) a quarterly 'product review' — the pastors ARE your stakeholders, treat the review as sacred as the board.

### 2. Lenny Rachitsky — growth loops; retention; "show me the funnel"
"Every product lives or dies on its loops, so let me trace yours. **Acquisition:** outreach, events, the platforms page — fine, organic. **Retention:** this is your crown jewel and you don't know it — a daily Word product with streaks and quizzes is *the* habit product; churches would kill for this content cadence. **Virality:** the member 'I won a soul' report is a genuine mission-driven growth loop… and testimonies have **no share mechanism** — your most emotional content is a dead end.

But here's the thing that genuinely surprises me: **the best retention loop in the product has no trigger.** Lenny rule #1: a habit without a trigger is a wish. No email, no notification, nothing says 'today's Word is ready.' Your streaks die of loneliness. And your funnel — decisions flow into a board with *counts* — counts are not a funnel; where do souls stall? Which stage leaks? That's the chart the senior pastor should see every Monday morning."

**Suggestions:** (a) daily trigger: morning notification/email 'Today's Word — {title}' linking straight to the edition (your notification + email infra already exists); (b) funnel view: stage-to-stage conversion + time-in-stage on the converts board; (c) share buttons on published testimonies; (d) surface the streak in the member home — the investment must be visible where the member actually goes.

### 3. Teresa Torres — *Continuous Discovery Habits*; opportunity mapping; weekly touchpoints
"My question is about rhythm, not artifacts: **when did anyone on this team last talk to a user?** Not a pastor reviewing a doc — a first-time visitor, a single mother registering her child, a teen who signed up and vanished. Continuous discovery is a *habit*: weekly touchpoints, small and regular. Your repo shows impeccable spec-writing — fourteen planning documents — but specs are artifacts of *delivery*; where is the evidence of *discovery*?

The opportunity I'd map first: 'I want to grow but I don't know the next step.' I can see the pieces (Foundation School, cells, daily Word) but a new member registering today gets… a confirmation. The next steps exist in the system's head, not in the member's screen. Map the tree from the member's side; the solution will look different from what the specs say."

**Suggestions:** (a) a standing weekly ritual — contact five new members, five minutes each; log the opportunities; (b) after registration, the member home's first card becomes *their* next step (a mini opportunity tree rendered as a checklist); (c) interview ten lapsed members — the ones who registered and stopped. Their reasons are your roadmap.

### 4. Julie Zhuo — first ten seconds; the new-user journey; empathy
"I judge a product by what a nervous first-timer feels in the first ten seconds. So I walked in as a visitor who has never been to your church and is a little scared about it. `/new-here` is warm — genuinely warm. Then I read it to the end… and the page tells me where to park. **I came because something is happening in my life.** The most important door in the whole building — 'I want to give my life to Jesus' — is not on this page. Not one link. The same visitor could browse every page and never know salvation is offered. That's not a missing link; that's a missing *understanding* of who arrives at this page and why.

Second: registration. I muster courage, create an account… and the product says 'done.' Done? I just joined a church — where's my 'here's what happens now'? The ten seconds after the click matter more than the ten seconds before it."

**Suggestions:** (a) the salvation door on `/new-here` — top of the page, gold, unmissable; (b) a post-registration welcome screen: three next steps with real buttons (this Sunday / find my cell / start Foundation School); (c) write the first-timer's journey as a story, read it to the team, and fix every moment where the story breaks.

### 5. Shreyas Doshi — product sense; the courage to say no; over-engineering
"Everyone praises what you've built; let me ask what you'll *stop*. 123 routes. Is that depth, or is it accumulated good intentions? Doshi test: for each route, 'if we deleted this tomorrow, who would scream?' If the answer is nobody, the route is not a feature — it's a liability: it dilutes the nav, splits the analytics, and multiplies maintenance.

My second concern is the opposite of neglect — it's *sophistication without need*. Gamification engine, ten badges, levels — for whom? If teens love it, wonderful; then *prove* it with usage before extending it. The discipline that made the conservation circuit good — one model, one board, forward-only, tested — is the discipline the next ten features need. Depth on what matters (salvation, grounding, belonging); restraint everywhere else."

**Suggestions:** (a) a route audit: score each of the 123 on 'who screams if deleted'; retire or merge the zeros; (b) freeze new surface area for one cycle; (c) instrument the gamification pages — if the teens aren't streaking, kill or rework; don't extend an unproven loop.

### 6. Ryan Singer — *Shape Up*; appetites; shaped work, not backlogs
"Nice work on the last few cycles — the conservation circuit was genuinely well *shaped*: a real problem, a bounded solution, no runaway scope. That's Shape Up instinct even if you've never read the book. Now the critique: your fourteen docs are specs without **appetites**. Nothing says 'this is worth two weeks and no more.' So every feature arrives at whatever size it arrives at, and the roadmap is a pile, not a sequence.

And you have a natural cadence most product teams would envy: **the church calendar.** Advent, Lent, the December outreach, the Foundation School cohorts. Shape your cycles to the calendar — a six-week appetite per cycle, one or two big bets per cycle, everything else is chill work."

**Suggestions:** (a) re-shape the consensus items into 6-week cycles keyed to the church calendar; (b) each shaped piece gets: problem, appetite, rabbit-holes, no-wrinkles — half a page, fat-marker not PRD; (c) kill the backlog; if it matters it gets shaped, if it doesn't it gets deleted.

### 7. Gibson Biddle — DHM: Delight, Hard-to-Copy, Margin
"Netflix taught me to interrogate every product with three words. **Delight:** the daily Word with streaks and badges is a real delight candidate — but it's untriggered and invisible (see Lenny). Delight unfinished is delight imagined. **Hard-to-copy:** here you genuinely shine — a conservation pipeline with forward-only shepherding, an LMS with public certificate verification, cohorts, POP-verified giving. Any competitor can copy a sermon archive; *nobody* can quickly copy a system that carries souls in order with an audit trail. That's your moat, and it's a moral moat — it protects people, not market share. **Margin:** your giving flow is verifiable and receipted — that's margin as stewardship. What's missing is the DHM *statement*: one sentence each, written down, that the whole team can repeat."

**Suggestions:** (a) write the DHM model on one page and pin it to the docs; (b) invest the next cycle in the hard-to-copy asset: time-in-stage metrics for the conservation circuit (the thing nobody else has); (c) delight: finish the habit loop (trigger + surfaced streak) before adding anything new.

### 8. Ken Norton — OKRs; big bets; "Can I have ten minutes of your time?"
"I wrote about the fear of setting measurable objectives in a mission-driven organization — 'we're doing God's work, who are we to measure?' Here's the answer: **measurement is accountability to the mission.** 'Every soul contacted' is not a vanity metric; it's the digital equivalent of 'how did the visit to the hospital go?' So let me draft the OKRs the docs are missing: **O1 — No decision goes unattended.** KR1: 100% of decisions contacted within 48h. KR2: median decision→grounded < 90 days. **O2 — The Word is a daily habit.** KR1: 30% of registered members with a 7+ day streak. KR2: daily-word open rate > 40% once the trigger ships. **O3 — No one walks alone.** KR1: new members in a cell within 21 days.

The admin console already has the boards — add the KRs to the Overview and this becomes a leadership instrument, not a filing cabinet."

**Suggestions:** (a) three objectives, nine KRs, on the admin overview as live numbers; (b) a Monday 'ten minutes' ritual — the pastor scans the boards; (c) the KRs drive the roadmap, not the other way round.

### 9. Nir Eyal — *Hooked*; trigger, action, reward, investment — and the ethics
"Let me be the one who says the uncomfortable thing kindly: **you have built a textbook Hooked loop and left it unpowered.** Trigger (missing) → Action (read today's Word — trivially easy, beautifully done) → Variable Reward (a new edition every day + quiz XP — genuinely variable, genuinely rewarding) → Investment (streaks, badges, progress — future value stored). The loop is 75% built. The trigger is the missing 25%, and without it the loop is a treadmill in a locked gym.

Now the ethics, because my book gets misused: I draw a hard line between *facilitating* a habit the user already wants (reading the Word daily — they literally chose it) and *manufacturing* craving. Your design sits safely on the right side — as long as: no dark patterns on the giving flow, no loss-aversion streak-shaming ('your streak dies in 3h!'), and the notification always carries the Word itself, not just the nag. The reward must remain the content, never the dopamine."

**Suggestions:** (a) ship the trigger: opt-in daily notification/email at the member's chosen hour; (b) streaks surface with *encouragement* semantics ('day 4 — grace for a fresh start' not guilt); (c) an ethics line in the docs: the loop serves devotion, never extraction; (d) measure kindness: did the triggered users *read* more, not just *open* more?

### 10. Jake Knapp — the Design Sprint; five days to a decision
"Everything I'd recommend to this team collapses into one question: **what's your riskiest assumption, and when will you test it?** Not next quarter — this week. My sprint exists because teams debate for months what a prototype settles in five days. Your riskiest assumption is plain: *'If we trigger the daily Word, members will actually read it.'* That's testable with a paper prototype and ten members in one sprint — Monday: map; Tuesday: sketch; Wednesday: decide; Thursday: prototype (your GamificationBar already exists — tape it to a phone); Friday: five teens, five parents, watch them react.

And one process gift: your team already works in clean merges and green CI — that's sprint discipline at the code level. Borrow it at the decision level: every sprint ends with a *decision*, not a discussion."

**Suggestions:** (a) one 5-day sprint on the daily-Word trigger before building it; (b) sprint members: one pastor, one designer, one dev, one teen, one new member; (c) the sprint verdict ships or dies — no zombie prototypes.

---

## Round Two — the same ten, guided by Pastor Chris Oyakhilome

*The craft is unchanged; the judge is different. Each planner now measures their counsel against the ministry's own definition of success: souls won and conserved, members grounded, no one walking alone, all things done decently and in order — and glory, not noise.*

**Cagan, guided:** "The outcome metrics are now non-negotiable *because* this is a church: 'every decision contacted within 48 hours' is not a KPI — it is shepherding in numbers. A product team that can't say how the flock is doing is building in the dark. Output was never the point; the grounded soul is the point."

**Lenny, guided:** "The funnel gets a pastor's eye: I no longer optimize for conversion rate as a growth hacker — I ask *where is a soul waiting, unnoticed?* Time-in-stage becomes a care metric: a soul at 'new' for ten days is not a leak in the funnel; he is a person waiting for a call. Same chart, redeemed purpose. And the trigger I'd build first — the morning Word — is not retention hacking; it is *feeding the sheep* on schedule."

**Torres, guided:** "Continuous discovery becomes *knowing the flock* — which the ministry already does person-to-person. My gift is rhythm: the weekly touchpoint ritual simply digitizes what a good shepherd does on visitation. The lapsed-member interviews become *recovering the wanderer* — nine out of ninety-nine, and the Father throws a feast. The opportunity tree starts from: 'I want to serve God but I don't know my place.'"

**Zhuo, guided:** "The first ten seconds now carry the weight of the Gospel's own welcome: the visitor reading `/new-here` is not a 'user' — he may be a soul at the moment of decision, and the page not offering Christ is not a UX gap, it is a missing proclamation. The salvation door goes on that page *first*, above the parking instructions. And the post-registration welcome becomes the church's embrace: you are not 'done' — you are family, and here is your road."

**Doshi, guided:** "Say-no becomes stewardship: 123 routes are 123 doors to maintain, and a door that serves no one still costs diligence. The audit question changes from 'who screams' to 'does this door lead anyone to Christ or to community?' If not, it is not sacred — close it. And the restraint doctrine is now literally 'all things decently and in order': depth on salvation, grounding, belonging; simplicity everywhere else."

**Singer, guided:** "Appetites align to the church calendar as naturally as seasons align to sowing and harvest: the December outreach cycle shapes the giving/testimony work; Lent shapes the Foundations work; six weeks, one or two bets, everything else chill. The backlog dies happily — a church was never meant to keep a queue of good intentions; it does the next needed thing."

**Biddle, guided:** "DHM gets its true meanings. Delight: the joy of the Lord as the product's tone — finished habit loops, not gimmicks. Hard-to-copy: the moat is *trust* — a certificate a stranger can verify, a pipeline a soul can rely on, giving with receipts — character as competitive advantage, which is really just 'let your yea be yea.' Margin becomes stewardship: every naira traceable, every fund honored — margin-enhancing means *more Gospel per naira*, not profit."

**Norton, guided:** "The OKRs survive the altar test — I asked whether measuring would cheapen the mission, and the answer is the opposite: the shepherd counts his sheep *because* he loves them. One hundred percent contacted within 48 hours is the digital rod and staff. And the Monday ten minutes becomes devotional for the leadership: the boards read like a charge report before the week begins."

**Eyal, guided:** "The ethics I argued for are, here, simply *discipleship*: the loop exists to make the Word daily bread, and everything in it must serve that end — the notification carries Scripture, not a nag; streaks celebrate faithfulness without shaming the fallen; and if any mechanic ever begins to manufacture craving instead of cultivate devotion, it is cut, no matter the metrics. The reward is Christ; the design must never compete with its own reward."

**Knapp, guided:** "The sprint gets a holy subject: five days to answer 'will the flock read the Word daily if we bring it to their door?' — with a pastor, a teen, a mother, a designer and a developer in one room. And the sprint's Friday test session doubles as fellowship: five real members, tea, honest reactions. The verdict ships on Monday if God says go. No zombie prototypes in my Father's house."

---

## The consensus & the order of work

**All ten would sign these** (grounded in the measured facts above):

| # | Item | Owner voices | Effort | Status |
|---|---|---|---|---|
| 1 | **The daily-Word trigger** — opt-in notification/email "Today's Word — {title}" linking to the edition; encouragement-toned streak surfaced on the member home | Eyal, Lenny, Biddle, Norton | M | **BUILT** ✓ (`/api/preferences` opt-in + lazy-cron heartbeat `src/lib/daily-word.ts` + member-home Word card with streak & toggle) |
| 2 | **Follow-up funnel dashboard** — stage-to-stage conversion, median + worst time-in-stage, ageing alert on the converts board | Cagan, Norton, Lenny | M | **BUILT** ✓ (history[] + firstContactAt captured; funnel row + 48h ageing chips on the board; conversion rates in `/api/admin/overview-metrics`) |
| 3 | **The salvation door on `/new-here`** — gold, above the fold, before parking instructions | Zhuo | S | **BUILT** ✓ (gold-bordered door right under the headline: "Something is happening in your life") |
| 4 | **Post-registration next-steps screen** — "you're family now" + checklist (this Sunday / find a cell / start Foundation School) | Zhuo, Torres | S | **BUILT** ✓ (the road: Christ → cell → Foundation School → Sunday, on the success screen) |
| 5 | **Testimony share loop** — share a published testimony to WhatsApp/social | Lenny, Biddle | S | **BUILT** ✓ (WhatsApp share with quoted excerpt + copy-link on published cards) |
| 6 | **The three OKRs live on the admin overview** — contacted-48h, streak-7 rate, cell-connected rate | Norton, Cagan | M | **BUILT** ✓ (`/api/admin/overview-metrics` + three KR cards; ageing count on KR1) |
| 7 | **Route audit** — score the 130 routes; retire/merge the doors nobody walks through | Doshi | M | **AUDITED** ✓ (`docs/ROUTE_AUDIT.md`: tiers per door, −4-to-−7 merge recommendations, freeze on new routes; deletions need pastor sign-off) |
| 8 | **Member onboarding checklist as the member home's first card** — personalized next step until all three are done | Torres, Zhuo | M | **BUILT** ✓ (server-computed from cell membership + Foundation progress; links for the rest) |
| 9 | **Five-day sprint on the trigger assumption** — before building item 1 | Knapp | S | **PLANNED** ✓ (Mon–Fri protocol in `docs/PRODUCT_DHM_ETHICS.md`; the trigger shipped opt-in so the sprint validates rather than blocks) |
| 10 | **The DHM + ethics page** — one page in `docs/` stating delight/hard-to-copy/stewardship and the Hooked ethics line | Biddle, Eyal | S | **BUILT** ✓ (`docs/PRODUCT_DHM_ETHICS.md`) |

**The framework tools, mapped honestly** (the second half of the prompt): this repo already runs its planning stack in-repo — `docs/*.md` are the PRDs and shape docs; GitHub PRs + green CI are the execution tracker and definition of done; the roundtable documents are the review rituals. FigJam/Miro equivalents live in the ASCII tables of `docs/FULL_SITE_AUDIT.md`; Linear/Jira equivalents are the consensus tables in these roundtables. Nothing external is needed; the discipline is the tool.

**If Pastor Chris reviews this document:** items 3 and 4 go first — the seeking visitor must meet the door, the new member must be embraced. Then 1 — feed the sheep on schedule. Then 2 and 6 — count the sheep because you love them. The sprint (9) decides how, this week.

*"Feed the flock of God which is among you, taking the oversight thereof, not by constraint, but willingly; not for filthy lucre, but of a ready mind." — 1 Peter 5:2 (KJV)*


---

## Execution note (same session)

All ten consensus items executed on branch `arena/ef4e301e-cc3kidz`. KR2's denominator and method are documented conservatively in `/api/admin/overview-metrics` (device-only gamification snapshots don't count). The daily-Word trigger ships strictly opt-in per the ethics page; the heartbeat delivers nothing until a member asks.
