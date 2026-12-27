# LinguaViva: Go-to-Market Plan

Dec 8, 2026 · @Elizabeth Visser

## Summary

LinguaViva can launch as a paid subscription in **June 2027**, about six months from now, after two free testing rounds in February to April. The learning product is already strong: 8 complete courses, 62 more outlined, and a polished lesson flow. What is missing is everything around it: your own domain, working accounts, payments, a way to lock premium lessons, legal pages and a dashboard for you.

The plan in one line per phase:

1. **Foundations (Dec to early Jan):** source code in a repository, domain, business and legal basics, image and content audit.
2. **Make it a real app (Jan to early Feb):** accounts and saved progress on Supabase, lessons served from the server, hosting, analytics.
3. **Private alpha (Feb):** 15 to 25 hand-picked people, free, to find bugs and Italian errors.
4. **Closed beta (Mar to Apr):** 150 to 300 free users from a waitlist, a new course every two weeks, payments built in the background.
5. **Founding members (May):** payments switched on, beta users offered a lifetime discount.
6. **Public launch (June):** free tier plus Premium, launch week, then steady growth.

Recommended setup: **Supabase** (EU region) for accounts and data, **Paddle** as merchant of record for subscriptions and VAT, **PostHog** (EU) for analytics, and a small **admin area** inside the app. Running costs stay around €60 to €120 a month before revenue. The biggest risk is not the technology but producing enough well-checked Italian content.

## Where the product stands

The current LinguaViva page is a finished learning experience, but it runs entirely in the visitor's browser, so nothing in it can be sold yet. The app already contains code for Supabase sign-in and nine data tables, but no Supabase project is connected, so every learner's progress lives only in their own browser.

| Area | What exists today | What is needed to sell it |
| --- | --- | --- |
| Courses | 8 complete: Pompeii, Ancient Rome, Renaissance, CRISPR, Pasta and Pizza, LEGO, Italian Brands, Dragons | 15 to 20 complete courses by launch; 62 are outlined as "coming soon" |
| Adventures | Leonardo, Cleopatra, Galileo, Odyssey, Desert Island, three Expeditions outlined | At least one finished Adventure as a launch highlight |
| Levels | Mostly A1 and A2; one B1 and one B2 lesson | More B1 content for learners who outgrow the start |
| Lesson features | 8-stage lesson journey, tap-a-word glosses, read-aloud, My Atlas, Pattern tracker, My Words | Keep as is; fix what testers report |
| Audio | Device voices through the browser; quality varies by phone | Pre-recorded audio per sentence for a consistent native sound |
| AI writing review | Built, but it calls an `/api/review` service that does not exist here, so it stays hidden | A small server function that calls Claude, with a daily limit per user |
| Accounts and progress | Sign-in screens and tables for profiles, lesson results, grammar progress, mistakes, notes, word cards, enrolments, journeys and Atlas items | A live Supabase project so progress follows the learner across devices |
| Payments | None | Checkout, subscription status, cancel and withdraw buttons |
| Premium lock | None: all lesson text ships inside one 2.4 MB page, so anyone can read it | Premium lessons served from the server only to paying users |
| Hosting and domain | Lives as a claude.ai artifact | Own domain, own hosting, installable on phones |
| Legal | No privacy policy, terms or cookie notice | All three, plus the EU withdrawal button |
| Images | 185 files; credits recorded for most | Three photos are marked "source not recorded yet" and need a licence or a replacement |

## Timeline

*Chart: Paid launch in June 2027, after two free test rounds (go-to-market timeline · 7 phases, launch 7 June 2027)*

LinguaViva phases by month, December 2026 to June 2027\
Phase 0: Foundations\
Make it a real app\
Course production\
Private alpha (free)\
Payments and admin build\
Closed beta (free)\
Founding members (paid)\
Public launch\
Free testing with real users

Course production runs underneath everything from January; payments and the admin area are built while the free beta runs, so they are ready for the founding-member month.

## Phase 0: Foundations (8 Dec to 9 Jan)

The first five weeks clear the things that would block or embarrass a launch later. None of them needs users.

**Code and product**

