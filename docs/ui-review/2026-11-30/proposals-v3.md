# Proposals v3, run 2026-11-30 (--extreme)

*Checking round 3 of 3: **final**. Direction D-1, the same book, a shorter path. This is a ratification: v3 changes
wording and states the acceptance conditions reviewers asked for in round 2. It changes no proposal's substance. Give
your verdicts and your top 10.*

## Round 2 tally

| Proposal | First-Timer | Link Follower | Mid-Bake | Librarian | Keeper | Mean |
|---|---|---|---|---|---|---|
| P-01 Bake card | ADOPT 4 | ADOPT 5 | ADOPT 5 | AB | ADOPT 5 | 4.75 |
| P-02 Pencil changes | AB | AB | ADOPT 4 | AB | ADOPT 4 | 4.00 |
| P-03 One finish | ADOPT 4 | AB | ADOPT 4 | AB | ADOPT 4 | 4.00 |
| P-04 Ingredient to one step | AB | AB | ADOPT 4 | AB | ADOPT 3 | 3.50 |
| P-05 Baking-mode pencil | AB | AB | ADOPT 4 | AB | ADOPT 4 | 4.00 |
| P-06 Enter never saves | ADOPT 5 | AB | AB | ADOPT 4 | ADOPT 4 | 4.33 |
| P-07 Type it all (R25) | ADOPT 3 | AB | AB | ADOPT 4 | AMEND 3 | 3.33 |
| P-08 Index | ADOPT 3 | ADOPT 3 | AB | ADOPT 5 | ADOPT 4 | 3.75 |
| P-09 Search "when" | AB | AB | AB | ADOPT 5 | ADOPT 5 | 5.00 |
| P-10 Plan bakes | ADOPT 3 | AB | AB | ADOPT 4 | ADOPT 4 | 3.67 |
| P-11 Save in place | AB | ADOPT 5 | AB | AB | ADOPT 4 | 4.50 |
| P-12 Times | AB | ADOPT 4 | ADOPT 3 | ADOPT 2 | ADOPT 4 | 3.25 |
| P-13 Account at 3rd bake (R26) | ADOPT 3 | ADOPT 3 | ADOPT 1 | ADOPT 2 | ADOPT 3 | 2.40 |
| P-14 Sign-up says what for | ADOPT 3 | ADOPT 5 | AB | ADOPT 3 | ADOPT 4 | 3.75 |
| P-15 Settings where they act | ADOPT 4 | ADOPT 3 | ADOPT 2 | ADOPT 4 | ADOPT 3 | 3.20 |
| P-16 Scaling | AB | ADOPT 4 | ADOPT 2 | AB | ADOPT 3 | 3.00 |
| P-17 Slips | ADOPT 4 | ADOPT 2 | ADOPT 3 | ADOPT 2 | ADOPT 3 | 2.80 |
| P-18 Bakes progress + Compare | AB | AB | ADOPT 4 | AB | ADOPT 4 | 4.00 |
| P-19 Recipe = baking mode (R21) | REJECT 2 | ADOPT 3 | REJECT 2 | AB | REJECT 2 | 2.25 |
| P-20 One search, Scraps | ADOPT 2 | AB | AB | ADOPT 4 | ADOPT 3 | 3.00 |

Verdicts that changed between rounds 1 and 2 each cite the revision that earned them (see `check-2/`): P-01 (Mid-Bake,
Keeper), P-06 (Keeper), P-07 (First-Timer, Librarian; Keeper REJECT → AMEND), P-08 (Keeper), P-13 (all five), P-15
(Librarian), P-18 (Mid-Bake), P-19 (Link Follower). No verdict changed without a revision behind it.

## Changelog (v2 → v3)

