# Proof — the plan

> **The one plan.** Approved by the owner on 2026-12-18. It merges three documents, now in
> [docs/archive/](docs/archive/): the public launch plan (2026-09-18), the monetization plan
> and the native apps plan (both 2026-12-18). It also carries over what was still open in
> the older plans and reviews: CI, end-to-end tests and the LICENSE from the improvement
> plan, the unbuilt proposals from the 2026-11-30 UI review, and the open items from the UI
> overhaul.
>
> **Keep it the only plan.** New work and new decisions go in here. When something is
> done, tick it and move on. Don't start a second plan file.
>
> Prices and fees were checked on 2026-12-18 and change often. Check each vendor's own page
> before acting on a figure (sources at the end).

---

## 1. What holds

These don't change without a new decision written here.

- **Free users never touch the database.** The device is the source of truth: IndexedDB on
  the web, SQLite on Android. The server holds only what a baker publishes and the synced
  cookbooks of paying accounts. A free account costs about nothing to host.
- **Local-first is structural.** The app works with no network and no account, forever.
- **Publishing copies; it doesn't flag.** A published recipe is a snapshot in its own
  collection. Saving an edit to a public recipe pushes a new snapshot and says so.
- **The bake log is the main character.** Money, social and growth features never demote it.
- **Never charge for the behaviour you want more of.** Publishing, browsing, forking,
  rating and commenting stay free.
- **No ads, ever.** That includes affiliate links.
- **No selling mid-bake.** No upgrade prompt in baking mode, ever.

---

## 2. Where things stand (2026-12-18)

**Built:**
- The local-first cookbook, with ULIDs, tombstones, photos stored on the device, and
  `.zip` export and import.
- Accounts (email and password, sessions sent as a bearer token, email confirmation,
  password reset, export, deletion).
- The global cookbook: publishing with a moderation check first, Discover, forks, ratings,
  "I baked this", comments with safeguards, profiles at `/@handle`, and `/r/:slug` with
  OpenGraph and JSON-LD.
- Moderators and the owner account.
- Two-way sync with photos for Pro.
- The AI allowance: 5 a month free, unlimited on Pro.
- The printed-cookbook UI overhaul.
- AI substitutions that adjust the recipe, with cached answers.

The `plan` and `planExpiresAt` fields exist on `User`, and sync checks them.

**Not built:**
- Any way to pay: Pro is set by hand on the server.
- Posting bake results (Pro).
- The native Android app.
- CI.
- Functional end-to-end tests.
- A LICENSE.

**The data:** 203 recipes in the live library, 199 with placeholder timings, which
`isPlaceholderTiming` keeps from being printed. 3 bake logs. Proof has one user.

---

## 3. Decisions

### Locked

| Area | Decision |
|---|---|
| Audience | Bakers first, general cooks welcome. |
| 12-month goal | A few hundred active users, then the day-90 checkpoint (§6.9) decides what comes next. |
| Goal for money | **Some income**, not just covering costs (2026-12-18). |
| Surfaces | The web app on desktop · **a native Android app** (Kotlin Multiplatform core, Jetpack Compose) · **iPhone and iPad use the web app from the Home Screen**: no App Store app, no Apple fee, no Mac. Self-hosting comes later. |
| Name | **Proof.** Store title "Proof — Sourdough Lab". |
| Domain | Bought on **1 March 2027** (candidates: `proof.kitchen`, `proofbakes.app`, `proofloaf.com`, `bakeproof.app`). It unblocks account email and Paddle's review. The `onrender.com` address redirects to it. |
| Spending | **Nothing before 1 March 2027.** |
| Release | **1 July 2027, at full parity**: Android in the Play Store and Pro on sale on the web and in the app (range June–August). |
| Launch posts | **Mid-July 2027**, after two weeks of the owner's own use of the live release. |
| Account required | Only to publish or to sync. |
| Publishable | Recipes (built). Bake logs, folders and pantry templates later (§6.11). |
| Moderation | An AI check on publishing and on comments, plus user reports, into the moderators' queue. |
| Pro price | **$4.99 a month or $39 a year**, with yearly preselected ("$3.25/mo, billed yearly"). |
| Founding bakers | **$29 a year**, kept for as long as the subscription runs, for the first 100 subscribers or the first 60 days after launch, whichever ends first. |
| Trial | **None.** A **30-day money-back guarantee** does the same job without storing anything server-side for people who haven't paid. |
| Who takes the money | **Paddle**, as merchant of record, on the web (including iPhone and iPad). Fallback: Stripe Managed Payments, if the owner's country qualifies. **Google Play Billing through RevenueCat** in the Android app. Same prices everywhere. The server's `User.plan` is the one record of who has Pro. |
| Where prices show | A short section on the landing page, not a pricing route. The Pro sheet in Settings. The moment a free account reaches a limit. |
| When Pro lapses | Sync stops and the device keeps everything. The server copy and synced photos are deleted **60 days** after the lapse, with an email at the lapse and another a week before deletion. |
| Free AI | **3 actions a month on Flash-Lite.** Moderation moves to Flash-Lite too. Pro stays on Flash, with the shared prompt cached. If Flash-Lite reads recipes noticeably worse, imports stay on Flash for free accounts. |
| Pro AI | Unlimited in practice: the owner is **emailed at 200 actions in a month**, and **500 is the most** one account can use before the 1st (decided 2026-12-19, built). |
| What if | **Pro only.** The quick substitutions stay on the free allowance. |
| Bake coach | **Pro**, built after the checkpoint if it says go. |
| Sponsorship | **GitHub Sponsors**, plus **Ko-fi** if its fees are acceptable when checked. Both after the checkpoint, with the LICENSE. |
| Printed cookbook | **Parked** until Pro has paying users. |
| Checkpoint | The thresholds in §6.9 are accepted. |
| Staff tools | Moderation and the owner's tools stay **web-only**. |
| Hosting | Render free until the release, then Starter ($7/mo). Atlas M0. Cloudinary, moving to R2 at about 1,000 users. |
| Effort | About 20 hours a week, with Claude writing most of the code and the owner directing, reviewing and testing. Writing it by hand would push the release to about October 2027. |
| Untouchable | Offline-first. The bake log stays the main character. |