- [ ] Make sure you have the app's source project, not only the published page. The artifact holds a compiled bundle; editing that directly is slow and fragile. Put the source in a private GitHub repository.
- [ ] Split lesson content out of the app code into one data file per course. This is the step that later makes the premium lock possible.
- [ ] Choose the name and domain. Search the EU (EUIPO) and Benelux (BOIP) trademark registers for "LinguaViva" first; language businesses often use similar names.

**Business**

- [ ] Register with the KVK as a sole trader (eenmanszaak) if you have not yet, and open a separate business bank account.
- [ ] One session with a bookkeeper about VAT. The Dutch small-business scheme (KOR) applies up to €20,000 a year, and digital services to consumers in other EU countries switch to their VAT rules above €10,000. A merchant of record (see Payments) takes over most of this.

**Legal and content**

- [ ] Privacy policy, terms of use and a cookie notice. Sign the data processing agreements of Supabase, PostHog, Paddle and Anthropic.
- [ ] Image audit: a licence and credit for every photo; replace the three unrecorded ones.
- [ ] Review the courses about real brands and people (LEGO, Adidas vs. Puma, Theranos, Elon Musk, Formula One): factual tone, no logos, a disclaimer like the one already on the LEGO course.
- [ ] Set a minimum age in the terms. Courses such as "The Science of Sex", "Cities of Sin" and the insults lesson suit 16+ rather than children.
- [ ] Find a native Italian reviewer, paid per course, to check every lesson before it goes live.

## Subscriptions, payments and the backend

The existing React app stays the front end; a few hosted services around it handle accounts, money and content. Because the app already expects Supabase, that is the natural backend.

*Diagram: Premium lessons unlock only when Paddle marks a subscription active (LinguaViva backend · app, Supabase, Paddle, Claude, PostHog)*

Learner · phone or laptop\
PostHog (EU) · analytics, replays\
You, the founder · /admin dashboard\
LinguaViva app · React web app, installable · hosted on Vercel\
Paddle · checkout, VAT, receipts · cancel and withdraw\
Supabase, EU region\
Accounts · email link, Google, Apple\
Database with access rules · progress, words, results · subscriptions · premium lessons, locked\
Server functions · Paddle webhook, AI review · admin actions\
Claude API · Haiku 5.5 writing review\
Upgrade\
usage events\
webhook\
views and admin actions

Paddle's webhook writes the subscription status; the database's access rules read it before handing out a premium lesson.

**The pieces**