- **P-19 dropped.** The First-Timer, the Mid-Bake Baker and the Keeper rejected it in both rounds for the same reason:
  it replaces the separate one-step screen (K-2). The v2 amendment (one full ingredients card) didn't answer that.
  P-01 and P-05 already cover its findings (F-01, F-06). The Provocateur's within-rules alternative ("open baking mode
  at the step you tap") arrived after the last revision round, so it isn't in the plan; it is recorded in the report
  as an open idea.
- **Conditions stated, no change of substance:** P-01 (Keeper), P-02 (Keeper), P-05 (Keeper), P-07 (Keeper,
  Librarian), P-08 (Librarian), P-13 (Keeper). Each appears as a "Condition (round 2)" line.
- **Not taken in:** the Provocateur's "too timid" list for v2 (a bake as a record from the first tap, a title-only New,
  a "+ week" mark, deleting Settings, grams first, a timer-only strip, dropping prep/cook, a "Today" row). Each would
  change substance in the ratification round; they are recorded in the report as open ideas.

---

## D-1: The same book, a shorter path

The printed-cookbook look stays exactly as it is: paper, ink, one paprika, Fraunces / Source Serif 4 / Inter Tight,
flat, hairlines, pencil and butter in their single uses. Four destinations stay (Cookbook, Bakes, Shop, Discover):
bottom tabs on a phone, the slim top bar on a desktop. What changes is the route: every screen leads with what the
person came for. Rule breaks in this direction: P-07 (R25) and P-13 (R26), each labelled.

