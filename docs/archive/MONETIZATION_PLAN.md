# Proof — Monetization plan (revision)

> **Archived.** Approved by the owner and merged into [PLAN.md](../../PLAN.md) on 2026-12-18, which is now the one plan. Kept for history; don't plan from it.

> **Status: proposed 2026-12-18, awaiting the owner's decisions (§10).**
> Revises [LAUNCH_PLAN.md](LAUNCH_PLAN.md) §5 ("Money") and Phase 4 items 3–6.
> Until the owner approves it, LAUNCH_PLAN.md stands. Once approved, this document
> becomes the authority on money and LAUNCH_PLAN.md §5 points here.
>
> **Dates and platforms** (revised 2026-12-18) are in [NATIVE_APPS_PLAN.md](NATIVE_APPS_PLAN.md):
> a native Android app on a shared Kotlin core, with iPhone and iPad using the web app from
> the Home Screen (no Apple fee, no Mac); the release and Pro on sale around 1 July 2027;
> launch posts in mid-July; and no money spent before 1 March 2027.
>
> Prices and fees were checked on 2026-12-18 and change often. Check them against
> each vendor's own page before acting on any figure (sources at the end).

---

## 0. What changed since September

- **The goal.** LAUNCH_PLAN.md priced Pro to cover costs (about $360/yr earned
  against about $100/yr spent). The owner now wants **some income** (decided 2026-12-18).
- **What's built.** Accounts, the AI allowance (5 actions a month free, unlimited on
  Pro), two-way sync with photos for Pro, and the Pro tag on profiles. The `plan` and
  `planExpiresAt` fields exist on `User`, and sync checks them.
- **What isn't built.** Any way to pay. Pro is set by hand on the server. Posting bake
  results (Pro) isn't built either.
- **Gaps in the September plan.** It doesn't cover sales tax or VAT, refunds, the
  legal pages a payment provider requires, or what happens to a subscriber's server
  data when Pro lapses. Today a lapsed account's synced cookbook stays on the server
  indefinitely, which breaks "the free tier stores nothing server-side".
- **The market moved.** Lemon Squeezy is winding down: no new sign-ups, and it stops
  processing payments on 31 March 2027. Google Play now allows external payment links
  in the US, but charges a fee on those sales.

---

## 1. The honest arithmetic

**Income depends on how many people use Proof far more than on what Pro costs.**
Price matters, but a good price on a few hundred users is still pocket money.

Assumptions: 4% of active users pay (freemium apps typically convert 2–5%); 80% choose
annual. Revenue is after Paddle's fees (§4) but before refunds, churn and income tax.
At the proposed prices that comes to about **$39 per subscriber per year**.

| Active users | Subscribers (4%) | Proposed prices (§2) | September prices ($3 / $24) |
|---|---|---|---|
| 300 (the 12-month target) | 12 | ≈ $470/yr | ≈ $280/yr |
| 1,000 | 40 | ≈ $1,580/yr | ≈ $940/yr |
| 3,000 | 120 | ≈ $4,730/yr | ≈ $2,820/yr |
| 10,000 | 400 | ≈ $15,800/yr | ≈ $9,390/yr |

Both columns are after Paddle's fees and exclude the optional founding price.

What follows from this:

1. **Price for the value, not the cost.** The new prices roughly double revenue at
   every size without changing who the free tier serves.
2. **Be able to take money before the launch posts** (LAUNCH_PLAN Phase 5). The launch
   is when the most people try Proof at once, so it's when the most people will
   upgrade, but only if there's something to buy.
3. **Distribution is the real income lever.** Income starts at a few thousand active
   users. Phase 5 matters more to money than anything in this document.

---

## 2. Pricing

**Proof Pro: $4.99 a month or $39 a year**, with annual preselected and shown as
"$3.25/mo, billed yearly".

**Optional: founding bakers.** $29 a year, kept for as long as the subscription runs,
for the first 100 subscribers or the first 60 days after launch, whichever ends first.
It rewards the early users who catch the bugs, and gives the launch posts something
true to say.