### Still open: the owner's to answer

1. **The country you'll sell from.** It decides whether Stripe Managed Payments is
   available as the fallback, and your own tax position. Needed before applying to Paddle
   (1 March).
2. **Counting people without accounts.** An anonymous "app opened" signal (which must be
   disclosed on the privacy page), or accounts only? Until you decide, it's accounts only.
3. **Timers on the iPhone lock screen.** Either push alerts from the server, which keeps a
   small timer record even for free accounts and deletes it when the timer ends. Or alerts
   only while Proof is open, with the screen kept awake. Needed by May.

---

## 4. The calendar

| When | What |
|---|---|
| **Now – Feb 2027** | Free work: operator tasks, the prerequisites, CI and end-to-end tests, the web UI changes, and the start of the shared Kotlin core (§6.1–6.2). Android Studio, the emulator and your own phone cost nothing. |
| **1 Mar 2027** | **Spending starts:** Google Play ($25 once), the domain (~$12–20/yr), the DMCA agent ($6). Publish the legal pages and apply to Paddle (§6.3). |
| Mar – May | Android screens and native touches. You test each screen on your phone as it lands (§6.4). |
| May | iPhone and iPad web polish, tested in Safari on your iPad (§6.5). |
| May – Jun | Payments (§6.6). |
| Jun | **Your testing** (§6.7). |
| **1 Jul 2027** | **Release** (§6.8). |
| **Mid-Jul** | **Launch posts** (§6.8). |
| **Mid-Oct** | **Day-90 checkpoint** (§6.9). |

**The work, in hours** (at about 20 a week, with Claude writing most of the code):

| Work | Hours | Weeks |
|---|---|---|
| Prerequisites: backups, Pro AI cap, free AI cut, legal pages, checkpoint numbers | 30 | 1.5 |
| Shared Kotlin core: local database, repository, sync, API client, maths, import/export, tests | 110 | 5.5 |
| Android screens at full parity, with the design system | 180 | 9 |
| Android native touches | 20 | 1 |
| iPhone and iPad web polish | 25 | 1.5 |
| Payments: Paddle, RevenueCat with Play Billing, server entitlements | 30 | 1.5 |
| Your testing, Google's 14-day closed test, store listing, fixes | 50 | 2.5 |
| **To the release** | **≈ 445** | **≈ 22, plus 3 weeks' slack** |

**Not in that estimate:** CI and end-to-end tests (§6.2), and the web UI changes from the
2026-11-30 review (§6.2). They come out of the slack, or they push the date.

**The biggest risk to the date is full parity.** Shipping the core loop first (cookbook,
recipe, baking mode, bake log, shopping list, sync, Pro) would bring the release forward to
about May. That's the lever to pull if the schedule slips. **After the release, every
feature is built twice**, once for the web and once for Android: the shared core keeps the
logic single, but screens aren't shared.

---

## 5. The shape

```
     ┌───────────── Shared Kotlin core (Kotlin Multiplatform, Android target) ───────────┐
     │ local database (SQLDelight) · repository with tombstones + outbox · sync client   │
     │ server API client (Ktor) · baker's maths · durations · ingredient matching        │
     │ scaling · import/export · Pro status                                              │
     └──────────────────────────────────┬───────────────────────────────────────────────┘
                                        │
                            ┌───────────▼──────────┐
                            │ Android app           │──── purchases ───► Google Play
                            │ Jetpack Compose       │                   via RevenueCat
                            └───────────┬──────────┘                         │
                                        │                                     │ webhook
  web app (React), on desktop ───┐      ▼                                     ▼
  and on iPhone + iPad from the  └──► Proof server (Express + MongoDB, unchanged API)
  Home Screen ── checkout ──► Paddle ──── webhook ───────────────────────────►
```

- **The server API stays as it is.** It already uses bearer tokens, which suit a native
  app, and sync already has a documented protocol (`POST /api/sync`, cursors, last write
  wins, tombstones, photo upload). The Android app is a new client of the same server.
- **Local-first everywhere.** Free accounts store nothing on the server, and sync stays Pro.
- **The core is a Kotlin Multiplatform module with only Android switched on.** That costs
  almost nothing now, and a native iPhone app can reuse it if the checkpoint calls for one.
- **Moving between platforms:** Pro accounts sync. Free accounts use the `.zip` export and
  import, which the Android app also reads and writes.
