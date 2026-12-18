# AI tells: verified

*Run 2026-12-01 · --ai_check · from `round-1/ai-checker.md`, each tell checked by the session against the cited shot,
text file or source line.*

**Verdict: SOME TELLS** (the checker's, confirmed). After verification and a second pass by the session at the
owner's request, 15 of the 36 listed flags are found, plus one the list doesn't have (A37). That's 15 tells:
2 strong, 8 moderate, 5 faint. The screens' look reads as hand-made. The copy slips into the design documents' own
voice in places. The repository reads as agent-built: the README, comments that narrate the build with plan change
numbers, tests named after build phases, and stacked planning documents.

## Verified tells

| AI-ID | Flags | Category | Tell | Strength | Evidence (session-checked) | Fix | Label | Session note |
|---|---|---|---|---|---|---|---|---|
| AI-1 | A9, A16, A17, A20, A33 | code | README is a stock AI pitch: "🥖 Proof — Sourdough & Culinary Lab Manual", "A high-performance, single-user Digital Recipe & Sourdough Lab Manual", emoji section heads (🌟 📖 👨‍🍳 📅 📸), "Instantly generate", "Smart Timer Detection". | **strong** (confirmed) | `README.md:1`, `:3`, `:9`, `:11`, `:16`, `:22`; 117 non-blank lines in the same register | Rewrite as a short plain README: what Proof is in one line, how to run it, how it is tested, pointers to DESIGN.md and LAUNCH_PLAN.md. No emoji, no feature marketing. | WITHIN RULES | Also stale: "single-user" contradicts LAUNCH_PLAN.md. |
| AI-10 | A14, A36 | look | **Session-found.** Every app icon (favicon, apple-touch, PWA 192/512, mask-icon) is the retired Step Row mark: a true-black square with four keys, one lit iOS red `#ff3b30`. It is the first thing seen in a browser tab and on a home screen, and it belongs to neither the paper look nor its palette. | **moderate** | `public/favicon.svg`; `public/apple-touch-icon.png`; `scripts/generate-icons.mjs:27-31` (`GROUND = '#000000'`, `KEY_NOW = '#ff3b30'`, and the comment "Dark is the default theme, so it is the icon"); `index.html:8` | Redraw the icons from the paper tokens (paper `#FBF7F0` ground, ink, one paprika `#B5391F` mark, e.g. a Fraunces "P" or the ribbon bookmark) by changing the generator's constants and re-running it. Set `mask-icon` to `#B5391F`. | WITHIN RULES (the tell itself breaks R8 "never true black" and R23 "the Step Row never comes back") | The checker read the favicon as "a real SVG favicon" and missed that it is the retired design. |
| AI-2 | A36 | code | The landing page and app shell have no `<meta name="description">` and no `og:*`/Twitter tags, so a link to the home page shares with no preview card. | **moderate** (confirmed, narrowed) | `index.html:1-31` (no description, no `og:`) | Add a description and `og:title`, `og:description`, `og:image` (the Danish rye photo already in `public/landing/`) to `index.html`. | WITHIN RULES | Narrowed: shared recipe links (`/r/:slug`) already get OpenGraph from `server/services/shareMeta.ts:96`. The mask-icon colour moved to AI-10. |
| AI-3 | A7, A8 | look | The empty cookbook opens on three equal tinted tiles in a row at desktop width, each a line icon in a white circle, a serif title and a grey subline: "Write it", "Paste a link or text", "Photograph a page". At 375 px they stack as three identical cards. | **moderate** (confirmed) | `first-timer__stranger-empty-cookbook__light__w1280__fold.png`, `first-timer__stranger-first-open__light__w375__fold.png` | One panel of full-width rows (`Panel`/`PanelRow`) with chevrons and no icon circles, in the same furniture as the cookbook's Contents list. | WITHIN RULES | The first thing a new user sees in the app, so it weighs more than its single screen. |
| AI-4 | A7, A8, A19 | look | The landing page runs hero → demo → a three-up strip ("Works offline", "Timers in every step", "Share a recipe"), each with a small line icon above an equal-length line → closing CTA. | **moderate** (confirmed) | `first-timer__stranger-landing__light__w1280__page.png`; `…__text.txt` "Works offline / Your cookbook lives on this device." | Fold the three facts into the Danish rye demo as margin notes on the parts they describe (a timer on a step, a share mark on the card, "on this device" under the title), or set them as one plain sentence. Drop the icons. | WITHIN RULES (R26: the landing may persuade) | No logos, testimonials, pricing or FAQ, so A28 stays not found; this strip is the one template piece left. |
| AI-5 | A19, A22 | copy | The headline is a three-beat triplet, "Bake it. Write it down. Bake it better.", and "Open my cookbook" appears twice on the landing page with the same label. | **moderate** (raised in the second pass) | `first-timer__stranger-landing__light__w1280__text.txt` | Keep the subhead's plain line as the claim, or make the headline concrete to the log. Let the closing button say something the first one didn't (e.g. "Start with the next thing you bake" as the button). | WITHIN RULES | Dropped the checker's "404 has two stock buttons": they read "Search" and "Back to the cookbook", which aren't stock. |
| AI-7 | A27 | content | Every Discover card carries the same byline, "@proof". | faint (confirmed, as layout) | `link-follower__stranger-discover__light__w1280__text.txt` | Show a byline only when the visible recipes have more than one author. | WITHIN RULES (R11) | Not only review data: the live library's 203 records carry no author, so today every published recipe is the site's own. The cheesecake's "BEST … Oh, and there's no water bath required!" is copied from a food blog in the live library, so it isn't counted. |
| AI-8 | A8 | look | Icons in front of Export, Import and "How Proof works" in Settings, and the book icon on "Open my cookbook". | faint (confirmed) | `librarian__regular-settings__light__w375__page.png`; `first-timer__stranger-landing__light__w375__fold.png` | Drop the icons from Export, Import and Help, and from the landing button. Keep icons where they are the control (search, overflow, tabs). | WITHIN RULES | |
| AI-11 | A29, A36 | code | **Session-found.** The PWA manifest describes Proof as "A private digital laboratory for recipe formulation." (the Black & Gold era's pitch, shown when the app is installed), and `index.html` links `/manifest.json`, a file that doesn't exist. The dev server answers it with the app's HTML, which is the "Manifest: Line 1, column 1, Syntax error" console noise. vite-plugin-pwa writes its own manifest link. | faint | `vite.config.ts:17`; `index.html:11`; `curl localhost:5173/manifest.json` → 200 `text/html` | Description: "Your recipes, and what happened each time you made them." (the landing's own subhead). Delete the `/manifest.json` link. | WITHIN RULES | |
| AI-12 | A35 | code | **Session-found.** `InstrumentRow` is exported from `src/components/ui` and documented in DESIGN.md and CLAUDE.md, but no screen uses it; only `/lab` renders it. | faint | `src/components/ui/index.ts:26`; only other use `src/components/Lab.tsx:385` | Delete it, its Lab entry and its two mentions in DESIGN.md and CLAUDE.md, or put it to work on the cupboard it was kept for. | WITHIN RULES (CLAUDE.md: no unreferenced files) | The checker didn't scan for dead code; the session counted outside uses of every primitive. Every other primitive has at least one. |

## Second pass (session, at the owner's request)

The checker searched the code for fixed phrases ("TODO", "Add more as needed") and the copy for listed frames. The
session looked for the same habits in forms a phrase list can't catch. AI-5 is re-rated here too.

| AI-ID | Flags | Category | Tell | Strength | Evidence (session-checked) | Fix | Label |
|---|---|---|---|---|---|---|---|
| AI-13 | A34, A33 | code | Comments narrate how the code was built rather than what it does: 75 history comments ("Kept from before, all of it", "The markdown editor that used to live here is gone"), and 29 of 87 component files cite plan phases and change numbers ("The cookbook (UI overhaul Phase 4, changes 43–57)"). One cites "the direction contract". | **strong** | `src/components/Dashboard.tsx:52`, `src/components/BakesPage.tsx:17`, `src/components/LandingPage.tsx:7`, `src/components/BakingMode.tsx:42`, `src/components/GeneralNotes.tsx:10`, `scripts/generate-icons.mjs:4` | Comments say what the code does and why it's that way now. History goes to git and the ADRs; change numbers come out. | WITHIN RULES |
| AI-14 | A33 | code | Four test files are named after build phases, not what they test: `phase2.test.tsx` holds Disclosure, Toast, useUndoableAction, Sheet detents and PageHeader. | moderate | `src/components/ui/phase2.test.tsx:14-229`, `phase3.test.tsx`, `phase4.test.tsx`, `phase6.test.tsx` | Split or rename them by primitive (`Toast.test.tsx`, `Stars.test.tsx`…), as `Sheet.test.tsx` and `Menu.test.tsx` already are. | WITHIN RULES |
| AI-15 | A33 | code | Stacked planning documents at the repo root, three of them superseded (ROADMAP.md, ImprovementPlan.md, REWORK_PLAN.md), alongside PRODUCT.md, AI_SETUP.md, LAUNCH_PLAN.md and DESIGN.md, so CLAUDE.md needs a "Which document wins" table. | moderate | repo root listing; `CLAUDE.md` "Which document wins" | Move the superseded plans to `docs/archive/` and update CLAUDE.md's table. Keep README, DESIGN.md and LAUNCH_PLAN.md at the root. | WITHIN RULES |
| AI-16 | A37 *(new: design-rationale copy)* | copy | The design documents' own wording reaches the user, and Settings adds explaining second sentences: "Dark is the same book at night. System follows the device." (CLAUDE.md: "Dark is the same book at night — warm charcoal"), "A buzz when a step moves on or a timer ends. Phones only.", "Restore an export. Newer changes here are kept." | moderate | `src/components/Settings.tsx:242`, `:264`, `:344`; `CLAUDE.md:116`; `librarian__regular-settings__light__w375__text.txt` | Labels that say what a control does and stop: no caption under Light / Dark / System, "A buzz when a step moves on or a timer ends.", "Restore an export." Keep the book metaphor in the furniture, not in captions. | WITHIN RULES (R24: copy says less) |
| AI-17 | A27 | content | Discover's subtitle says "Recipes from other bakers." while every recipe on it is the site's own (no author on any of the live library's 203 records). | faint | `src/components/Discover.tsx:96`; `link-follower__stranger-discover__light__w1280__text.txt` | Drop the subtitle, or let it say what's there until other bakers publish. | WITHIN RULES (R11) |

**AI-5 re-rated faint → moderate.** Taken alone each three is harmless, but on a stranger's first path they keep
coming: the three-beat headline, three feature items, a demo with three bakes, three ways to add a recipe, three
starter recipes at desktop width. Together they are the pattern a newcomer is most likely to notice. Fix: break the
rhythm where it costs nothing (fixes 4, 5 and 7 cover the headline, the strip and the empty-state tiles; the
starters and the demo's bakes need not stop at three).

## Excluded

| AI-ID | Claimed | Why it's excluded |
|---|---|---|
| AI-6 | "Wave to advance" and "Voice commands" are scaffold settings that do nothing (A30). | Both work. Wave opens the camera (`src/components/BakingMode.tsx:256`, `getUserMedia`) and is also in baking mode's menu (`:480`); voice uses `react-speech-recognition` with real commands (`:173-206`). Not a scaffold. |
| AI-9 | Em-dashes in bake notes read as AI (A20). | The bake notes are written for the review (BRIEF.md, "What in the data is not the app's fault"). The checker said so itself; there's no product tell. |

## Checklist corrections

| Flag | Checker | Session | Why |
|---|---|---|---|
| A14 | not found | **found** (AI-10) | The app icon is true black with a single neon-red key. The app's own dark theme is fine. |
| A29 | not found | **found**, faint (AI-11) | `index.html` links a manifest file that doesn't exist. |
| A30 | found | **not found** | AI-6 excluded: the features work. |
| A35 | can't tell | **found**, faint (AI-12) | `InstrumentRow` has no product use. |
| A34 | not found | **found**, strong (AI-13) | Second pass: no stock comments, but 75 comments narrate the build and 29 files cite plan change numbers. |
| A19 | found, faint | found, **moderate** (AI-5) | Second pass: the threes add up along the stranger's path. |
| A27 | found, faint | found, faint (AI-7, AI-17) | Second pass: Discover's subtitle claims other bakers. |
| A37 | — | **found** (AI-16) | New flag: the design documents' wording shown to users as copy. |
| A36 | found | found, narrowed | Shared recipe links have OG tags; the shell doesn't. The icon is the bigger half (AI-10). |

The session re-checked the "not found" marks on the landing page and the main screen (the regular cookbook):
A1–A6, A10–A13, A15, A18, A21, A23–A26 and A28 hold on both. The landing's hero photo is a real photograph of rye
bread (`public/landing/danish-rye.webp`). Its source isn't recorded, so A11 stays not found rather than proven.

## What reads as hand-made (the checker's list, unchanged)

| Screen | What | Why it's clearly deliberate | Evidence |
|---|---|---|---|
| 404 | "p. 404 / That page isn't in this book." with "Look for a recipe" and "Back to the cookbook" | A page number as the error code and book language throughout: no cartoon, no "Oops!". | `librarian__regular-not-found__light__w1280__text.txt` |
| Landing | A worked example (Danish rye bread, bakes 1 to 3, "Next time: Proof an hour longer.", a "Best" stamp) instead of a screenshot mock or stock hero | It shows the product's actual idea, the bake log, with real structure. Also uses a plain photo of rye bread. | `first-timer__stranger-landing__light__w1280__page.png` |
| Cookbook | A ribbon bookmark on "Pick up where you left off", a "Contents" list with dotted leaders and counts, a Chapters / A-Z switch | It borrows printed-book furniture rather than generic cards. | `librarian__regular-cookbook__light__w1280__fold.png` |
| Whole app | Warm paper and a single paprika accent, no gradients, glass or glow; serif titles, an italic section name ("Recently baked"), a Source Serif body | A confident three-face system. A designer chose it; averaged output is Inter and white cards. | `librarian__regular-cookbook__light__w1280__fold.png`, `src/designSystem.test.ts` (enforced) |
| Recipe | "Step 1 · 15 min · assumed" and the schedule warning: "3 of 12 steps name their own time, and the recipe has no recorded total, so the others are drawn at 15 minutes each." | The product refuses to pass off placeholder timings as real, which is not typical of generated UI. | `mid-bake__regular-recipe__light__w1280__text.txt` lines 23-27 |
| Bakes | "17 bakes · 6 recipes · best: Braised stuffed cabbage"; a "Best" stamp only on a real best | Specific and data-driven, never padded. | `mid-bake__regular-bakes-journal__light__w1280__text.txt` |
| Settings | Honest storage rows: "290 KB of 3.0 GB", "Kept when space runs low: Not promised", "Server: Reachable" | A real local-first product's concerns, not scaffold toggles. | `librarian__regular-settings__light__w1280__text.txt` lines 26-31 |
| Copy overall | Short, plain empty states with different wording each time: "Your cookbook is empty", "Anything that isn't a recipe.", "Mark what's in your kitchen; recipes will tell you what's missing." | Not one repeated cheerful pattern; no "Nothing here yet! Start by…". | text files for empty cookbook, notes and cupboard |