**No free trial.** A trial of sync means storing data on the server for people who
haven't paid, then deleting it. Instead, a **30-day money-back guarantee** (§5) does
the same job without the server-side storage.

Where this sits in the market (US prices, Sept–Nov 2026):

| App | Paid tier |
|---|---|
| AnyList Complete | $9.99/yr (one person) · $14.99/yr (household) |
| Paprika 4 Premium | $14.99/yr |
| Crouton | $24.99 once · Discover $14.99/yr |
| **Proof Pro (proposed)** | **$4.99/mo · $39/yr** |
| Plan to Eat | $5.95/mo · $49/yr |
| Samsung Food+ | $6.99/mo · $59.99/yr |

Proof is priced above the list-keeping apps because Pro includes cloud sync with
photos and unlimited AI, which cost money to run. It is priced below the meal planners,
which do more of the week for you.

Why not lower: a fixed fee of about 50¢ per charge takes 15% of a $4.99 month but only
6% of a $39 year. That's another reason to push annual.

---

## 3. What Pro includes

The rules still hold: **never charge for the behavior you want more of**, the bake log
stays the main character, and the free tier stores nothing on the server.

| | Free | Pro |
|---|---|---|
| Local cookbook, unlimited recipes | ✓ | ✓ |
| Offline, baking mode, timers, scheduler | ✓ | ✓ |
| Bake logs, photos, analytics | ✓ | ✓ |
| Publish, browse, fork, rate, comment | ✓ | ✓ |
| Export and import a backup | ✓ | ✓ |
| Cloud sync and photo backup across devices *(built)* | — | ✓ |
| AI import, restructure, substitutions, photographed pages *(built)* | 3/month, on Flash-Lite *(proposed; 5 today)* | Unlimited, on Flash |
| Post bake results on published recipes *(to build)* | — | ✓ |
| Pro tag on your profile *(built)* | — | ✓ |
| **New, proposed: the bake coach** | — | ✓ |
| **New, owner's request: What if** (swaps and amount changes, with the effect on the bake) | — | ✓ |