- **Repository layout:** `mobile/shared/` (Kotlin Multiplatform) and `mobile/androidApp/`.
  Everything builds on Windows.
- **The Capacitor Android app is retired** when the native one ships. Until then it stays
  as it is.

---

## 6. The work, in order

### 6.1 Operator tasks (now, yours to run)

- [ ] **The production cutover.** It hadn't run as of the last record (2026-10-20).
  Confirm whether it has since. In order: back up Atlas; run
  `server/scripts/migrate-string-ids.js` (dry run, then `--apply`) against a copy, then
  production; sign up in the app; run `server/scripts/claim-library.js --email=…`; make
  the account the owner (`npm run make-owner -- --handle=…` in `server/`); copy the library
  onto your device.
- [ ] **Configuration on Render:** `RESEND_API_KEY`, `EMAIL_FROM`, `PUBLIC_ORIGIN`, and
  `GEMINI_API_KEY`. Without that key, everything published waits for a moderator.
- [ ] **Delete the test note** "Untitled fhgfhgfNote" from the live library.
- [ ] **Confirm the landing photo's licence:** `public/landing/danish-rye.webp` is
  TheMealDB's Danish rye, a stock image.
- [ ] **Check the shared photograph** (the tile-to-recipe transition) on a real Android phone.
- [ ] **Answer the three open decisions** in §3.

### 6.2 Before spending (January – February 2027, all free)

**The money prerequisites.** Do these before anyone pays, at any size.

- [ ] **Make the backups real.** The nightly backup (`startMaintenanceCron` in
  `server/routes/maintenance.ts`) is written to the Render server's own disk, which is
  wiped on every restart and deploy. It also covers only the old Recipe, Note, BakeLog and
  Pantry collections, so it skips accounts, published recipes and Pro cookbooks. Back up
  every collection to Cloudflare R2 each night instead (free within 10 GB).
- [x] **A ceiling on Pro AI** (built 2026-12-19). Pro actions are counted: the owner is
  emailed once at 200 in a month, and 500 is the most one account can use before the 1st.
  Without it, one runaway script could make about 14,000 calls a day (roughly $150–350).
- [ ] **A monthly budget alert in Google Cloud billing** on the Gemini key's project (yours
  to set up).
- [ ] **Free AI: 3 a month on Flash-Lite.** First run Flash-Lite over a saved set of imports
  and photographed pages. If it reads them noticeably worse, keep imports on Flash for free
  accounts and move only substitutions and moderation (that saves about 25–35% instead of
  about 50%). Then: `FREE_AI_PER_MONTH` in `server/services/aiQuota.ts` goes from 5 to 3,
  the route picks the model by plan, moderation moves to Flash-Lite, and the allowance copy
  follows the constant. Tests: the new limit, model choice by plan, moderation on Flash-Lite.
- [ ] **Cache the Pro prompt.** The shared prompt (`recipePrompt.ts`, about 3,500 tokens) is
  cached, so the repeated part of each Pro call costs about a tenth as much.
- [ ] **The checkpoint numbers.** Add a `lastSeenAt` date on `User`, updated at most once a
  day when a session is used. Add an owner-only Numbers panel in Settings: new accounts by
  week, week-8 retention by sign-up week, and the Pro count. Revenue, refunds and churn come
  from Paddle's dashboard.
- [ ] **Draft the legal pages:** terms, privacy and refunds. They must match the Paddle
  account details exactly.

**Engineering gaps** (open since the improvement plan):

- [ ] **CI.** A GitHub Actions workflow on push and pull request that runs `npm ci` (root
  and `server/`), `npm run lint`, `npx tsc -b` and `npm run test:all`. Coverage reporting
  with `@vitest/coverage-v8` is optional.
- [ ] **Functional end-to-end specs.** Today Playwright runs only the visual baselines and
  the audit matrix. Start with the core loop, asserted step by step: open a recipe, start
  baking, log the bake, and see the bake on the recipe. Then create a recipe and find it in
  the cookbook. Then publish a recipe and fork it.

**The web UI, before the Android screens copy it.** These are the 2026-11-30 review's
proposals, minus P-04 (one ingredient line per step), which is built. They're listed in
build order. The full text of each is in
[docs/ui-review/2026-11-30/proposals-v3.md](docs/ui-review/2026-11-30/proposals-v3.md).

*Foundation:*
- [ ] **P-03 One way to finish a bake:** the "Close" rule for form sheets.
- [ ] **P-12 Times say when it will be ready:** print only stated times and named waits
  ("Chill overnight"); "Ready next day" in place of a false total; never fold a wait into
  a total.
- [ ] **P-17 The small slips:** the docked strip and the copy slips.
- [ ] **P-16 Scaling prints what you can measure:** kitchen measures, not "2.17 cup".

*Navigation:*
- [ ] **P-08 The cookbook is an index on a phone,** with a jump control.
- [ ] **P-15 Settings live where they act:** backup first in Settings and in the avatar
  sheet; units as a toggle on the servings stepper; baking toggles in baking mode's •••.
- [ ] **P-14 Sign-up says what it's for,** and asks for two things.
- [ ] **P-11 Saving a shared recipe stays on the page and says so,** with a way on.
- [ ] **P-13 The account is offered once there's something to protect.** This one breaks a
  rule (R26) and is labelled in the review.
