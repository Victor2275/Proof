# Keeper, checking round 2

*Session note: the first attempt at this reply was cut off by a usage limit; the Keeper was asked to finish, and this
is the reply it returned.*

## Verdicts
"My findings it addresses" is "—" throughout: the Keeper files no findings. Score is how well the proposal moves my goal, which is fixing the findings without throwing out what works (5 = fixes it and protects the keep items).

| Proposal | Verdict | My findings it addresses | What it breaks for me | Amendment that would earn my ADOPT | Score 1–5 |
|---|---|---|---|---|---|
| P-01 The recipe opens on a bake card | ADOPT | — | Nothing unmitigated. K-7 is kept as a plain 2:1 full-width band. If the acceptance test at 375×812 fails and the thumbnail fallback is used, that is HARMS K-7 on phones, and the owner should read it as the price. K-1 and K-18 are strengthened. | (Earned.) Run the acceptance test in the build, not by eye. Keep the band's focal point, and keep it free of overlays (R16). | 5 |
| P-02 What you changed, in pencil | ADOPT | — | Nothing. K-3's two-line note stays, the change is a third line, and K-14 holds because nothing is inferred. | (Earned.) Keep "Changed:" absent when nothing was written, and the star comparison against the earlier bake only when both have stars. | 4 |
| P-03 One way to finish a bake | ADOPT | — | Nothing. K-6's fields, Dictate and the single pinned "Log this bake" are kept. K-16 gets a clear rule: "Close" on forms, "Done" on sheets with nothing to save. | (Earned.) Keep draft-on-close so "Close" never loses typing. | 4 |
| P-04 Each ingredient line belongs to one step | ADOPT | — | Nothing. K-2 gains accuracy, and the ambiguity line is small and outside the step text. | (Earned.) | 3 |
| P-05 Baking mode carries last time's pencil | ADOPT | — | Nothing. K-2: no new controls, Next stays alone in the thumb zone, and the pencil note never sits between step and Next. | Keep the large oven/timer figure from competing with the step text. It stays small enough that the instruction remains the biggest type. | 4 |
| P-06 Enter never saves; form starts with the recipe | ADOPT | — | Nothing. K-20 is kept: the preview, Save in the header on desktop, and per-photo state in the "More" summary. K-9's three routes are kept on the empty cookbook. | (Earned.) | 4 |
| P-07 "Type it all" optional mode | AMEND | — | Residual HARMS K-20 and K-9 if "Edit here" and the new-recipe default become this mode. K-14 is fine because each tag is shown and correctable. It is still a rule break (R25) at cost L. | Keep rows as the default for a blank recipe and for "Write it" on the empty cookbook. "Edit here" on the recipe page opens Type it all only if that mode never retags a line the baker did not touch. Ship it after P-06, so F-07 and F-08 are already fixed without it. The desktop preview and "Won't publish" stay as written. | 3 |
| P-08 The cookbook is an index on a phone | ADOPT | — | Nothing unmitigated. K-5 stays a card with a small photo, stars, bake count and last note. K-13's counts and dot leaders and the A–Z rail live in the jump control. K-12 stays pinned. | (Earned.) Keep "Recently baked" directly under the ribbon card and keep the leaders in the jump control. | 4 |
| P-09 Search understands when | ADOPT | — | Nothing. K-12 strengthened. "It quotes, it doesn't compose" keeps K-14. | None. | 5 |
| P-10 Plan several bakes at once | ADOPT | — | Nothing. K-15 and K-14 strengthened. | None. | 4 |
| P-11 Save stays on the page, with a way on | ADOPT | — | Nothing. K-10 kept: no sign-up, one primary action. | None. | 4 |
| P-12 Times say when it will be ready | ADOPT | — | Nothing. K-14 strengthened, and "when unsure, it prints nothing" is the condition I asked for. | None. | 4 |
| P-13 Account offered once there's something to protect | ADOPT | — | Nothing unmitigated. K-17 is kept, "Sign in" stays in the avatar menu, and the offer is one dismissible row, never in the log flow. A small residual risk to K-3: a row above the journal pushes the first bake down. R26 is still a labelled rule break. | Keep the row to one line and dismissible with one tap. If it would push the first journal row below the fold at 375×812, place it directly under the header line instead of above the Journal / By recipe switch. | 3 |
| P-14 Sign-up says what it's for | ADOPT | — | Nothing. K-16 and K-17 kept, and "It stays on this one either way" is K-17 said at the right moment. | None. | 4 |
| P-15 Settings live where they act | ADOPT | — | Nothing. K-2 kept (toggles only in the ••• menu, after "Finish and log"). K-17 strengthened by "Back up your cookbook". | None. | 3 |
| P-16 Scaling prints what you can measure | ADOPT | — | Nothing. K-18's stepper and grams stay. | None. | 3 |
| P-17 The small slips | ADOPT | — | Nothing. K-14's in-voice 404 stays, with a visible button, and the strip never appears in baking mode. | None. | 3 |
| P-18 Bakes show progress honestly, and any two bakes compare | ADOPT | — | Nothing. K-3 and K-4 kept, with numbering and a "changed" line added. "★3 every time" and "Your best" keep K-14, and pencil rather than amber keeps K-8. | None. | 4 |
| P-19 Recipe page and baking mode are one scroll | REJECT | — | HARMS K-2 (the separate chromeless one-step screen) and K-7 (the printed recipe page). Rule break R21. The v2 change (one full ingredients card) does not touch this. | Fails my goal: it removes the screen the mid-bake baker relies on, and P-05 already fixes F-06 and the step count. Mitigation: borrow baking mode's step-card styling for the recipe's method if wanted, but keep "Start cooking" opening the separate screen. Dropping P-19 loses nothing that P-01 and P-05 do not already cover. | 2 |
| P-20 One search per width, notes as a chapter | ADOPT | — | Nothing. K-12 and K-11's desktop search stay, and K-13's Contents absorbs "Scraps". | None. | 3 |

## What changed my mind
- **P-01: AMEND → ADOPT.** Earned by the v2 revision that replaced the 56 px thumbnail with a plain 2:1 full-width band, added the 375×812 acceptance test, and named K-7 as the price if the fallback is used. That was my amendment.
- **P-06: AMEND → ADOPT.** Earned by the "More" row summary ("1 photo · won't publish · Dessert"), which keeps K-20's per-photo state visible, and by the empty cookbook keeping its three full routes (K-9).
- **P-07: REJECT → AMEND.** Earned by the change from a replacement to an optional "Type it all" mode with rows as the default, tappable and correctable tags, a "Check" key, Save writing only touched lines, Undo, and preview and per-photo state kept. It stays AMEND rather than ADOPT because it is still an R25 break at cost L, and I want rows kept as the default for blank recipes and "Write it".
- **P-08: AMEND → ADOPT.** Earned by the ribbon card staying a card (small photo, stars, bake count, last note) with "Recently baked" directly beneath it, and by the dot leaders and counts staying in the jump control (K-5, K-13).
- **P-13: AMEND → ADOPT.** Earned by Sign in staying in the avatar menu, and by the offer becoming a one-time, dismissible row on Bakes, never in the log flow, that says where the bakes live (K-17). I added a placement condition so it cannot push the journal off the first screen.
- **P-19: REJECT → REJECT (unchanged).** The only revision is a full ingredients card. It does not answer my reason, which is that a separate chromeless step screen (K-2) is lost.
- **Unchanged ADOPTs (P-02, P-03, P-04, P-05, P-09, P-10, P-11, P-12, P-14, P-15, P-16, P-17, P-18, P-20):** the revisions to them met my round-1 conditions, but my verdicts stay the same.
