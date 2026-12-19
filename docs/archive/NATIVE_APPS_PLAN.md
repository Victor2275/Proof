# Proof — Native Android app, and the web app on iPhone

> **Archived.** Approved by the owner and merged into [PLAN.md](../../PLAN.md) on 2026-12-18, which is now the one plan. Kept for history; don't plan from it.

> **Status: proposed 2026-12-18, awaiting the owner's decisions (§9).**
> The owner's direction (2026-12-18): a **fully native Android app**; **iPhone and iPad use
> the web app**, installed from Safari with "Add to Home Screen", so there's no Apple
> Developer Program fee ($99/yr) and no Mac to buy; one account connecting all of them; Pro
> on sale at launch; no money spent before March 2027; the owner's own testing before any
> marketing. The original 1 April 2027 date is pushed back.
>
> This replaces the Capacitor Android app and LAUNCH_PLAN.md's "Surfaces" line (web PWA ·
> Google Play via Capacitor). Money matters are in [MONETIZATION_PLAN.md](MONETIZATION_PLAN.md).
> Once approved, CLAUDE.md's architecture rules need a native Android section (§8).

---

## 1. The dates

| Milestone | Target | Range |
|---|---|---|
| Spending starts: Google Play and the domain | 1 March 2027 | — |
| Release: the Android app in the Play Store, and Pro on sale on the web and in the app | **1 July 2027** | June–August |
| Launch posts, after two weeks of your own testing on the live release | **mid-July 2027** | — |
| Day-90 checkpoint (MONETIZATION_PLAN §9) | **mid-October 2027** | — |

The estimate assumes about 20 hours a week, with Claude writing most of the code and the
owner directing, reviewing and testing it, as the project has been built so far. **Writing
it by hand adds roughly half again:** the release moves to around October 2027.

---

## 2. The shape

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
  app, and sync already has a documented protocol (`POST /api/sync`, cursors,
  last-write-wins, tombstones, photo upload). The Android app is a new client of the same
  server.
- **Local-first holds everywhere.** The Android app keeps its cookbook in a local SQLite
  database, as the web app does in IndexedDB. Free accounts store nothing on the server.
  Sync stays Pro.
- **The core is still a Kotlin Multiplatform module**, with only Android switched on. It
  costs almost nothing extra now, and if iPhone demand shows up at the checkpoint, a native
  iPhone app can reuse it.
- **Moving between platforms:** Pro accounts sync. Free accounts move a cookbook with the
  existing `.zip` export and import, which the Android app also reads and writes.
- **The Capacitor Android app is retired** when the native one ships. Until then it stays
  as it is.
- **Repository layout:** a `mobile/` folder with `shared/` (Kotlin Multiplatform) and
  `androidApp/`. Everything builds on Windows.

---

## 3. What the Android release includes