- [ ] **P-20 One search per width,** and notes as a chapter.

*Screens:*
- [ ] **P-01 The recipe opens on a bake card:** Last time (what I changed, what happened,
  next time), then Start cooking and Log a bake, all on the first phone screen.
- [ ] **P-06 Enter never saves a recipe,** and the form starts with the recipe.
- [ ] **P-02 What you changed, in pencil,** where it applies.
- [ ] **P-18 Bakes show progress honestly,** and any two bakes compare.
- [ ] **P-09 Search understands when.**
- [ ] **P-10 Plan several bakes at once,** and see what the cupboard covers.
- [ ] **P-05 Baking mode carries last time's pencil** and says where you are.
- [ ] **P-07 "Type it all":** an optional writing mode, after P-06. This one breaks a rule
  (R25) and is labelled in the review.

*Known gaps from DESIGN.md:*
- [ ] **Notes delete at once with Undo,** instead of asking first.
- [ ] **The editor cleans imported artefacts** such as "((170g))", as the reading view
  already does.

**Android, starting in January:**
- [ ] **Start the shared Kotlin core** (§5): local database, repository with tombstones and
  outbox, sync client, API client, baker's maths, durations, ingredient matching, scaling,
  import/export, Pro status, with `commonTest` tests.

### 6.3 1 March 2027: spending starts

- [ ] Buy the domain. Put it behind Cloudflare's free plan so static files are cached.
  Redirect `proof-cdvj.onrender.com` to it, so every link shared before the move still works.
- [ ] Verify the domain in Resend, so account email reaches anyone, not just your own inbox.
- [ ] Publish `/terms`, `/privacy` and `/refunds`: chrome-free like the shared pages, and
  linked from the landing page and Settings.
- [ ] Apply to Paddle. It wants a real domain, a visible price and legal pages that match
  the account details. Rejections over wording are common, and approval can take days or
  weeks. If it says no, use Stripe Managed Payments, provided your country qualifies.
- [ ] Pay for Google Play ($25 once).
- [ ] Register a DMCA agent with the US Copyright Office ($6). It makes Proof a protected
  intermediary for what users publish, which matters because the URL importer makes
  pasting a food blog one click.

### 6.4 March – May: the Android app

**At full parity with the web app:**
- the cookbook, folders and search;
- the recipe page with groups, scaling, baker's percentages, timers and sub-recipes;
- baking mode;
- bake logs with photos, ratings and step notes, and Bakes;
- Shop (the shopping list, the cupboard, the barcode scanner);
- Discover, publishing, forks, ratings, "I baked this", comments and profiles;
- the editor with drafts;
- the AI tools;
- accounts (sign-up, confirmation, password reset, export, deletion);
- Settings, sync and buying Pro.

Staff tools stay on the web.

**Native touches:**
- timers that ring on the lock screen;
- the screen kept awake in baking mode;
- the camera, and the barcode scanner (ML Kit);
- the share sheet;
- links to `/r/...` and `/@...` opening in the app (App Links);
- haptics, and the system's own text sizes.

**The design** is the same printed cookbook: the tokens and faces in DESIGN.md, drawn with
Android's own controls, sheets and navigation. Fraunces, Source Serif 4 and Inter Tight are
under the OFL and can be bundled.

- [ ] Add an Android section to DESIGN.md as the first screens land, mapping tokens, faces
  and primitives to Compose. Write it from what's built, as the rest of DESIGN.md is.
- [ ] Add an Android section to CURRENT_FEATURES.md and TESTED_FEATURES.md, mirrored.
- [ ] Snapshot tests (Paparazzi) to enforce what `designSystem.test.ts` enforces on the web:
  no gradients, glows or blur, and contrast of at least 4.5:1.
- [ ] Compose UI tests alongside the core's `commonTest`.

### 6.5 May: iPhone and iPad, through the web app

iPhone and iPad users open Proof in Safari and add it to the Home Screen, where it opens
full screen with its own icon. It's the same web app as on desktop.

- [ ] **Keep the cookbook safe.** In an ordinary Safari tab, Safari deletes a site's stored
  data after about 7 days of use without a visit. That would wipe a local-first cookbook.
  Home Screen web apps aren't cleared that way. So:
  - On a first visit in Safari on an iPhone or iPad, a sheet walks through "Share → Add to
    Home Screen", in words and with a picture, and says in one line why it matters.
  - Proof already asks the browser to keep its data (`navigator.storage.persist()` in
    `src/lib/storage.ts`). Confirm it behaves in Safari.
  - Remind people who use a plain Safari tab to export a backup now and then. Pro sync
    removes the risk.
- [ ] **Timers on the lock screen,** as decided (§3, open decision 3).
- [ ] **Polish:** safe areas around the notch and home bar, the keyboard covering fields,
  the status-bar colour, and the screen kept awake in baking mode.
- [ ] **PWA polish that's still missing:** app shortcuts, and an install prompt where the
  browser offers one. Maskable icons and offline already work.
- [ ] Test in Safari on your iPad (same engine as the iPhone), then do a final pass on a
  borrowed iPhone. Unit tests as for any web feature.