| Piece | Service | What it does |
| --- | --- | --- |
| App hosting | Vercel or Cloudflare Pages | Serves the app on your domain; installable on phones as a web app (PWA) |
| Accounts and data | [Supabase](https://supabase.com/pricing), EU region | Sign-in by email link, Google or Apple; the nine existing tables plus `subscriptions`, `courses`, `lesson_content`, `feedback`, `beta_invites` |
| Payments | [Paddle](https://www.paddle.com/pricing) as merchant of record | Checkout, VAT in every country, receipts, refunds, customer portal for cancelling |
| Server functions | Supabase Edge Functions | Paddle webhook, AI writing review, admin actions |
| AI writing review | Claude Haiku 5.5 through the Claude API | Corrects learners' written answers; Premium only, with a daily cap |
| Audio | A text-to-speech service, generated once per sentence | Stored files served to the app; device voice as fallback |
| Analytics and errors | [PostHog](https://posthog.com/pricing), EU cloud | Funnels, retention, session replays, error tracking, in-app surveys |
| Email | Resend or Loops | Welcome, beta invites, course announcements |

**How a subscription works**

1. A learner creates a free account; Supabase creates their profile.
2. They tap Upgrade; the app opens Paddle checkout with their user id attached.
3. Paddle takes payment (card, iDEAL or Wero, PayPal) and charges the right VAT.
4. Paddle calls your webhook function, which writes the plan and status to the `subscriptions` table.
5. A database rule (row-level security) lets that user read premium rows in `lesson_content`. Free users only ever receive free lessons.
6. Cancelling, withdrawing or a failed payment sends another webhook; the status changes and access ends at the period's end.

**Why the premium lock must live on the server:** today every lesson's text is inside the page itself. A paywall that only hides buttons can be bypassed in a minute with the browser's developer tools. Premium lessons have to be fetched from Supabase after the access check.

**Paddle, Stripe or Stripe Managed Payments**

| Option | Fee | Who handles VAT and disputes |
| --- | --- | --- |
| Paddle | 5% + $0.50 per payment, no monthly fee | Paddle, as the legal seller |
| Stripe Managed Payments | Stripe's card fee + 3.5% | Stripe, as merchant of record in 80+ countries; local EU processing is still in private preview |
| Stripe Billing on its own | Card fee only (EU cards typically 1% to 3% + €0.20 to €0.30) | You: VAT registration and filing, chargebacks |

Recommendation: **Paddle** now, because it removes VAT filing for a one-person business. Check at sign-up that iDEAL or Wero is offered, since that is how about 75% of Dutch online purchases are paid. Revisit Stripe when revenue is large enough for the fee difference to matter.

## Admin backend and dashboard

Start with the dashboards your services already include, then build one admin area inside the app during the beta, when you know which numbers you check every day.

**Day one, nothing to build**

- **Supabase dashboard:** browse users and tables, run queries, fix data by hand.
- **Paddle dashboard:** revenue, monthly recurring revenue, refunds, failed payments, churn.
- **PostHog:** sign-up funnel, retention curves, session replays, survey answers.

**Your own admin area (built in March)**

A `/admin` section of the app, shown only to accounts with `role = admin`. It reads from database views, so it adds no new service.

| Page | What you see | What you can do |
| --- | --- | --- |
| Overview | Sign-ups, learners active in the last 7 days, paying subscribers, monthly revenue, trial-to-paid rate, churn | Pick a date range |
| Learners | Search by email; plan, join date, last active, courses started and finished | Grant free beta or gift access, export or delete a user's data on request |
| Content | Every course with its status and, per lesson stage, how many learners finish or drop off | Switch a course between draft, beta, free and premium |
| Feedback | In-app feedback and bug reports with the page they came from | Mark as fixed, reply by email |
| Beta | Invite codes, cohorts, survey answers | Create and revoke codes |
| AI usage | Writing reviews per day, cost, heaviest users | Change the daily cap |

The content page doubles as your publishing tool: a new course goes in as draft, beta testers see it first, then you switch it to premium or free.

## Testing with free users

Two free rounds come before anyone pays: a small alpha to find what is broken, then a larger beta to learn whether people come back. Beta users get full Premium access free until launch, keep their progress, and are offered a founding-member price.

### Private alpha: 9 to 28 February

- **Who:** 15 to 25 people you can talk to directly: friends learning Italian, people from a language course, and two or three native Italians to catch language errors.
- **How:** a WhatsApp or Discord group; watch five people use it live on a video call without helping them; PostHog session replays for the rest.
- **What you learn:** does sign-up work on every phone, can people find their first lesson, which Italian mistakes slipped through.
- **Ready to move on when:** no bugs that block a lesson, and at least 7 in 10 testers finish their first lesson.

### Closed beta: 2 March to 26 April

- **Who:** 150 to 300 learners from a waitlist on a simple landing page.
- **Where to find them:** r/italianlearning and other learner forums, italki and language-exchange communities, Italian learner groups on Facebook, the Istituto Italiano di Cultura in Amsterdam, Dante Alighieri Society chapters, Italian teachers in the Netherlands and Belgium, "Italiaans leren" groups.
- **Access:** invite codes from the admin area, released in waves of about 50 so problems surface early.
- **Rhythm:** a new course every two weeks, a short email every week, in-app surveys after day 7 and day 30.
- **Pricing research:** in week 6, ask what people would pay (a four-question price survey) and which "coming soon" courses they want next.

**Beta targets** (starting assumptions, adjust after the alpha)

| Measure | Target |
| --- | --- |
| Finish a first lesson on the day they join | 60% or more |
| Still active in week 2 | 35% or more |
| Still active in week 5 | 20% or more |
| Lessons per active learner per week | 3 or more |
| Would be "very disappointed" without LinguaViva | 40% or more |
| Say they would pay the planned price | 30% or more |

If the numbers fall well short, extend the beta and fix the weakest step rather than launching on schedule.

### Founding members: 27 April to 31 May

Payments go live for beta users first, with a founding price locked for as long as they stay. This tests checkout, receipts, the cancel and withdraw buttons and the webhook with real money but friendly customers. Aim for 50 or more paying members before the public launch.

## Pricing and plans

A proposed starting point is **€8.99 a month or €59 a year**, with a generous free tier. That sits just under the big apps' monthly prices and pushes people toward the yearly plan. Confirm it with the beta price survey.

| Plan | Price | What it includes |
| --- | --- | --- |
| Free | €0 | First lesson of every course, two complete courses, My Words up to 100 words |
| Premium monthly | €8.99 / month | All courses and Adventures, unlimited My Words, AI writing review, audio downloads |
| Premium yearly | €59 / year | Same as monthly, about €4.90 a month |
| Founding member | €39 / year, kept for life | Beta users and the first 500 subscribers |

**What competitors charge** (US prices, late 2026)

| App | Monthly | Yearly |
| --- | --- | --- |
| Super Duolingo | about $13.99 | about $95.99 |
| Babbel | $17.95 | $107.40 |
| LingQ | $14.99 | $119.99 |

**Fees per payment with Paddle:** about €0.90 on a monthly payment (roughly 10%) and about €3.40 on a yearly one (roughly 6%), because the fixed $0.50 weighs heavily on small amounts. That is another reason to promote the yearly plan.

**Dutch subscription rules to design for**

- Cancelling online must be as easy as signing up online.
- Since 19 June 2026, EU consumers must have a clearly visible online withdrawal button for their 14-day withdrawal right. For digital content, the right ends early only if the learner explicitly agrees at checkout to start immediately.
- After a first fixed term, a Dutch consumer subscription may only continue indefinitely with at most one month's notice. Ask your bookkeeper or Paddle how the yearly plan renews for Dutch customers.

## Launch and growth

LinguaViva's edge is the topics: it is Italian for adults who find drills boring and would rather read about Pompeii, CRISPR or the LEGO brick. Every channel should lead with a story, not with grammar.

**Positioning:** "Learn Italian through stories about history, science, business and culture." For adult learners at A1 to B1, often Duolingo leavers.

**Channels, in order of effort to payoff**

1. **Search pages:** the free first lesson of each course doubles as a public page ("Learn Italian with the story of Pompeii"). 70 courses means 70 pages that people search for.
2. **Short videos:** one surprising fact a day from the courses, read in slow Italian with subtitles, on TikTok, Instagram Reels and YouTube Shorts.
3. **Communities:** answer questions in learner forums and groups, share free lessons; no hard selling.
4. **Teachers:** a referral programme for Italian teachers and tutors (for example 25% of the first year) who recommend LinguaViva as homework.
5. **Newsletter:** a weekly short Italian story, free, with a link to the full course.

**Launch week (early June 2027)**

- Monday: open sign-ups and the free tier; email the waitlist.
- Tuesday: Product Hunt launch.
- During the week: posts in the communities used for beta recruiting, with founding members' quotes.
- Friday: first new Adventure released as the launch highlight.

**Phone apps later:** keep the installable web app at launch. Build native iOS and Android apps only once people are paying and staying, because the app stores add review time and their own fees.

## Content production

Going from 8 to 15 or 20 complete courses by June means finishing one course every 1 to 2 weeks, starting in January. Content, not code, sets the launch date.

**Every course goes through the same steps**

1. Outline the modules, which already exist for the 62 planned courses.
2. Draft the stories, exercises and grammar notes with Claude, at a set CEFR level.
3. Native Italian review: naturalness, errors, level.
4. Generate audio for every sentence.
5. Find and record licensed images.
6. Check it in a staging copy of the app on a phone.
7. Publish as beta for testers, then switch to free or premium in the admin area.

**What to write first**

- The courses beta users vote for. The "coming soon" cards can collect votes.
- One Adventure (Leonardo or the Odyssey) as the launch highlight.
- More B1 lessons, because almost all current content is A1 to A2 and paying learners need somewhere to grow.
- A spread across topics, so every visitor finds one subject they care about.

## Budget

The software costs are small: roughly €60 to €120 a month until revenue arrives. The real spend is the native reviewer and your own time.

| Item | Cost | Notes |
| --- | --- | --- |
| Supabase Pro | $25 / month | Includes 100,000 monthly active users and compute for one project; the free plan pauses after a week without use, so not suitable for real users |
| Hosting | €0 to €20 / month (approximate) | Vercel or Cloudflare Pages; check their commercial-use terms |
| PostHog | €0 | Free up to 1 million events and 5,000 session replays a month |
| Paddle | No monthly fee | 5% + $0.50 per payment, taken from revenue |
| AI writing review | A few dollars a month | Claude Haiku 5.5 costs $0.10 per million input tokens and $0.50 per million output tokens: about $0.0005 per review, so 10,000 reviews cost about $5 |
| Audio generation | One-off, roughly $1 per 30,000 characters | Google's Chirp 3 HD voices are $30 per million characters |
| Email service | €0 to €20 / month (approximate) | Free tiers cover the beta |
| Domain | about €15 / year (approximate) |  |
| Bookkeeper | one-off advice, then yearly return | Price varies |
| Native Italian reviewer | per course | The largest variable cost; agree a fixed price per course |

At €59 a year, about 25 yearly subscribers cover the monthly software bill.

## Risks and open decisions

| Risk | What it would cause | How to reduce it |
| --- | --- | --- |
| Source code not available | Every change made on a compiled bundle | Confirm in week 1; if missing, rebuild the project structure before anything else |
| Too little content by June | A thin catalogue, weak reviews | Weekly production slot from January; move the launch rather than ship half-finished courses |
| Italian errors | Learners lose trust quickly | Native review on every lesson; a "report an error" button in each lesson |
| Name already taken | Forced rename after launch | Trademark search in Phase 0 |
| Image or brand complaints | Takedown requests | Licence log per image; factual tone and disclaimers on brand courses |
| Free tier too generous | Few upgrades | Adjust after the founding-member month; the admin area makes this a switch, not a release |
| Privacy and AI | GDPR complaints | Cookie consent for analytics; say in the privacy policy that written answers are sent to Anthropic for the AI review |
| One-person bandwidth | Slow fixes during the beta | Waves of 50 testers; a fixed weekly fix day |

**Decisions for you**

- [ ] Paddle or Stripe Managed Payments
- [ ] Final prices for Premium and founding members
- [ ] What the free tier includes
- [ ] App language: English only at launch, or Dutch too
- [ ] Launch date: early June, or later if the beta targets are missed

## Sources

- [Stripe pricing (Netherlands)](https://stripe.com/nl/help/pricing) and [transaction costs for Dutch businesses](https://stripe.com/resources/more/what-are-transaction-costs-for-dutch-businesses)
- [Stripe Managed Payments](https://stripe.com/en-fr/managed-payments) and [how it works](https://docs.stripe.com/payments/managed-payments/how-it-works)
- [Paddle pricing](https://paddle.com/pricing) and [Paddle vs Stripe](https://paddle.com/compare/stripe)
- [Supabase pricing](https://supabase.com/pricing)
- [PostHog pricing](https://posthog.com/pricing)
- [Claude Haiku pricing](https://anthropic.com/claude/haiku)
- [Google Cloud Text-to-Speech pricing](https://cloud.google.com/text-to-speech/pricing)
- [Belastingdienst: KOR](https://belastingdienst.nl/kor) and [KVK: EU VAT rules for e-commerce](https://www.kvk.nl/internationaal/btw-regels-voor-e-commerce-in-de-eu/)
- [ACM: rules for cancelling contracts online](https://acm.nl/en/publications/information-for-companies/acm-guideline/guidelines-protection-online-consumer/rules-cancelling-contracts-online) and [Business.gov.nl: automatic renewal](https://business.gov.nl/regulations/automatic-renewal-subscription/)
- [Hogan Lovells: EU withdrawal button](https://www.hoganlovells.com/en/publications/eu-consumer-protection-law-update-new-mandatory-withdrawal-button-what-online-traders-need-to-know)
- Competitor prices: [ThePricer on Super Duolingo](https://www.thepricer.org/how-much-does-super-duolingo-cost/), [NerdWallet on Babbel](https://www.nerdwallet.com/finance/learn/how-much-does-babbel-cost), [Technobezz on Babbel's 12-month plan](https://www.technobezz.com/duolingo-vs-babbel), [StartupStash on LingQ](https://startupstash.com/alternatives/duolingo/)