**The bake coach** (owner's decision, §10). The AI reads a recipe's bake history
(notes, ratings, what changed between attempts) and suggests one thing to change next
time. It uses the bake log rather than sidelining it, and it costs money per call, so it
belongs in Pro. Following "draw only what the data can support", it needs at least three
bakes of that recipe and says so when there are fewer.

**What if** (requested by the owner, 2026-12-18). Ask what happens to the bake if you
change one ingredient: **swap it** (bread flour for all-purpose) or **change the amount**
(50 g more flour). Proof answers with:

- **The numbers, worked out by the app, not the AI.** Hydration, salt and every baker's
  percentage, before and after, from `src/lib/bakersMath.ts`. When the flour isn't
  weighed, no numbers are shown, and the sheet says why (the reason `bakersMath`
  already gives).
- **The effect on the bake, from the AI.** Only what changes: dough feel, rise and oven
  spring, crumb, crust and browning, flavour, timing. Each gets a direction and one line.
- **How to compensate.** For example: "Use 360 g water to keep the dough as workable
  (75% → 72%)." The app recalculates any figure in a compensation itself and prints its
  own result, never the model's.
- **Try it next bake.** The change is saved as a planned variation on the recipe; the
  recipe itself isn't edited. The next bake uses it, and the bake log records the change
  and the prediction next to what happened. That keeps the bake log the main character:
  every What if ends in a bake you can learn from.

How it relates to what's already built:

- **The existing quick substitutions stay as they are**, on the free allowance (three
  swaps with a ratio, from the ingredient name alone). Taking a feature away from free
  accounts would be a bad trade. What if is the deeper version: it reads the whole
  recipe, handles amounts as well as swaps, and explains the effect.
- **Where it appears:** "What if…" in each ingredient row's menu on the recipe page. In
  baking mode's ingredients sheet it shows **for Pro accounts only**. Free accounts never
  see it mid-bake, because there's no selling mid-bake.
- **Server:** `POST /api/ai-what-if`, behind `requirePlan('pro')` and the AI burst
  limit. It sends the ingredients with groups, the method, servings, the change and the
  app's before-and-after figures, with the recipe fenced off as data as in
  `recipePrompt.ts`. Gemini's structured output fixes the answer's shape: `effects[]`,
  `compensations[]` and `caveats`.
- **Data:** the planned variation is stored on the local recipe (`nextBakeChanges`).
  The bake log stores `changes` and `predicted`. It's all local, and it syncs through
  the existing outbox for Pro accounts.
- **Tests:** the Pro gate (403 for free, 200 for Pro), model output that doesn't fit the
  shape, before-and-after figures, recalculated compensations, the variation carried into
  the next bake's log, and the option hidden in baking mode for free accounts.

The coach and What if feed each other: the coach suggests a change, What if says what it
will do, the next bake tests it, and the bake log records what happened for the coach to
read next time.

**Considered and rejected:**

- **Affiliate links** (flour, bannetons) in Shop or on recipes: an ad by another name. *No ads, ever.*
- **A recipe limit on the free tier**: the local cookbook costs nothing to host, and a
  limit would punish the exact behavior the app exists for.
- **Paywalled analytics or bake history**: that would demote the bake log.
- **Household or shared cookbooks**: needs sharing between accounts, which is the
  tenancy plumbing CLAUDE.md's scope limits rule out.

---

## 4. Who takes the money

**Recommendation: Paddle, as merchant of record.** Fallback: Stripe Managed Payments.

### Why a merchant of record

Depending on where you live, selling digital subscriptions to consumers abroad can
make you responsible for registering, charging and filing VAT or sales tax in places
you've never been. For sellers outside the EU and UK, that starts with the first sale
there. A merchant of record is legally the seller: it charges the right tax, files it,
handles invoices and chargebacks, and pays you what's left. For one person running
Proof on the side, that's worth a couple of points of fees.

Your own income tax on the payouts is still yours.

### The options

Cost per charge on a US card. Non-US cards add about 1.5% on most of these.

| Provider | Fee | On $39/yr | On $4.99/mo | Handles tax? | Notes |
|---|---|---|---|---|---|
| **Paddle** | 5% + 50¢ | $2.45 (6.3%) | $0.75 (15.0%) | Yes | Mature; hosted checkout and customer portal; reviews your site before approving it |
| Stripe Managed Payments | 3.5% + card 2.9% + 30¢ + Billing 0.7% | $3.07 (7.9%) | $0.65 (13.1%) | Yes | Only for businesses in about 37 countries; Stripe Checkout only |
| Polar | 5% + 50¢ (free plan), plus payout fees | ≈ $2.70 | ≈ $1.00 | Yes | Built for developers; cheaper only on paid plans at volume |
| Stripe direct + Tax | 2.9% + 30¢ + Billing 0.7% + Tax 0.5% | $1.90 (4.9%) | $0.50 (10.1%) | **No** | Stripe calculates tax; you register and file it yourself |
| Lemon Squeezy | — | — | — | — | Closed to new sellers; stops on 31 March 2027 |

### Why Paddle over Stripe Managed Payments

- It's cheaper on the annual plan, which is the one being pushed.
- It doesn't depend on your country being one of the ~37 Stripe supports.
- The hosted checkout overlay and customer portal mean almost no billing screens to
  build: no card forms, no invoice pages, no cancel flow.

**Paddle's catch is its approval review.** It wants a real domain (not
`onrender.com`), a visible price, and terms, privacy and refund pages that match the
account details exactly. Rejections over wording are common. Buying the domain is
already a prerequisite for account email (LAUNCH_PLAN §3), so this adds legal pages,
not a new blocker.

If Paddle turns the account down, use Stripe Managed Payments, provided your country
qualifies.

---

## 5. How it fits the app

### Where people can pay