**What it costs in reach:** iPhone users find Proof only through the web: posts, search
results for public recipe pages, and shared links. Expect fewer iPhone sign-ups than an
App Store app would bring. **What it saves:** $99 a year to Apple, a Mac, about 200 hours
of iPhone work, and Apple's 15% on Pro.

### 6.6 May – June: payments

**Server:**
- [ ] `POST /api/billing/webhook` checks Paddle's signature, then writes `plan`,
  `planExpiresAt`, `billingCustomerId` and `billingSubscriptionId` on `User`. It handles
  created, renewed, past due, cancelled and refunded.
- [ ] A RevenueCat webhook for Play purchases, writing to the same fields.
- [ ] `POST /api/billing/portal` returns a link to Paddle's customer portal, for changing
  the card, switching plans or cancelling.
- [ ] **One entitlement check.** Move `requirePro` out of `routes/sync.ts` into
  `middleware/` as `requirePlan('pro')`, shared by sync, posting bake results, What if and
  the coach. `aiQuota.ts` already reads `plan`.
- [ ] **Failed payments:** Paddle retries the card itself. `planExpiresAt` is the paid-up
  date plus three days' grace.
- [ ] **Lapse cleanup:** delete the server copy and synced photos 60 days after a lapse,
  with the two emails. Coming back within 60 days picks up where it left off; after that, a
  new first sync re-sends the cookbook from the device. The cleanup runs once a day inside
  the web process, because there's no separate worker.
- [ ] **Refunds:** 30 days, no questions asked, through Paddle.

**Client:**
- [ ] **The Pro sheet** (Settings → Account → Plan): what Pro adds, the two prices, and
  Upgrade as the one paprika action, which opens Paddle's checkout overlay on the web or
  Play Billing on Android.
- [ ] **At a limit, and only then:** the AI allowance at zero, the sync row, and posting a
  bake result. One line and one button. Never in baking mode, no banners, no repeated
  nagging. (This matches decisions B10 and B13 from the 2026-10 UI audit.)
- [ ] After checkout, refresh the session so the plan appears without signing out and in.
- [ ] **The sync-status mark,** shown only when something is wrong (decision B9): conflicts,
  failures and long-unsynced states use the caution-bar slot.
- [ ] **The price section on the landing page.** Then update PRODUCT.md, which lists
  pricing among the things never to invent.
- [ ] The founding-bakers price, for its first 100 subscribers or 60 days.

**Tests:** webhook signatures (valid, forged, replayed), every plan transition, the grace
period, lapse cleanup at 60 days, and the Pro gate on each feature. Mock Paddle,
RevenueCat and the server API, never the repository.

### 6.7 June: your testing

- [ ] Play's internal testing (no review), then Google's closed test with 12 testers for 14
  days in a row, which a new developer account must pass before publishing.
- [ ] Run TESTED_FEATURES.md on your Android phone, your iPad and a borrowed iPhone.
- [ ] Buy, restore and cancel Pro in Google's test setup and in Paddle's sandbox.
- [ ] Sync between the web, Android and an iPhone Home Screen web app on one account.
- [ ] **Re-run the audit matrix** (`npm run audit:snapshot`, `audit:ui`, `audit:report`)
  over every surface, including the new ones. The last matrix should be clean before
  anything is posted.
- [ ] The store listing: screenshots, privacy policy URL and the data-safety form.

### 6.8 July: release and launch

**1 July: release**
- [ ] Android in the Play Store; Pro on sale everywhere.
- [ ] Move the server to Render Starter ($7/mo). Render says free instances aren't for
  production.
- [ ] Resend Pro ($20) for the launch month. The free plan stops at 100 emails a day, and
  everyone who signs up past that can't confirm their account.
- [ ] Sentry's free plan for errors.
- [ ] Retire the Capacitor Android app.
- [ ] Two weeks of your own use on the live release.

**Mid-July: launch posts, in this order**
1. Baking Discords and The Perfect Loaf forum: small, forgiving and high-intent, so this is
   where bugs get caught.
2. Then r/Sourdough and r/Breadit. **Read the self-promotion rules first.** The post that
   works is "I got tired of losing track of why one loaf beat another, so I built this for
   my own bakes", with crumb photos and the link in a comment. A launch announcement gets
   removed. You get roughly one shot per subreddit.
3. TikTok and Instagram alongside: your own bakes, with the app visible incidentally.
   Slowest, but the highest ceiling, and it compounds.

The founding-bakers price gives the posts something true to say. Show HN waits for the
LICENSE and self-hosting (§6.10).

### 6.9 Mid-October: the day-90 checkpoint

The checkpoint stops more time going into features and marketing before strangers have
shown they come back and pay. Look at the numbers at 30 and 60 days, and decide at 90.

| Measure | Stop | Watch | Go |
|---|---|---|---|
| **Retention:** launch-month accounts still using Proof in week 8 | under 10% | 10–20% | 20% or more |
| **Growth:** new accounts a week in weeks 6–12, after the launch spike | under 10 | 10–25 | 25 or more |
| **Paying:** Pro subscribers at day 90 | under 5 | 5–15 | 15 or more |
| **Keeping them:** refunds as a share of purchases | over 25% | 15–25% | under 15% |
| **Need:** active accounts answering "very disappointed" to "How would you feel if you could no longer use Proof?" | under 25% | 25–40% | 40% or more |