**Everything the web app has** (owner's decision): cookbook, folders and search; the recipe
page with groups, scaling, baker's percentages, timers and sub-recipes; baking mode;
bake logs with photos, ratings and step notes; Bakes and its analytics; Shop (shopping
list, pantry, barcode scanner); Discover, publishing, forks, ratings, "I baked this" and
comments; profiles; the editor with drafts; the AI tools (import from a link, text or a
photographed page, tidy-up, substitutions); accounts (sign-up, confirmation, password
reset, export, deletion); Settings; sync; and buying Pro.

**Native touches:** timers that ring on the lock screen, the screen kept awake in baking
mode, the camera, the barcode scanner (ML Kit), the share sheet, links to `/r/...` and
`/@...` opening in the app (App Links), haptics, and the system's own text sizes.

**Assumed web-only:** the moderation and owner tools (the queue, accounts, backups, the
library). They're staff tools, not customer features (decision 2, §9).

**The design** is the same printed cookbook: the tokens and faces in DESIGN.md (Fraunces,
Source Serif 4 and Inter Tight are OFL-licensed and can be bundled), drawn with Android's
own controls, sheets and navigation.

---

## 4. iPhone and iPad: the web app, made to behave like one

There's no App Store app. iPhone and iPad users open Proof in Safari and add it to the Home
Screen, where it opens full screen with its own icon. It's the same web app as on desktop,
so it already has everything. Three things need work:

1. **Keeping the cookbook safe.** In an ordinary Safari tab, Safari deletes a site's stored
   data after about 7 days of Safari use without a visit, and for a local-first app that
   would wipe the cookbook. WebKit treats web apps added to the Home Screen separately, so
   their data isn't cleared that way. So:
   - On a first visit in Safari on an iPhone or iPad, a sheet walks through "Share → Add to
     Home Screen", in words and with a picture, and says why it matters in one line.
   - Ask the browser to keep the data permanently (`navigator.storage.persist()`).
   - Remind people who use Proof in a plain Safari tab to export a backup now and then.
     Pro sync removes the risk entirely.
2. **Timers on the lock screen.** A web app can't set an alarm on the phone itself. Home
   Screen web apps can receive push notifications (iOS 16.4 and later), so the server could
   send one when a timer ends. That means keeping a small record of each running timer and
   the device's push address on the server, even for free accounts. It bends "free accounts
   store nothing on the server" a little: it's timer data, not cookbook data, and it's
   deleted when the timer ends. The alternative is alerts only while Proof is open, with the
   screen kept awake. Decision 3, §9.
3. **Polish and testing.** Safe areas around the notch and home bar, the keyboard covering
   fields, the status-bar colour, and the screen kept awake in baking mode. Safari on your
   iPad uses the same engine as Safari on iPhone, so most of this is tested for free. Borrow
   an iPhone for a final pass.

**What it costs in reach:** iPhone users find Proof only through the web: your posts,
Google results for public recipe pages, and shared links. In the US, iPhone owners are most
of the people who pay for apps, so expect fewer iPhone sign-ups than an App Store app would
bring. Revisit at the day-90 checkpoint: if iPhone users come and stay, $99 a year is about
three annual subscribers, and the shared core is ready for a native iPhone app.

**What it saves:** $99 a year to Apple, a Mac (a few hundred dollars), about 200 hours of
iPhone work, and Apple's 15% on Pro bought on iPhone, since iPhone users buy on the web
through Paddle.

---

## 5. The work, in hours

At about 20 hours a week. Hours assume Claude writes most of the code.

| Work | Hours | Weeks |
|---|---|---|
| Money-plan prerequisites: real backups, Pro AI cap, free AI cut, legal pages, checkpoint numbers | 30 | 1.5 |
| Shared Kotlin core: local database, repository, sync, API client, maths, import/export, tests | 110 | 5.5 |
| Android screens at full parity, with the design system | 180 | 9 |
| Android native touches | 20 | 1 |
| iPhone and iPad web polish: install walkthrough, keeping the data, push alerts if chosen, Safari pass | 25 | 1.5 |
| Payments: Paddle on the web, RevenueCat with Play Billing, server entitlements | 30 | 1.5 |
| Your testing, Google's 14-day closed test, store listing, fixes | 50 | 2.5 |
| **To the release** | **≈ 445** | **≈ 22, plus 3 weeks' slack** |

**The biggest risk to the date is full parity.** Shipping the core loop first (cookbook,
recipe, baking mode, bake log, shopping list, sync, Pro) would bring the release forward to
about May 2027 (decision 1).

**After launch, every feature is built twice:** web and Android. The shared core keeps the
logic single, but screens aren't shared.

---

## 6. The calendar

| When | What |
|---|---|
| Jan 2027 | Prerequisites; start the shared Kotlin core. All free: Android Studio, the emulator, your Android phone. |
| **1 Mar 2027** | **Spending starts:** Google Play ($25 once) and the domain (~$12–20/yr). Publish the legal pages and apply to Paddle. |
| Mar–May | Android screens and native touches. You test each screen on your phone as it lands. |
| May | iPhone and iPad web polish, tested in Safari on your iPad. |
| May–Jun | Payments: Paddle on the web, RevenueCat with Play Billing in the app. |
| Jun | **Your testing:** Play's internal testing (no review), then Google's closed test with your 12 testers for 14 days in a row, which new accounts must pass before publishing. Run TESTED_FEATURES.md on your phone, your iPad, and a borrowed iPhone. |
| **1 Jul** | **Release:** Android in the Play Store, Pro on sale everywhere. The server moves to Render Starter ($7/mo); Resend Pro ($20) for the month. Two weeks of your own use on the live release. |
| **mid-Jul** | **Launch posts:** baking Discords and forums first, then r/Sourdough and r/Breadit, and TikTok alongside. |
| **mid-Oct** | Day-90 checkpoint, which also decides whether a native iPhone app is worth $99 a year. |

---

## 7. Selling Pro

- **On the web, including iPhone and iPad:** Paddle. No app store takes a cut.
- **In the Android app:** Google Play Billing, through RevenueCat, which checks receipts and
  tells the server by webhook. RevenueCat is free until $2,500 a month in tracked revenue.
  Google keeps 15% of subscriptions, so an annual subscription bought in the app nets about
  $33 instead of about $36.50 through Paddle; monthly nets about the same either way. If a
  third of subscribers buy in the Android app, revenue is about 3% lower than the money plan
  shows.
- **Same prices everywhere:** $4.99/mo or $39/yr.
- **The server stays the one record of who has Pro** (`User.plan`, `planExpiresAt`), whether
  Paddle or Google sold it.

---

## 8. Testing, and what changes elsewhere

**Automated:** the shared core's tests (`commonTest`), Compose UI tests, and the existing web
and server suites. The design rules `designSystem.test.ts` enforces on the web (no
gradients, glows or blur; contrast of at least 4.5:1) get an Android equivalent through
snapshot tests (Paparazzi). The iPhone web polish gets unit tests like any web feature.

**Yours, before any marketing:** every screen on your Android phone as it lands; the
TESTED_FEATURES.md checklist on Android, on your iPad and on a borrowed iPhone in June; the
12-tester closed test; buying, restoring and cancelling Pro in Google's test setup and in
Paddle's sandbox; sync between the web, Android and an iPhone's Home Screen web app on one
account.

**Once approved:**
- **CLAUDE.md:** "Framework: React + Vite" becomes the rule for the web app. A native Android
  section is added: Kotlin Multiplatform for the shared core, Jetpack Compose for the
  screens, the same local-first and soft-delete rules, a unit test for every feature.
- **DESIGN.md:** an Android section mapping the tokens, faces and primitives to Compose.
- **CURRENT_FEATURES.md and TESTED_FEATURES.md:** an Android section, mirrored.
- **LAUNCH_PLAN.md:** the Surfaces line and the Phase 5 Play Store notes ("sell nothing
  inside the Android app") are replaced by this plan.

---

## 9. Decisions for the owner

1. **The date:** release 1 July 2027 with full parity, or the core loop first, around May?
2. **Staff tools web-only:** moderation and the owner's tools stay on the web?
3. **iPhone timers:** push alerts from the server (a small timer record, even for free
   accounts, deleted when the timer ends), or alerts only while Proof is open?
4. **The launch posts:** mid-July, after two weeks of your own use on the live release?

---

## Sources (checked 2026-12-18)

- Google's 12-tester rule: [ontest.app — the 12 testers, 14 days rule](https://ontest.app/blog/google-play-12-testers-14-days-requirement-explained), [dev.to — what the rule requires](https://dev.to/getspecita/google-play-12-testers-for-14-days-what-the-rule-requires-345o)
- Kotlin Multiplatform: [Android Developers — Kotlin Multiplatform](https://developer.android.com/kmp), [Kotlin — KMP overview](https://kotlinlang.org/docs/multiplatform/kmp-overview.html)
- RevenueCat pricing: [costbench — RevenueCat](https://costbench.com/software/subscription-billing/revenuecat/)
- Safari storage and Home Screen web apps: WebKit's 2020 post on tracking prevention, which
  introduced the 7-day cap and treats Home Screen web apps separately. Check WebKit's
  current documentation before relying on it.

*Written 2026-12-18.*