### P-01: The recipe opens on a bake card
- Addresses: F-01, F-02, F-20
- Change: on a phone (w375), on your own recipe, top to bottom:
  - a full-width photo band cropped to 2:1 (~188 px), plain, with its focal point kept;
  - the title, then one facts line (P-12) with the oven temperature when step 1 states one;
  - **Last time**, with its date and stars, as up to three labelled lines: *What I changed*, *What happened*, *Next
    time* (from the bake's `changes`, `notes` and `nextTime`). An empty line is left out, and a bake with only notes
    shows one line;
  - **Start cooking** (paprika) and **Log a bake** (outlined), equal in size, side by side;
  - the first ingredient lines.

  **Acceptance at 375×812:** Last time and both keys sit above the tab bar, and the first two ingredient lines do
  too when Last time runs to two lines or fewer. If the 2:1 band can't meet that, a 56 px thumbnail beside the title
  replaces it (the K-7 price, stated). The headnote moves under the ingredients, clamped to two lines.

  On a shared recipe the top is the same: band, title, facts, **Save to my cookbook**, then ingredients. Desktop
  (w1280) keeps two panes, and the Last time card leads the right pane above the method. In dark, the card sits on
  `--paper-raised` with a hairline.
- Why: on a phone nothing you need to cook is on the first screen, and "what did I change?" has no answer there.
- Condition (round 2): the 375×812 acceptance test runs in the build, not by eye; the band carries no overlay (Keeper).
- Cost: M
- Rules: WITHIN RULES
- Origin: X-1 (adapted), Keeper and Mid-Bake amendments
- Keep-list risk: K-7 (photo-led top), mitigated by the plain full-width band; the price is stated if the fallback is
  needed. K-1 and K-18 are strengthened.

### P-02: What you changed, in pencil, where it applies
- Addresses: F-02, F-04
- Change: in the log sheet, *What I changed* can be tied to a line: tap an ingredient or a step from the recipe
  (shown as chips) and write the change against it ("72%"). A change tied to a line prints as a pencil margin note
  beside that line on the recipe page: "Last time: 72%". A change not tied to a line prints on the Last time card
  (P-01). Nothing is guessed from free text. Bakes rows (Journal and By recipe) gain a third line, "Changed: cooler
  water · ★3 → ★4", where the stars compare with the bake before and the line is left out when nothing was written.
- Why: "what did I change?" gets answered where the baker is looking, and the history shows movement from one bake to
  the next.
- Condition (round 2): "Changed:" is absent when nothing was written; the star comparison prints only when both bakes have stars (Keeper).
- Cost: M
- Rules: WITHIN RULES
- Origin: X-2, adapted by the Provocateur's round-1 alternative; Keeper and Mid-Bake conditions
- Keep-list risk: K-3 (two-line note kept; the change is a third line). K-14 kept: nothing inferred.

### P-03: One way to finish a bake
- Addresses: F-03
- Change: the log sheet's header close becomes an × reading "Close"; it keeps a draft, so nothing typed is lost. The
  footer keeps the single "Log this bake". Fields run: stars, *What happened* (with Dictate), *What I changed* (with
  P-02's line chips), *Next time*, Photographs, When (pre-filled). A bake begun with Start cooking keeps its draft as
  you go. Across the app, every sheet that is a form closes with "Close"; "Done" stays only on sheets with nothing to
  save.
- Why: two finishes leave strangers and veterans unsure which one saves, and the writing sits under the photo box.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-3 (adapted); Keeper amendment
- Keep-list risk: K-6 kept; K-16's "Done" becomes a rule with one clear exception (forms).

### P-04: Each ingredient line belongs to one step
- Addresses: F-05
- Change: a step's "You need" shows only the ingredient lines assigned to it. Assignment comes from ingredient
  headings, then from the order the method first names a line (a line goes to the first step that names it and isn't
  offered again), and can be set in the editor ("goes in step __"). When two lines share a name and nothing tells them
  apart, "You need" lists the one the order gives and adds a small neutral line under the list: "Two lines are named
  sugar — check the list."
- Why: today the filling step tells you to add the crust's sugar too.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-10 (adapted); Mid-Bake and Keeper amendments
- Keep-list risk: K-2, none.

### P-05: Baking mode carries last time's pencil, and says where you are
- Addresses: F-06, F-02
- Change: at w375:
  - A step with a note from a past bake shows it small, in pencil, under the step text and never between the step and
    Next ("Last time: oven ran hot, 10 min less").
  - Step 1 also shows the last bake's *What I changed* beside the *Next time* it shows today.
  - A step that names an oven temperature or a timer shows that figure large ("160 °C", "50–60 min") under the step
    text. The figure comes from the step's own words, never invented.
  - The step count sits at the top in large ink type, "5 of 11".
  - "Plan this bake" counts the same 11 steps, because headings aren't steps.
  - In dark, the count, the inactive progress and the Note key's border reach 3:1 against the ground.
- Why: the empty middle is where last time's notes and the step's own numbers belong, and two step counts for one
  recipe erode trust.
- Condition (round 2): the oven/timer figure stays smaller than the step text, which remains the largest type (Keeper).
- Cost: S
- Rules: WITHIN RULES
- Origin: X-9 (adapted), the Provocateur's round-1 alternative; Keeper amendment
- Keep-list risk: K-2 kept: no new controls, and Next stays alone in the thumb zone.

### P-06: Enter never saves a recipe, and the form starts with the recipe
- Addresses: F-07, F-08
- Change: on the new-recipe form and the full editor:
  - Enter in an ingredient row adds the next row; Enter in a step adds the next step. Only Save / Create recipe saves.
  - The order is Title, Ingredients, Method, then a folded "More" row whose summary says what's inside ("1 photo ·
    won't publish · Dessert"), holding the headnote, photographs, details and notes.
  - The import panel folds into one line at the top, "Paste a link or text instead".
  - The ingredient area's first row reads "Paste a list here — it splits into rows".
  - On a phone the tab bar hides while editing and Save docks at the bottom. On a desktop Save stays in the header
    beside the live preview.
  - After Save, a toast offers Undo.
  - The empty cookbook keeps its three full routes (Write it / Paste a link or text / Photograph a page).
- Why: Enter saved a stranger's banana bread with one ingredient, and the form puts photos before ingredients.
- Cost: S
- Rules: WITHIN RULES
- Origin: session; Keeper and Librarian amendments
- Keep-list risk: K-20 kept (preview, Save in the header, per-photo state shown in the summary). K-9 kept.

### P-07: "Type it all": an optional writing mode
- Addresses: F-07, F-08
- Change: the editor gains an optional mode, "Type it all", beside the rows; the rows stay the default for a blank
  recipe. In this mode the recipe is one page of lines. A chip at each line's start shows how it was read (amount ·
  unit · ingredient, or "step 3", or a heading for a line beginning "—"), and a tap on the chip corrects it. "Check"
  flips the page to the rows view and back: one model, two views. Enter makes a new line only. Save writes only the
  lines you changed, and Undo follows. "Edit here" on the recipe page opens this mode. The desktop preview and the
  per-photo publish state stay.
- Why: two editors with two ingredient models; typing a recipe should be just typing, with a safe way to check what
  the app understood.
- Condition (round 2): rows stay the default for a blank recipe and for "Write it"; "Edit here" opens this mode only if it never retags a line the baker didn't touch; it ships after P-06, which fixes F-07 and F-08 without it; "Check" is one tap from the editor header (Keeper, Librarian).
- Cost: L
- Rules: RULE-BREAK: R25 — a parsed, tagged text page is close to the removed markdown editor. It buys one ingredient
  model shared by "Edit here" and the full editor, and a list you can type as fast as you think.
- Origin: X-4, amended by the First-Timer, the Librarian, the Keeper's conditions and the Provocateur's "Check" key
- Keep-list risk: K-20 kept; K-14 kept (each tag is shown and correctable before Save).

### P-08: The cookbook is an index on a phone
- Addresses: F-09, F-19
- Change: at w375, top to bottom:
  - the "Pick up where you left off" card stays a card, with the ribbon, a small photo, stars, the bake count and a
    two-line last note. It leads straight to Start cooking. (Origin: D-2's "Now", by the Keeper's and Mid-Bake's
    amendments.)
  - "Recently baked" becomes one horizontal strip of five small tiles under that card.
  - Then the index: 10–12 rows a screen. Each row has a 40 px thumbnail or the initial plate, the title on up to two
    lines, the chapter, and the bake count as a number with the last stars ("★4 · 5 bakes") when there are bakes.
  - Search is pinned at the top, with the active sort and chapter shown beside it.
  - Contents becomes a jump control holding every chapter with its count and dot leaders, plus an A–Z rail on the
    right edge.
  - Grid stays available. Sort, chapter and view are remembered across visits.
  - A cookbook of one to five recipes shows only the recipes, under the empty-state routes when it's new: no
    chapters, sort, filter or view switch.
- Why: the first phone screen shows no recipe, and the grid fits four of 203.
- Condition (round 2): at 375×812 the pinned search, the ribbon card and the "Recently baked" strip leave at least 3 index rows above the tab bar (Librarian).
- Cost: M
- Rules: WITHIN RULES
- Origin: X-5 (adapted); Keeper, Librarian and Mid-Bake amendments; D-2 (Now), D-3 (counts on rows)
- Keep-list risk: K-5 kept as a card; K-13's counts and dot leaders kept in the jump control; K-12 pinned.

### P-09: Search understands when
- Addresses: F-10
- Change:
  - The cookbook search recognises month names ("Aug") and season words ("summer"). It turns them into a date chip
    that shows the months it used ("Jun–Aug 2026") and can be edited.
  - The rest of the words still search titles, ingredients and notes.
  - Each result says why it matched: "2 bakes in Aug", "in a bake note", "in the title". (Origin: D-3's Ask, by the
    Librarian's and Keeper's amendments; it quotes, it doesn't compose.)
  - Results can be grouped by the month a recipe was last baked.
  - "Recently baked" gets an "All bakes by month" row.
- Why: "that rye loaf from the summer" finds nothing today.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-6 (adapted); Librarian and Keeper amendments; D-3
- Keep-list risk: K-12, strengthened.

### P-10: Plan several bakes at once, and see what the cupboard covers
- Addresses: F-11
- Change:
  - "Add from a recipe" lets you tick several recipes before closing ("Add 3 recipes"). The cookbook index gets a
    select mode with the same action.
  - The Shop header shows the count: "17 to buy · 3 in the cupboard".
  - Lines the cupboard covers stay visible, struck through in sage, under "You have these".
  - Odd lines are mended: "4 apples", "butter, for greasing".
  - The cupboard gets a search once it holds 20 items, and the scan icon gets a label.
  - An empty Shop says "Nothing to buy" once.
- Why: planning three bakes is three trips, and the cupboard's help is invisible.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-7 (adapted); Librarian amendment
- Keep-list risk: K-15, strengthened.

### P-11: Saving a shared recipe stays on the page and says so; the page has a way on
- Addresses: F-12, F-14, F-01 (shared)
- Change:
  - "Save to my cookbook" no longer navigates. The button becomes "Saved · in Dessert", a toast says "Saved to your
    cookbook" with Undo, and an "Open my copy" button appears.
  - The shared page ends with "More from @proof" (up to 6 tiles) and "More desserts on Discover".
  - For someone who arrived by a link, the back button reads "Proof" and goes to Discover. It reads "Discover" only
    when they came from Discover.
- Why: a stranger who just said yes sees no sign it worked, and the page leads nowhere.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-12 (adapted)
- Keep-list risk: K-10 kept.

### P-12: Times say when it will be ready
- Addresses: F-13, F-21
- Change:
  - The facts line prints only what the recipe states: prep and cook when they're real (placeholder timings stay
    unprinted), and any wait the method names, as a wait: "Prep 20 min · Oven 1 h 15 · Chill overnight". A wait is
    never folded into a total.
  - Tiles and profile cards print "Ready next day" in place of "1 h 35" when the method's wait runs overnight.
  - "Plan this bake" draws a step with no stated time as an outline marked "?" rather than "15 min · assumed".
  - When unsure, it prints nothing.
- Why: an overnight cheesecake claims 1 h 35.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-11 (adapted); Keeper condition, Provocateur's alternative
- Keep-list risk: K-14, strengthened.

### P-13: The account is offered once there's something to protect
- Addresses: F-15
- Change:
  - Sign in stays in the avatar menu, with a quiet row, "Keep your cookbook on all your devices".
  - After the third logged bake, a quiet row appears at the top of Bakes. It is never in the log flow and never under
    the log toast. It reads: "3 bakes, on this phone only. Keep a copy?" Tapping it opens a one-field sheet (email,
    then a link).
  - The row shows once and can be dismissed for good.
  - The handle is asked at first publish. Publishing while signed out opens the same sheet.
  - The landing line "No account. It stays on your phone." stays.
- Why: four fields for something nobody has been told the use of; the offer should come when there's something to
  keep.
- Condition (round 2): the row is one line, dismissible with one tap, and sits directly under the Bakes header line so it never pushes the first journal row below the fold at 375×812 (Keeper).
- Cost: M
- Rules: RULE-BREAK: R26 — a persuasive moment inside the app, not only on the landing page. It buys an offer that
  arrives when the baker has something to lose.
- Origin: X-13, amended by all five reviewers
- Keep-list risk: K-17 kept: the row says where the bakes live now.

### P-14: Sign-up says what it's for, and asks for two things
- Addresses: F-15
- Change:
  - The sign-in and sign-up sheets open with two short lines: "Publish recipes at proof…/@you" and "Keep your
    cookbook on all your devices (Pro). It stays on this one either way."
  - Sign-up asks for email and password only. The handle and display name are asked at first publish.
  - For a signed-out baker, the publish sheet shows a small preview of the public page (title, photo, "by you") above
    "Create an account".
  - For signed-in bakers, "My published recipes" moves into Discover, as "Yours".
- Why: the sheets say what an account isn't needed for, not what it gives.
- Cost: S
- Rules: WITHIN RULES
- Origin: session (the within-rules part of X-13); trimmed for R24
- Keep-list risk: K-16, K-17 kept.

### P-15: Settings live where they act, and units exist
- Addresses: F-17
- Change:
  - The Settings page opens with "Your cookbook": storage, "Last exported: never", Export, Import, and the "kept when
    space runs low" answer in plain words with its fix.
  - The avatar sheet keeps a visible "Settings" row and adds "Back up your cookbook".
  - Units (cups ↔ grams) become a toggle on the recipe's servings stepper, and the choice is remembered.
  - Handwritten notes moves into the log sheet's •••.
  - Haptics, spoken timers, wave to advance and voice move into baking mode's ••• menu, after "Finish and log".
  - The page keeps theme and account.
- Why: backup sits mid-page behind seven switches, and there's no units setting.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-14 (adapted); Librarian, First-Timer, Keeper and Mid-Bake amendments
- Keep-list risk: K-2 kept (toggles only in the ••• menu); K-17 strengthened.

### P-16: Scaling prints what you can measure
- Addresses: F-16
- Change:
  - Scaled amounts snap to kitchen measures: "1.08 cup" → "1 cup + 1 tbsp", "2.17 tbsp" → "2 tbsp + ½ tsp", "7.58
    tbsp" → "½ cup".
  - Grams print alongside, rounded to 5 g.
  - The stepper offers "Scale to what I have": pick an ingredient and give the amount.
- Why: no one can measure 1.08 cups.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-16 (adapted)
- Keep-list risk: K-18 kept.

### P-17: The small slips
- Addresses: F-18
- Change:
  - "Search 1 recipe…": the plural agrees with the count.
  - The 404's "Back to the cookbook" becomes an outlined button.
  - Leaving baking mode reads "Pause, come back later" / "End without logging" / "Keep baking".
  - The floating "Baking …" pill becomes a docked strip above the tab bar: "Baking: The BEST Cheesecake · step 5 ·
    Resume". It never shows inside baking mode or on the recipe being baked, where Start cooking reads "Resume step
    5" instead, and it never pushes P-01's keys below the fold.
- Why: small things that each cost a stranger a moment.
- Cost: S
- Rules: WITHIN RULES
- Origin: session; Keeper and Mid-Bake amendments
- Keep-list risk: K-14 kept.

### P-18: Bakes show progress honestly, and any two bakes compare
- Addresses: F-04
- Change:
  - By recipe numbers every bake, photo or not, and each bake gets a "changed" line (P-02).
  - The trend line is drawn only when ratings differ. Otherwise the row says "★3 every time".
  - The header names which best it means: "best-rated recipe: Braised stuffed cabbage". The stamp says "Your best",
    with its stars.
  - Compare opens from any recipe's row or from a bake. A picker shows each bake by its number, and you choose any
    two. On a desktop they sit as two columns: stars, what changed, notes, photos, step notes. On a phone they're one
    card that flips between the two. Differences are underlined in pencil.
- Why: the history can't show whether attempt five beat attempt two, and two "best"s disagree on one screen.
- Cost: M
- Rules: WITHIN RULES
- Origin: session (MB-11–13); P-23 (Origin: D-2), Mid-Bake and Keeper amendments
- Keep-list risk: K-3 and K-4 kept: rows and note cards are unchanged, with numbering added.

### P-20: One search per width, notes as a chapter
- Addresses: F-17
- Change:
  - Desktop: the top bar's "Search or jump to…" is the only search. On the Cookbook it filters the book in place, and
    the page-level field goes.
  - Phone: the cookbook's pinned search (P-08) is the only one.
  - Loose notes become the chapter "Scraps" at the end of Contents, each note named by its first line.
- Why: two stacked search fields with no stated difference, and notes with no place in the shell.
- Cost: S
- Rules: WITHIN RULES
- Origin: session (LB-11, LB-14)
- Keep-list risk: K-12, K-11 kept.