The last measure is the standard product-market-fit question, sent once by email to active
accounts. 15 subscribers cover year one's costs. 25 new accounts a week puts about 1,000
active users within reach of a year.

- **Go** (most measures in Go, none in Stop): build §6.10 in order and keep marketing
  steadily. Consider a native iPhone app, since most people who pay for apps in the US are
  on iPhones.
- **Adjust** (mixed): build no new Pro features. Fix the weakest measure: retention means
  the first bake and the bake-log loop; growth means distribution; paying means what Pro
  offers, or its price. Check again at 180 days.
- **Stop investing** (mostly Stop): keep Proof running as a free, open-source portfolio
  piece at about $10–15 a month. Keep existing subscribers' Pro until their period ends (or
  refund the rest), close new Pro sign-ups, and add no features.

### 6.10 After the checkpoint, if it says go

1. **What if** (Pro, §7.2). It's the feature most worth paying for, and it builds on code
   that exists (`bakersMath`, the AI route and its allowance).
2. **Posting bake results** on published recipes (Pro).
3. **Open source, sponsorship and self-hosting:**
   - the LICENSE (MIT or AGPL);
   - make the repository public;
   - `docker-compose.yml`, `.env.example` and `SELFHOST.md`;
   - GitHub Sponsors, and Ko-fi if its fees are acceptable. They go in the README,
     `SELFHOST.md` and one "Support Proof" row in Settings, on the web only: not in the
     Android app, not on recipe pages, not in baking mode;
   - then **Show HN**, framed around the local-first, self-hostable angle rather than the
     recipes.
4. **The bake coach** (Pro, §7.2). It reuses What if's "Try it next bake".
5. **A native iPhone app** ($99/yr to Apple), if iPhone users come and stay. It reuses the
   shared core.
6. **The printed cookbook**, if it's explored (§7.5).

### 6.11 Later, not scheduled

- Publishing bake logs, folders and pantry templates. Recipes are the only publishable
  thing built so far.

### 6.12 As it grows

| | 300 users | 1,000 | 3,000 | 10,000 |
|---|---|---|---|---|
| Server (Render) | Starter $7 | Starter $7 | **Standard $25** | **2 × Standard $50** |
| Database (Atlas) | M0 free | M0 free | **Flex $8–30** | **M10 ≈ $60–85** |
| Photos | Cloudinary free | **Move to R2, free** | R2 ≈ $0–1 | R2 ≈ $1–3 |
| Email (Resend) | Free; Pro $20 in launch month | **Pro $20** | Pro $20 | Pro $20 |
| AI (Gemini) | $3–8 | $11–27 | $32–79 | $105–263 |
| Backups | Nightly to R2, free | same | **+ Flex snapshots** | **M10 backups** |
| **Total out** | **$12–17** | **$40–56** | **$87–157** | **$240–425** |
| **Revenue in** | ≈ $39 | ≈ $132 | ≈ $394 | ≈ $1,317 |

This assumes 4% of active users pay, with the free-AI changes in place. Costs take 18–44%
of revenue. Profit reaches about $100 a month at roughly 1,200–1,500 active users, and
about $500 a month at roughly 5,000–5,500.

- **At 1,000:** Cloudinary's free plan fills up with synced photos, and its next plan is
  $89–99/mo. Move to R2 instead: about a day's work behind `services/cloudinary.ts`, with
  photos resized on the device before upload, since R2 doesn't resize. Add a staging server
  (a second Starter with a free M0 in a separate Atlas project) to test billing and sync
  changes before customers see them.
- **At 3,000:** Starter's 512 MB and half a CPU become the limit, along with Atlas M0 at
  about 70% full. Consider Sentry's paid plan, and moving to M10 early if you want
  restores to any point in time.
- **At 10,000:** two server instances. Keep rate limits in MongoDB rather than in memory,
  and lock the daily jobs so only one instance runs them. Move to M10. If AI goes above
  about 30% of revenue, cut the free allowance from 3 to 2.

---

## 7. Money

### 7.1 The arithmetic

**Income depends on how many people use Proof far more than on what Pro costs.** This
assumes 4% of active users pay and 80% choose yearly. Figures are after Paddle's fees, and
before refunds, churn and income tax, which comes to about $39 per subscriber per year.

| Active users | Subscribers | Revenue a year |
|---|---|---|
| 300 | 12 | ≈ $470 |
| 1,000 | 40 | ≈ $1,580 |
| 3,000 | 120 | ≈ $4,730 |
| 10,000 | 400 | ≈ $15,800 |

These prices roughly double the September plan's revenue ($3/$24) at every size. If a
third of subscribers buy in the Android app, where Google keeps 15%, revenue is about 3%
lower. **Distribution is the real income lever.**

**Year one after launch, at about 300 users: ≈ $160–225.** That covers Render Starter
($84), Gemini ($36–96), Resend Pro for the launch month ($20), the domain ($12–20) and the
DMCA agent ($6), and is covered by 5–6 subscribers. Google Play's $25 is paid once on top.
Paddle takes per-sale fees and RevenueCat is free under $2,500 a month, so neither charges
anything monthly at this size.

**AI, not hosting, is the cost that grows.**

