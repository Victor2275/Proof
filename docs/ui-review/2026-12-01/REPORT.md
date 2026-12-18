# UI review 2026-12-01: what to change and why

*2026-12-01 · branch `main` @ `2b88f89` · mode: ai_check · report page: https://claude.ai/artifact/G4K2cTVDhxdeawDitDvLcM*

## The verdict
**SOME TELLS.** 15 of 36 common flags found, plus one the list doesn't have (A37). That's 15 tells: 2 strong,
8 moderate, 5 faint. Where they sit matters more than the count:

- **The look reads as hand-made.** Paper and ink, three faces, one accent, book furniture (ribbon, contents with
  dotted leaders, a "p. 404"), and screens that refuse to pass placeholder timings off as measured. Two screens fall
  back on stock patterns: the empty cookbook's three icon tiles and the landing page's three-feature strip.
- **The copy mostly says little, but slips into the spec's voice.** "Dark is the same book at night" is a line from
  CLAUDE.md, shown in Settings, and the run of threes on a stranger's first path adds up.
- **The repository reads as agent-built.** An emoji README, comments that narrate the build and cite plan change
  numbers in 29 of 87 component files, tests named after build phases, and planning documents stacked at the root.
  If the repo is ever public or shown as a portfolio piece, these are the tells people will see first.

The AI Checker's first pass found the README, the metadata and the two stock-pattern screens. The session added the
app icon, the manifest, an unused component, and in a second pass at the owner's request the code-comment,
test-name, planning-document and copy tells. It also re-rated the groups of three from faint to moderate.

## Fixes, in order
*Ranked by strength, then by how many screens the tell shows on, then by cost. Fixes that share one change are
grouped.*