- **The web app only.** The way in is Settings → Account → Plan, which opens a Pro
  `Sheet`: what Pro adds, the two prices, and Upgrade as the one paprika action. Upgrade
  opens Paddle's checkout overlay.
- **At the moment a free account reaches a limit**, and only then: the AI allowance at
  zero, the sync row, and posting a bake result. One line and one button. **Never in
  baking mode and never mid-bake.** No banners and no repeated nagging.
- **Prices go on the landing page** as a short section, not on a new pricing route,
  so the landing page stays the single Persuade surface. Paddle needs prices reachable
  from the site, and this meets that. Once real prices exist, update PRODUCT.md, which
  currently lists pricing among the things that must never be invented.
- **Legal pages:** `/terms`, `/privacy` and `/refunds`, chrome-free like the shared
  pages, linked from the landing page and Settings.
- **The Android app sells Pro through Google Play** (revised 2026-12-18, replacing
  September's "sell nothing inside the Android app"). Same prices; Google keeps 15%.
  RevenueCat reports those purchases to the server, and Paddle reports web purchases.
  **iPhone and iPad users buy on the web through Paddle:** with no App Store app, no
  Apple rule or cut applies. See NATIVE_APPS_PLAN.md §7.

### Server

- `POST /api/billing/webhook`: verifies Paddle's signature, then writes `plan`,
  `planExpiresAt`, `billingCustomerId` and `billingSubscriptionId` on `User`. Handles
  created, renewed, past due, cancelled and refunded.
- `POST /api/billing/portal`: returns a Paddle customer-portal link, where people change
  their card, switch plans or cancel.
- **One entitlement check.** Move `requirePro` out of `routes/sync.ts` into
  `middleware/` as `requirePlan('pro')` (LAUNCH_PLAN's name for it), shared by sync,
  posting bake results and the bake coach. `aiQuota.ts` already reads `plan`.
- **Failed payments:** Paddle retries the card itself. `planExpiresAt` is the paid-up
  date plus three days' grace.

### Client

- `usePlan()` already exists. Add `postBakeResults` (and `coach`) as Pro features.
- After checkout, refresh the session so the plan appears without signing out and in again.

### When Pro lapses (a gap to close)

- Sync stops. **The device keeps everything**: the cookbook is local-first, so a lapse
  never loses a recipe.
- The server copy and synced photos are **deleted 60 days after the lapse**, with an
  email at the lapse and another a week before deletion. Coming back within 60 days
  picks up where they left off. After that, a new first sync re-sends the cookbook
  from the device.
- This keeps "the free tier stores nothing server-side" true for former subscribers.
- Render's free plan leaves no room for a separate worker (LAUNCH_PLAN §5), so the
  cleanup runs once a day inside the web process, which is already kept awake.

### Refunds

30 days, no questions asked, through Paddle. This falls in Paddle's required 14–90-day
range and stands in for a free trial.

### Tests

Webhook signature (valid, forged, replayed), every plan transition, the grace period,
lapse cleanup at 60 days, and the Pro gate on each feature. As always, mock Paddle and
the server API, never the repository.

---

## 6. Tips and sponsorship

For people who will never pay for sync, self-hosters above all, but who want to support
the project.

- **GitHub Sponsors.** GitHub's docs say personal-account sponsorships carry no fee.
  It needs the repository public with a LICENSE, which is already an open gap
  (LAUNCH_PLAN Phase 5, self-host).
- **Ko-fi**, for bakers who don't use GitHub. Check its current fees before choosing it.
- **Where:** the README, `SELFHOST.md`, and one "Support Proof" row in Settings, on the
  web only. **Not in the Android app** (Play rules), not on recipe pages, not in
  baking mode.
- **What to expect:** small sums. This adds to Pro; it doesn't replace it.

---

## 7. Later: a printed cookbook (an experiment, not a commitment)

Proof's design is a printed cookbook you write yourself, so printing one is the obvious
next step. Lulu's Print API prints and ships single books on demand. It has no setup
or subscription fee: Lulu charges print cost, fulfilment and shipping, you set the
price, and the difference is yours. A baker's own recipes and bake notes as a real
hardback is a gift people buy.

It's heavy to build, because it needs a print-quality PDF typesetter. Park it until Pro
has paying users, then decide (§10).

---

## 8. Costs, revised

**The first 12 months after launch, at about 300 active users: ≈ $160–225**, covered
by 5–6 subscribers. That's Render Starter ($84), Gemini ($36–96, with the free-AI changes
below), Resend Pro for the launch month ($20), the domain ($12–20) and the DMCA agent ($6).
One-off on top: Google Play ($25, paid 1 March 2027). No Apple fee and no Mac: iPhone and
iPad use the web app. Paddle and RevenueCat charge nothing monthly at this size: Paddle
takes per-sale fees, Google keeps 15% of in-app sales, and RevenueCat is free under $2,500
a month.

**AI, not hosting, is the cost that grows.** Hosting stays cheap at every size. Without
the changes below, AI grows with every free account, not just with the people paying.

### Do these before anyone pays, at any size

1. **Make the backups real.** The nightly backup (`startMaintenanceCron` in
   `server/routes/maintenance.ts`) is written to the Render server's own disk, which is
   wiped on every restart and deploy. It also covers only the old Recipe, Note, BakeLog
   and Pantry collections: it skips accounts, published recipes and Pro cookbooks.
   Back up every collection to Cloudflare R2 each night instead (free within 10 GB).
2. **Rein in the AI bill.** Cut free accounts to 3 actions a month on Flash-Lite (next
   subsection). Pro has no cap today (`requireAi` lets Pro through): at the 10-a-minute
   burst limit, one runaway script could make about 14,000 calls a day (roughly
   $150–350). Add a soft cap, around 300 a month with an alert to you, and a monthly
   budget alert in Google Cloud billing.
3. **Move the server off Render's free plan** ($7/mo Starter). Render says free
   instances aren't for production.
4. **Pay for email in launch month.** Resend's free plan stops at 100 emails a day, and
   everyone who signs up past that can't confirm their account. Pro is $20/mo.
5. **Free:** Sentry's free plan for errors, and the domain behind Cloudflare's free plan
   so static files are cached.

### Free AI: 3 actions a month, on Flash-Lite (owner's request, 2026-12-18)

Free accounts get **3 AI actions a month instead of 5**, run on **Flash-Lite** instead
of Flash. The moderation checks move to Flash-Lite too. Pro stays on Flash, and the long
shared prompt (`recipePrompt.ts`, about 3,500 tokens) is cached, so the repeated part of
every Pro call costs about a tenth as much.

Monthly AI cost, applying each change on top of the one before:

| | 300 users | 1,000 | 3,000 | 10,000 | Saving |
|---|---|---|---|---|---|
| Today: 5 a month, everything on Flash | $8–20 | $26–65 | $75–188 | $250–625 | — |
| Free cut to 3 a month | $7–18 | $24–59 | $68–169 | $225–563 | ≈ 10% |
| …and free + moderation on Flash-Lite | $4–10 | $13–32 | $38–94 | $125–313 | ≈ 50% |
| **…and the Pro prompt cached** *(proposed)* | **$3–8** | **$11–27** | **$32–79** | **$105–263** | **≈ 58%** |

**Cutting the count alone saves little.** Most of the bill is Pro use and moderation,
and most free accounts don't use all 5 anyway. **The cheaper model is what halves it.**
The cut to 3 still matters in the worst case: if every free account used its whole
allowance, the most a free account could cost per month falls from about 12.5¢ (5 on
Flash) to about 1.5¢ (3 on Flash-Lite). At 10,000 users that worst case drops from
roughly $625 a month to $75.

**The risk is quality.** Recipe reading was tuned on Flash (§28 of CURRENT_FEATURES.md).
Before switching, run Flash-Lite over a saved set of imports and photographed pages. If
it reads them noticeably worse, keep imports on Flash for free accounts and move only
substitutions and moderation to Flash-Lite. That saves less, about 25–35%. Flash-Lite
is already the last fallback in `MODELS` (`server/services/gemini.ts`).

Assumptions: half of active users have accounts. Free account holders average 2 actions
a month with a cap of 5, or 1.5 with a cap of 3. Pro accounts use 25. Moderation runs
about 0.5 checks per active user a month. Per action: 1–2.5¢ on Flash, 0.8–2¢ with the
prompt cached, 0.2–0.5¢ on Flash-Lite. December 2026 prices, reported to double on
1 January 2027; the high ends allow for that.

When it's built: `FREE_AI_PER_MONTH` in `server/services/aiQuota.ts` goes from 5 to 3,
the route picks the model by plan, and the allowance copy ("3 of 5 left") follows the
constant. Tests: the new limit, model choice by plan, moderation on Flash-Lite.

### What changes at each size (per month)

Assumes 4% of active users pay, and the free-AI changes above.

| | 300 users | 1,000 | 3,000 | 10,000 |
|---|---|---|---|---|
| Server (Render) | **Starter $7** | Starter $7 | **Standard $25** | **2 × Standard $50** |
| Database (Atlas) | M0 free | M0 free | **Flex $8–30** | **M10 ≈ $60–85** |
| Photos | Cloudinary free | **Move to R2, free** | R2 ≈ $0–1 | R2 ≈ $1–3 |
| Email (Resend) | Free; **Pro $20 in launch month** | **Pro $20** | Pro $20 | Pro $20 |
| AI (Gemini) | $3–8 | $11–27 | $32–79 | $105–263 |
| Backups | **Nightly to R2, free** | same | **+ Flex snapshots** | **M10 backups** |
| **Total out** | **$12–17** | **$40–56** | **$87–157** | **$240–425** |
| **Revenue in** | ≈ $39 | ≈ $132 | ≈ $394 | ≈ $1,317 |

Costs take 18–44% of revenue. Profit reaches about $100 a month at roughly 1,200–1,500
active users, and about $500 a month at roughly 5,000–5,500. If a third of subscribers buy
in the Android app, where Google keeps 15%, revenue is about 3% lower than shown. No Apple
fee: iPhone and iPad use the web app (NATIVE_APPS_PLAN.md §4).

**What stops being enough, and what to do about it:**

- **300 users.** Render's free plan, Resend's free plan during the launch, the current
  backup, and Pro AI with no cap: all covered by the list above.
- **1,000.** Cloudinary's free plan: storage, bandwidth and resizing share 25 credits,
  and synced photos fill them. Its next plan is $89–99/mo, so move to R2 instead (a
  day's work behind `services/cloudinary.ts`), resizing photos on the device before
  upload since R2 doesn't resize. Worth paying for: a staging server (a second $7
  Starter with a free M0 in a separate Atlas project) to test billing and sync changes
  before customers see them.
- **3,000.** Starter's 512 MB and half a CPU, with Pro photo uploads and 500-record sync
  pages going through the server. Atlas M0 at about 70% full and capped at 100
  operations a second. Worth paying for: Sentry's paid plan if errors outgrow the free
  quota; M10 early if you want restores to any point in time.
- **10,000.** One server instance. Rate limits held in memory and daily jobs inside the
  web process: with two instances, each would count separately and run the jobs twice.
  Keep rate limits in MongoDB, and lock the daily jobs so only one instance runs them.
  Flex isn't enough for 400 paying customers' cookbooks, so move to M10. If AI goes above
  about 30% of revenue, cut the free allowance from 3 to 2.

Prices for Render, Atlas, Cloudinary, R2, Resend and Gemini come from third-party
summaries (sources below). Check each provider's own pricing page.

---

## 9. Order of work

**Before the release:** the calendar is in NATIVE_APPS_PLAN.md §5. The money work inside
it, in order:

0. **Prerequisites (January, free).** Real backups, the Pro AI cap, the free-AI cut, the
   checkpoint numbers. Draft the terms, privacy and refund pages.
1. **From 1 March.** Buy the domain, publish the legal pages, apply to Paddle (approval
   can take days or weeks).
2. **Billing (May–June).** Paddle on the web, which covers iPhone and iPad; RevenueCat with
   Play Billing in the Android app; one server record of who has Pro; customer portal;
   grace period; lapse cleanup; tests.
3. **Showing the price.** The price section on the landing page, the Pro sheet on the web
   and in the Android app, and the prompts at each limit.

**After, and only if the 90-day checkpoint (below) says go:**

4. What if (Pro). It's the feature most worth paying for, and it builds on code that
   already exists (`bakersMath`, the AI route and its allowance), so it comes first.
5. Posting bake results (Pro).
6. Sponsorship, alongside the LICENSE and making the repository public.
7. The bake coach, if approved. It reuses What if's "Try it next bake".
8. A native iPhone app ($99/yr to Apple), if iPhone users come and stay. It reuses the
   shared Kotlin core.
9. The printed cookbook, if it's explored.

Each step follows the usual rules: a unit test for every feature, and
CURRENT_FEATURES.md and TESTED_FEATURES.md updated.

### The go/no-go checkpoint (90 days after the main launch posts)

Proof has one user today. The checkpoint stops more time going into features and
marketing before strangers have shown they come back and pay. Look at the numbers at
30 and 60 days; decide at 90. With the mid-July 2027 launch posts, that's mid-October
2027. The checkpoint also decides whether a native iPhone app is worth $99 a year.

| Measure | Stop | Watch | Go |
|---|---|---|---|
| **Retention:** launch-month accounts still using Proof in week 8 | under 10% | 10–20% | 20% or more |
| **Growth:** new accounts a week in weeks 6–12, after the launch spike fades | under 10 | 10–25 | 25 or more |
| **Paying:** Pro subscribers at day 90 | under 5 | 5–15 | 15 or more |
| **Keeping them:** refunds as a share of purchases | over 25% | 15–25% | under 15% |
| **Need:** active accounts answering "very disappointed" to "How would you feel if you could no longer use Proof?" | under 25% | 25–40% | 40% or more |

The thresholds are judgment calls for a niche hobby app, not industry benchmarks. The
last one is the common product-market-fit survey question, sent once by email to active
accounts. 15 subscribers cover year one's costs; 25 new accounts a week puts about 1,000
active users within reach of a year.

**What each outcome means:**

- **Go** (most measures in Go, none in Stop): build What if, then the bake coach; keep
  marketing steadily (forum, TikTok); consider an iPhone build, since most people who pay
  for apps in the US are on iPhones and Proof has no App Store presence ($99/yr Apple
  developer account).
- **Adjust** (mixed): build no new Pro features. Fix the measure that's weakest:
  retention means the first-bake and bake-log loop; growth means distribution; paying
  means what Pro offers, or its price. Check again at 180 days.
- **Stop investing** (mostly Stop): keep Proof running as a free, open-source portfolio
  piece at about $10–15 a month. Keep existing subscribers' Pro working until their
  period ends (or refund the rest), close new Pro sign-ups, and add no features.

**Measuring it** respects local-first: the server sees only accounts, never the local
cookbook, and the measures above need nothing more.

- A `lastSeenAt` date on `User`, updated at most once a day when a session is used.
- An owner-only Numbers panel in Settings: new accounts by week, week-8 retention by
  sign-up week, Pro count. Revenue, refunds and churn come from Paddle's dashboard.
- People who never make an account are invisible, by design. Counting them would need an
  anonymous "app opened" signal, which is the owner's decision and has to be disclosed
  on the privacy page (§10).

---

## 10. Decisions for the owner

1. **Price:** $4.99/mo and $39/yr, or something else?
2. **Founding bakers at $29/yr:** yes or no?
3. **Provider:** Paddle, with Stripe Managed Payments as the fallback?
4. **Country you'll sell from:** decides Stripe Managed Payments eligibility, and your
   own tax position.
5. **The bake coach as a Pro feature:** yes or no?
6. **Prices on the landing page** rather than on a page of their own?
7. **Keep a lapsed subscriber's server copy for 60 days**, or a different length?
8. **The printed cookbook:** park it, or look into it now?
9. **Sponsorship:** GitHub Sponsors, Ko-fi, or both?
10. **What if:** Pro only, with the quick substitutions left on the free allowance, as proposed?
11. **Free AI:** 3 actions a month on Flash-Lite, with the Pro prompt cached (§8)? Or keep
    imports on Flash if Flash-Lite reads recipes worse?
12. **The checkpoint:** accept the thresholds in §9? And count people without accounts
    with an anonymous "app opened" signal, or accounts only?
13. **Android and iPhone:** the date, the staff tools, timers on iPhone, and the launch
    posts (NATIVE_APPS_PLAN.md §9).

---

## Sources (checked 2026-12-18)

- Stripe fees and Managed Payments: [tiun.io — MoR fees 2026](https://tiun.io/blog/merchant-of-record-fees-2026), [swipefast.io — Stripe Managed Payments](https://swipefast.io/blog/stripe-managed-payments), [adlega.com — Stripe Billing pricing](https://adlega.com/compare/stripe-billing-pricing/)
- Paddle, Polar and Lemon Squeezy fees: [buildmvpfast.com — MoR comparison 2026](https://www.buildmvpfast.com/blog/lemon-squeezy-vs-polar-paddle-merchant-of-record-2026), [fintechspecs.com — MoR fees compared](https://fintechspecs.com/blog/merchant-of-record-fees-compared/)
- Lemon Squeezy wind-down: [Lemon Squeezy — wind-down FAQ](https://docs.lemonsqueezy.com/migration/faq)
- Paddle approval: [Paddle — domain approval](https://www.paddle.com/help/start/account-verification/what-is-domain-approval), [Paddle — why a domain is rejected](https://www.paddle.com/help/start/account-verification/why-has-my-domain-been-rejected)
- Recipe app prices: [cookflic.com — recipe app prices 2026](https://www.cookflic.com/blog/recipe-app-subscription-prices), [wellstockd.com — Paprika cost](https://www.wellstockd.com/blog/paprika-app-alternative)
- Google Play US policy: [Play Console Help — US policy update](https://support.google.com/googleplay/android-developer/answer/15582165?hl=en), [FoxData — external billing fees](https://foxdata.com/en/blogs/google-play-store-opens-external-billing-fees-drop-to-10-starting-june-30-2026/)
- GitHub Sponsors fees: [GitHub Docs — Sponsors](https://docs.github.com/en/billing/concepts/third-party-payments/github-sponsors)
- Lulu Print API fees: [Lulu — are there fees to use the Print API?](https://help.api.lulu.com/en/support/solutions/articles/64000254631-are-there-fees-to-use-lulu-s-print-api-)
- Render: [temps.sh — Render pricing 2026](https://temps.sh/blog/render-pricing-2026), [agentdeals.dev — Render free tier](https://agentdeals.dev/vendor/render)
- Atlas: [fastero.com — Atlas free tier and Flex](https://fastero.com/blog/mongodb-atlas-free-tier), [leanopstech.com — Atlas Flex and M10](https://leanopstech.com/blog/mongodb-atlas-pricing-flex-m10/)
- Cloudinary and R2: [pixelvault.dev — Cloudinary pricing](https://pixelvault.dev/alternatives/cloudinary-pricing/), [flarelog.dev — R2 pricing](https://flarelog.dev/cloudflare-r2-pricing)
- Resend: [turbostarter.dev — Resend pricing](https://www.turbostarter.dev/blog/resend-pricing)
- Gemini: [morphllm.com — Gemini API pricing](https://www.morphllm.com/gemini-api-pricing), [justinmckelvey.com — the 1 January increase](https://justinmckelvey.com/blog/gemini-api-pricing)

*Written 2026-12-18.*