| Monthly AI cost | 300 users | 1,000 | 3,000 | 10,000 |
|---|---|---|---|---|
| Before: 5 a month, everything on Flash | $8–20 | $26–65 | $75–188 | $250–625 |
| Free cut to 3, free and moderation on Flash-Lite, Pro prompt cached | **$3–8** | **$11–27** | **$32–79** | **$105–263** |

The cheaper model does most of the saving. The cut to 3 matters in the worst case: if
every free account used its whole allowance, the most a free account could cost falls from
about 12.5¢ a month to about 1.5¢.

### 7.2 What Pro includes

| | Free | Pro |
|---|---|---|
| Local cookbook, unlimited recipes | ✓ | ✓ |
| Offline, baking mode, timers, scheduler | ✓ | ✓ |
| Bake logs, photos, Bakes | ✓ | ✓ |
| Publish, browse, fork, rate, comment | ✓ | ✓ |
| Export and import a backup | ✓ | ✓ |
| Quick substitutions | on the allowance | ✓ |
| Cloud sync and photo backup across devices *(built)* | — | ✓ |
| AI import, tidy-up, substitutions, photographed pages *(built)* | 3 a month, on Flash-Lite | Unlimited, on Flash |
| Pro tag on your profile *(built)* | — | ✓ |
| Post bake results on published recipes *(to build)* | — | ✓ |
| What if *(to build)* | — | ✓ |
| The bake coach *(to build)* | — | ✓ |

**What if.** Ask what happens to the bake if you change one ingredient: **swap it** (bread
flour for all-purpose) or **change the amount** (50 g more flour). Proof answers with:

- **The numbers, worked out by the app, not the AI.** Hydration, salt and every baker's
  percentage, before and after, from `src/lib/bakersMath.ts`. When the flour isn't weighed,
  no numbers are shown, and the sheet says why.
- **The effect on the bake, from the AI.** Only what changes (dough feel, rise and oven
  spring, crumb, crust and browning, flavour, timing), each with a direction and one line.
- **How to compensate.** For example: "Use 360 g water to keep the dough as workable
  (75% → 72%)." The app recalculates any figure in a compensation and prints its own
  result, never the model's.
- **Try it next bake.** The change is saved as a planned variation on the recipe, and the
  recipe itself isn't edited. The next bake uses it, and the bake log records the change and
  the prediction next to what happened.

*Where:* "What if…" in each ingredient row's menu on the recipe page. In baking mode's
ingredients sheet it shows for Pro accounts only. *Server:* `POST /api/ai-what-if`, behind
`requirePlan('pro')` and the AI burst limit. It sends the ingredients with groups, the
method, servings, the change and the app's before-and-after figures, with the recipe fenced
off as data as in `recipePrompt.ts`. Structured output fixes the shape: `effects[]`,
`compensations[]`, `caveats`. *Data:* `nextBakeChanges` on the local recipe; `changes` and
`predicted` on the bake log. All of it is local and syncs through the outbox for Pro.
*Tests:* the Pro gate (403 free, 200 Pro), output that doesn't fit the shape, the
before-and-after figures, recalculated compensations, the variation carried into the next
bake's log, and the option hidden in baking mode for free accounts.

**The bake coach.** The AI reads a recipe's bake history (notes, ratings, what changed
between attempts) and suggests one thing to change next time. It needs at least three bakes
of that recipe and says so when there are fewer. The coach suggests a change, What if says
what it will do, the next bake tests it, and the bake log records what happened for the
coach to read next time.

**Considered and rejected:**
- Affiliate links, because they're ads.
- A recipe limit on the free tier: the cookbook costs nothing to host.
- Paywalled analytics or bake history, because that would demote the bake log.
- Household or shared cookbooks, which need the tenancy plumbing CLAUDE.md rules out.

### 7.3 Who takes the money, and why

A merchant of record is legally the seller. It charges and files sales tax and VAT,
handles invoices and chargebacks, and pays out what's left. Without one, selling
subscriptions abroad can mean registering for tax in places you've never been, from the
first sale. Your own income tax on the payouts is still yours.

| Provider | Fee | On $39/yr | On $4.99/mo | Handles tax? |
|---|---|---|---|---|
| **Paddle** (chosen) | 5% + 50¢ | $2.45 (6.3%) | $0.75 (15.0%) | Yes |
| Stripe Managed Payments (fallback) | 3.5% + 2.9% + 30¢ + 0.7% | $3.07 (7.9%) | $0.65 (13.1%) | Yes, about 37 countries only |
| Polar | 5% + 50¢, plus payout fees | ≈ $2.70 | ≈ $1.00 | Yes |
| Stripe direct + Tax | 2.9% + 30¢ + 0.7% + 0.5% | $1.90 (4.9%) | $0.50 (10.1%) | **No** |
| Lemon Squeezy | — | — | — | Closed to new sellers; stops 31 March 2027 |

Paddle is cheaper on the yearly plan, doesn't depend on your country, and its hosted
checkout and portal mean no card forms, invoice pages or cancel flow to build. The fixed
fee of about 50¢ takes 15% of a monthly charge but only 6% of a yearly one, which is why
yearly is pushed.

**In the Android app,** Google keeps 15% of subscriptions. A yearly plan bought there nets
about $33, against about $36.50 through Paddle.

### 7.4 Where Proof sits in the market (US prices, Sept–Nov 2026)