| # | Fix | Clears | Strength | Where | Cost |
|---|---|---|---|---|---|
| 1 | Rewrite the README as a short plain document: what Proof is, how to run and test it, pointers to DESIGN.md and LAUNCH_PLAN.md. No emoji, no feature marketing, no "single-user". | A9, A16, A17, A20, A33 · AI-1 | strong | README (the repo's front page) | S |
| 2 | Rewrite comments to say what the code does and why it's that way now. Take out plan phases, change numbers and "used to" history; that lives in git and the ADRs. | A34, A33 · AI-13 | strong | 29 component files, scripts | M |
| 3 | Redraw the app icons from the paper tokens (paper ground, ink, one paprika mark) by changing the constants in `scripts/generate-icons.mjs` and re-running it. Set `mask-icon` to `#B5391F`. | A14, A36 · AI-10 | moderate | every browser tab, home screen and install | S |
| 4 | One head-and-manifest pass: add a description and `og:` tags (with the Danish rye photo) to `index.html`; replace the manifest's "private digital laboratory for recipe formulation" with the landing's own subhead; delete the dead `/manifest.json` link. | A36, A29 · AI-2, AI-11 | moderate | every share of the home page, every install | S |
| 5 | Empty cookbook: replace the three icon-in-circle tiles with one panel of full-width rows and chevrons, like the cookbook's Contents. | A7, A8 · AI-3 | moderate | empty cookbook (the first screen inside the app), both widths | S |
| 6 | Landing page: fold "Works offline", "Timers in every step" and "Share a recipe" into the Danish rye demo as margin notes on the parts they describe, and drop the three-up strip and its icons. | A7, A8, A19 · AI-4 | moderate | landing, both widths | S |
| 7 | Break the run of threes on the stranger's path: let the closing landing button say something the first one didn't, consider the plain subhead over the triplet headline, and don't stop the starters and the demo's bakes at three. | A19, A22 · AI-5 | moderate | landing, empty cookbook | S |
| 8 | Settings copy says what a control does and stops: no caption under Light / Dark / System; "A buzz when a step moves on or a timer ends."; "Restore an export." | A37 · AI-16 | moderate | settings | S |
| 9 | Repo housekeeping: split the `phase*.test.tsx` files by primitive; move ROADMAP.md, ImprovementPlan.md and REWORK_PLAN.md to `docs/archive/` and update CLAUDE.md's "Which document wins" table. | A33 · AI-14, AI-15 | moderate | repo (no screen) | S |
| 10 | Drop decorative icons from Export, Import, "How Proof works" and the landing's "Open my cookbook". | A8 · AI-8 | faint | settings, landing | S |
| 11 | Discover: drop "Recipes from other bakers." while every recipe is the site's own, and show a byline only when there's more than one author. | A27 · AI-7, AI-17 | faint | Discover, profile | S |
| 12 | Delete `InstrumentRow` (no screen uses it) and its mentions in DESIGN.md, CLAUDE.md and `/lab`. | A35 · AI-12 | faint | none (code) | S |

Fix 1 clears the most flags (five), then fix 6 (three). Fixes 2, 3, 4, 5 and 7 tie on two each.

## The checklist
| Flag | Status | Evidence | AI-ID |
|---|---|---|---|
| A1 Decorative gradients | not found | No gradient in any capture; `src/designSystem.test.ts` fails the build on one | |
| A2 Glassmorphism | not found | Sheets and bars are flat; blur is test-banned | |
| A3 Glows, coloured shadows | not found | Every fold shot | |
| A4 Component-library defaults | not found | Bespoke `src/components/ui`; no shadcn | |
| A5 Every card identical | not found | Tiles, panels, plates and the ribbon card differ | |
| A6 Centred hero with pill badge | not found | `first-timer__stranger-landing__light__w1280__fold.png`: left-aligned, no badge | |
| A7 Three-up feature grid with icons | **found** | Empty cookbook tiles; landing feature strip | AI-3, AI-4 |
| A8 Icon on every heading or button | **found** | Empty-cookbook tiles, landing strip, Settings buttons | AI-3, AI-4, AI-8 |
| A9 Emoji as icons | **found** | `README.md:1,9,11,22` only; none in the UI | AI-1 |
| A10 Sparkles for "smart" | not found | No capture text or icon | |
| A11 Generic imagery | not found | Real food photographs; hero source unrecorded | |
| A12 One default sans | not found | Fraunces, Source Serif 4, Inter Tight | |
| A13 Gradient or picked-out headline word | not found | Landing headline is one colour | |
| A14 Near-black with neon accent | **found** | The app icon: `#000000` with a `#ff3b30` key. The app's dark theme is warm charcoal `#16120f` on every screen | AI-10 |
| A15 Everything centred | not found | Left-aligned, two-pane layouts | |
| A16 Hype verbs | **found** | `README.md:3` "high-performance"; none in the UI | AI-1 |
| A17 Filler adverbs | **found** | `README.md:16` "Instantly generate"; none in the UI | AI-1 |
| A18 Stock frames | not found | No capture text | |
| A19 Groups of three | **found**, moderate | Triplet headline, three facts, three bakes, three ways in, three starters | AI-4, AI-5 |
| A20 Heavy em-dashes, exclamations | **found** | README only (the bake-note dashes are review data) | AI-1 |
| A21 Benefit with no product named | not found | The landing subhead says what Proof is. The manifest's "digital laboratory" line is grandiose but names it (AI-11) | |
| A22 Same generic CTA everywhere | **found**, faint | "Open my cookbook" twice on the landing (specific, but repeated) | AI-5 |
| A23 Identical cheerful empty states | not found | Each empty state is worded differently | |
| A24 Placeholder people and companies | not found | src and captures | |
| A25 Round invented numbers | not found | Landing and all captures | |
| A26 Unsourced testimonials, logos | not found | Landing | |
| A27 Placeholders shown as real | **found**, faint | "@proof" on every Discover card under "Recipes from other bakers."; placeholder timings are labelled "assumed" | AI-7, AI-17 |
| A28 Full landing template | not found | Hero, demo, strip, CTA; no logos, testimonials, pricing or FAQ | |
| A29 Links to things that don't exist | **found**, faint | `index.html:11` links a missing `/manifest.json` | AI-11 |
| A30 Scaffolded features | not found | Wave and voice work (`BakingMode.tsx:173-256`) | |
| A31 Needless modals or toasts | not found | Sheets carry real work | |
| A32 Framework palette classes | not found | Grep over `src` for `indigo-`, `slate-`, `zinc-` and the rest | |
| A33 Generator output left as is | **found** | README; phase-named tests; stacked planning documents | AI-1, AI-14, AI-15 |
| A34 Stock comments | **found**, strong | No stock phrases, but 75 comments narrate the build and 29 files cite plan change numbers | AI-13 |
| A35 Unused components | **found**, faint | `InstrumentRow`: exported, documented, used only in `/lab` | AI-12 |
| A36 Default metadata | **found** | No description or OG on the shell; icon in a retired look | AI-2, AI-10 |
| A37 *(new)* Design-rationale copy | **found**, moderate | "Dark is the same book at night." in Settings is CLAUDE.md's own line; explaining second sentences | AI-16 |

*Corrections the session made to the checker's marks:*
- *A14, A29 and A35 changed to found: the checker didn't look inside the icon, the manifest link or for unused
  components.*
- *A34 changed to found in the second pass: the checker searched for stock phrases only.*
- *A30 changed to not found: the wave and voice settings drive real features.*
- *A19 raised to moderate in the second pass.*
- *A36 narrowed: shared recipe links already get OpenGraph tags from `server/services/shareMeta.ts`.*
- *A37 added, for a tell the list doesn't cover.*

## AI tells
*From the AI Checker, prompted once and verified by the session, plus the session's own tells. Verdict: SOME TELLS.*

| AI-ID | Category | Tell | Strength | Evidence | Fix | Became |
|---|---|---|---|---|---|---|
| AI-1 | code | README written as an emoji feature pitch ("🥖 Proof — Sourdough & Culinary Lab Manual", "high-performance, single-user") | strong | `README.md:1-22` | Plain short README | Fix 1 |
| AI-13 | code | Comments narrate the build: 75 history comments; 29 of 87 component files cite "UI overhaul Phase N, changes X–Y" *(session, second pass)* | strong | `Dashboard.tsx:52`, `BakesPage.tsx:17`, `LandingPage.tsx:7`, `generate-icons.mjs:4` | Comments say what and why-now; history to git | Fix 2 |
| AI-10 | look | App icons are the retired Step Row mark: true black, one `#ff3b30` key *(session)* | moderate | `public/favicon.svg`, `scripts/generate-icons.mjs:27-31` | Redraw from paper tokens | Fix 3 |
| AI-2 | code | No description or OG tags on the shell and landing | moderate | `index.html` | Add them | Fix 4 |
| AI-3 | look | Empty cookbook: three equal icon-in-circle tiles | moderate | `first-timer__stranger-empty-cookbook__light__w1280__fold.png` | One panel of rows | Fix 5 |
| AI-4 | look | Landing: three-up icon feature strip | moderate | `first-timer__stranger-landing__light__w1280__page.png` | Fold into the demo as margin notes | Fix 6 |
| AI-5 | copy | Groups of three along the stranger's path; the same CTA label twice *(re-rated in the second pass)* | moderate | `first-timer__stranger-landing__light__w1280__text.txt` | Break the rhythm | Fix 7 |
| AI-16 | copy | The design documents' wording as UI copy; explaining second sentences in Settings *(session, second pass)* | moderate | `Settings.tsx:242,264,344`; `CLAUDE.md:116` | Say what it does and stop | Fix 8 |
| AI-14 | code | Tests named after build phases (`phase2.test.tsx` holds five unrelated primitives) *(session, second pass)* | moderate | `src/components/ui/phase2.test.tsx:14-229` | Split by primitive | Fix 9 |
| AI-15 | code | Planning documents stacked at the root, three superseded *(session, second pass)* | moderate | repo root; CLAUDE.md "Which document wins" | Archive the superseded ones | Fix 9 |
| AI-8 | look | Decorative icons on Export, Import, Help, landing button | faint | `librarian__regular-settings__light__w375__page.png` | Drop them | Fix 10 |
| AI-7 | content | "@proof" byline on every Discover card | faint | `link-follower__stranger-discover__light__w1280__text.txt` | Byline only with more than one author | Fix 11 |
| AI-17 | content | "Recipes from other bakers." over recipes that are all the site's own *(session, second pass)* | faint | `src/components/Discover.tsx:96` | Drop or correct the subtitle | Fix 11 |
| AI-11 | code | Manifest says "private digital laboratory for recipe formulation"; dead `/manifest.json` link *(session)* | faint | `vite.config.ts:17`, `index.html:11` | Plain description; delete the link | Fix 4 |
| AI-12 | code | `InstrumentRow` unused outside `/lab` *(session)* | faint | `src/components/ui/index.ts:26`, `src/components/Lab.tsx:385` | Delete | Fix 12 |

**What reads as hand-made:**
- 404: "p. 404 / That page isn't in this book.": book language, no "Oops!".
- Landing: a worked Danish rye example with three bakes, a "Next time" note and a "Best" stamp, not a stock hero.
- Cookbook: the ribbon on "Pick up where you left off", Contents with dotted leaders and counts, Chapters / A–Z.
- Whole app: warm paper, one paprika accent, three faces, no gradients, glass or glow, all enforced by a test.
- Recipe: "15 min · assumed", and a schedule warning that says which timings are guesses.
- Bakes: "17 bakes · 6 recipes · best: Braised stuffed cabbage", and a "Best" stamp only on a real best.
- Settings: honest storage rows ("Kept when space runs low: Not promised").
- Copy: every empty state worded on its own, none of them cheerful boilerplate.

## Excluded findings
2 of the checker's 9 tells were excluded:

| Reviewer ID | Claimed | Why it's excluded |
|---|---|---|
| AI-6 | "Wave to advance" and "Voice commands" are scaffold settings (A30) | Both work: the camera via `getUserMedia` (`BakingMode.tsx:256`) and voice via `react-speech-recognition` (`:173-206`) |
| AI-9 | Em-dashes in bake notes read as AI (A20) | The bake notes were written for the review; the brief lists them as not the app's fault |

## How this review ran
- **Capture:** 62 screen states (26 screens, 375 px and 1280 px, light plus dark where used at night). Every
  `facts.json` was clean; no capture problems to fix.
- **Reviewer:** the AI Checker, prompted once, over every screenshot, its text and the source.
- **Verification:** the session opened every cited shot and source line, re-checked the not-found marks on the
  landing page and the cookbook, and added three tells (AI-10, AI-11, AI-12).
- **Second pass:** at the owner's request, the session reviewed the checker's output on its own terms, looking for
  the same habits in forms a phrase list can't catch. It added AI-13 to AI-17 and re-rated AI-5.
- **Files:** `BRIEF.md`, `RULES.md`, `agents.md`, `round-1/ai-checker.md`, `ai-tells.md`, `REPORT.md`, `page/`.