| App | Paid tier |
|---|---|
| AnyList Complete | $9.99/yr (one person) · $14.99/yr (household) |
| Paprika 4 Premium | $14.99/yr |
| Crouton | $24.99 once · Discover $14.99/yr |
| **Proof Pro** | **$4.99/mo · $39/yr** |
| Plan to Eat | $5.95/mo · $49/yr |
| Samsung Food+ | $6.99/mo · $59.99/yr |

Proof costs more than the list-keeping apps because Pro includes cloud sync with photos
and unlimited AI. It costs less than the meal planners, which do more of the week for you.

### 7.5 The printed cookbook (parked)

Lulu's Print API prints and ships single books on demand, with no setup or subscription
fee. Lulu charges for printing, fulfilment and shipping, you set the price, and the
difference is yours. It needs a print-quality PDF typesetter, which is heavy work. Decide
once Pro has paying users.

---

## 8. Accepted risks

1. **Open comments are the unguarded flank.** They're mitigated and built: a confirmed
   email, an account at least a day old, the AI check, and five comments an hour.
2. **Minimal legal, with user-generated recipes.** The DMCA agent ($6, §6.3) is the one
   thing not to skip.
3. **Email and password means owning the breach risk.** argon2id, no password in any log,
   and a rate-limited sign-in.
4. **Every feature is built twice after the release,** once for the web and once for
   Android.
5. **iPhone reach is web-only** until the checkpoint says otherwise.

---

## Sources (checked 2026-12-18)

- Stripe fees and Managed Payments: [tiun.io — MoR fees 2026](https://tiun.io/blog/merchant-of-record-fees-2026), [swipefast.io — Stripe Managed Payments](https://swipefast.io/blog/stripe-managed-payments), [adlega.com — Stripe Billing pricing](https://adlega.com/compare/stripe-billing-pricing/)
- Paddle, Polar and Lemon Squeezy fees: [buildmvpfast.com — MoR comparison 2026](https://www.buildmvpfast.com/blog/lemon-squeezy-vs-polar-paddle-merchant-of-record-2026), [fintechspecs.com — MoR fees compared](https://fintechspecs.com/blog/merchant-of-record-fees-compared/)
- Lemon Squeezy wind-down: [Lemon Squeezy — wind-down FAQ](https://docs.lemonsqueezy.com/migration/faq)
- Paddle approval: [Paddle — domain approval](https://www.paddle.com/help/start/account-verification/what-is-domain-approval), [Paddle — why a domain is rejected](https://www.paddle.com/help/start/account-verification/why-has-my-domain-been-rejected)
- Recipe app prices: [cookflic.com — recipe app prices 2026](https://www.cookflic.com/blog/recipe-app-subscription-prices), [wellstockd.com — Paprika cost](https://www.wellstockd.com/blog/paprika-app-alternative)
- Google Play US policy: [Play Console Help — US policy update](https://support.google.com/googleplay/android-developer/answer/15582165?hl=en), [FoxData — external billing fees](https://foxdata.com/en/blogs/google-play-store-opens-external-billing-fees-drop-to-10-starting-june-30-2026/)
- Google's 12-tester rule: [ontest.app — the 12 testers, 14 days rule](https://ontest.app/blog/google-play-12-testers-14-days-requirement-explained), [dev.to — what the rule requires](https://dev.to/getspecita/google-play-12-testers-for-14-days-what-the-rule-requires-345o)
- Kotlin Multiplatform: [Android Developers — Kotlin Multiplatform](https://developer.android.com/kmp), [Kotlin — KMP overview](https://kotlinlang.org/docs/multiplatform/kmp-overview.html)
- RevenueCat pricing: [costbench — RevenueCat](https://costbench.com/software/subscription-billing/revenuecat/)
- GitHub Sponsors fees: [GitHub Docs — Sponsors](https://docs.github.com/en/billing/concepts/third-party-payments/github-sponsors)
- Lulu Print API fees: [Lulu — are there fees to use the Print API?](https://help.api.lulu.com/en/support/solutions/articles/64000254631-are-there-fees-to-use-lulu-s-print-api-)
- Render: [temps.sh — Render pricing 2026](https://temps.sh/blog/render-pricing-2026), [agentdeals.dev — Render free tier](https://agentdeals.dev/vendor/render)
- Atlas: [fastero.com — Atlas free tier and Flex](https://fastero.com/blog/mongodb-atlas-free-tier), [leanopstech.com — Atlas Flex and M10](https://leanopstech.com/blog/mongodb-atlas-pricing-flex-m10/)
- Cloudinary and R2: [pixelvault.dev — Cloudinary pricing](https://pixelvault.dev/alternatives/cloudinary-pricing/), [flarelog.dev — R2 pricing](https://flarelog.dev/cloudflare-r2-pricing)
- Resend: [turbostarter.dev — Resend pricing](https://www.turbostarter.dev/blog/resend-pricing)
- Gemini: [morphllm.com — Gemini API pricing](https://www.morphllm.com/gemini-api-pricing), [justinmckelvey.com — the 1 January increase](https://justinmckelvey.com/blog/gemini-api-pricing)
- Safari storage and Home Screen web apps: WebKit's 2020 post on tracking prevention, which
  introduced the 7-day cap and treats Home Screen web apps separately. Check WebKit's
  current documentation before relying on it.
