# Proposals v1, run 2026-11-30 (--extreme)

*Checking round 1 of 3. This round you judge every proposal **and** rank the three directions. After this round the
session picks one direction by Borda count over your rankings; rounds 2 and 3 then work on that direction only.*

How to read this file:
- **Directions D-1…D-3** are whole interfaces, adapted from the Provocateur's D-X1…D-X3. Each says which proposals make
  it real.
- **Shared proposals (P-01…P-19)** fit any direction. A direction may restyle them, but the change they make is the same.
- **Direction proposals (P-20…)** exist only in their direction.
- Rule breaks are labelled `RULE-BREAK: R<n>`. In this run a break doesn't keep a proposal out of the plan, but it is
  shown to the owner. Judge each on its merits.
- Ledger: [ledger.md](ledger.md). Keep list: at the end of the ledger. Rules: [RULES.md](RULES.md).

Minor findings: F-06, F-16, F-18, F-19, F-20 and F-21 are folded into proposals (P-05, P-16, P-17, P-08, P-01, P-12).
None is left out.

---

## The three directions

### D-1: The same book, a shorter path
- **What it is:** the printed-cookbook look stays exactly as it is (paper, ink, one paprika, Fraunces / Source Serif /
  Inter Tight, flat, hairlines). What changes is the route: every screen leads with what the person came for.
- **Navigation:** four destinations kept (Cookbook, Bakes, Shop, Discover): bottom tabs on a phone, slim top bar on a
  desktop. One search per width (the desktop's second, page-level search goes). Settings move to where they act
  (P-15). Loose notes become a chapter, "Scraps".
- **Made real by:** all shared proposals, plus P-20.
- **Breaks:** only what its shared proposals break (P-07 R25, P-13 R26), and only if those are adopted.
- **Gives up:** the photo-led recipe top on a phone (K-7: the photo moves below the bake card); the phone grid (K-13
  keeps Contents, not the grid).

### D-2: The lab notebook
- **What it is:** the baker's own log is the home screen; the cookbook is a shelf behind it. The product's point (get
  better each bake) is the first thing seen.
- **Navigation:** phone: no tab bar; three pages in a swipe row, **Shelf ← Now → Plan**, with Shelf and Plan as
  labelled keys at the bottom corners and the primary action between them. Now = the active bake, or "Next bake"
  with the last bake's diff. Shelf = the recipe index, with Discover inside it as "Other shelves". Plan = Shop and
  the cupboard on one board. Desktop: three columns, Shelf | Recipe | Notebook margin.
- **Look:** cooler paper `#F4F2EC` with an 8 px dot grid in the hairline colour; graphite ink; **one highlighter amber
  `#E6B93A` meaning "changed since the last bake"**; sage for have-it/done; paprika kept for the one primary action
  and stars. Numbers (hydration, temperature, stars, bake number) set large in Inter Tight tabular. Fraunces for
  recipe titles only. Photos as 1:1 thumbnails. Dark: charcoal with a chalk dot grid.
- **Made real by:** all shared proposals (restyled), plus P-21…P-24.
- **Breaks:** R21 (no tab bar, three places), R14 (amber added), R16 (dot-grid texture), R17 (numerals as display
  type), plus P-07 R25 and P-13 R26 if adopted.
- **Gives up:** K-5 and K-8 change (the cookbook isn't home; paper gets cooler), K-11 (four labelled destinations), K-7
  (photo-led recipe), K-13 (Contents becomes the index).

### D-3: The card box
- **What it is:** a tin recipe box on a counter. Each recipe is a 4×6 card; its back is its bake log. You can ask the
  box a question.
- **Navigation:** phone: no tab bar or top bar. Dividers across the top (Cookbook, Bakes, Shop, Discover); a pinned
  **Ask** bar at the bottom beside the primary action, answering plain questions ("what did I change last time on the
  cheesecake", "rye in summer") from the device's own data only. Flip a card (corner tap) for its back. The index
  (one line per recipe) is the default view for a cookbook over 20 recipes. Desktop: the card large in the middle,
  its back as a second card to the right, dividers along the top.
- **Look:** a warm grey counter `#D9D3C7`; cream card stock `#FFFBEF` ruled every 24 px with a printed red top rule;
  blue-black ink `#1F2A44`; stamp red `#B5391F` for the primary action, stars and a flat "Best" stamp; faded pencil
  blue for margin notes; sage for have-it. A typewriter slab (Courier Prime) for card headings and bake numbers;
  Source Serif 4 for the method; Inter Tight for controls; Caveat as the default hand on card backs. Corner wear marks
  count bakes (P-28). Dark: a slate counter with dimmed cream cards.
- **Made real by:** all shared proposals (restyled), plus P-25…P-28.
- **Breaks:** R21 (no tab bar or top bar), R19 (Ask is free text, not a button or tab), R14 (stamp red as a motif),
  R16 (ruled lines and wear marks), R17 (a typewriter face; Caveat by default), R8 (dark is light cards on a dark
  counter, not the same book at night), plus P-07 R25 and P-13 R26 if adopted.
- **Gives up:** K-8 (the same book at night), K-11, K-13's Contents, K-7, K-3's journal rows (they move to card backs).

### Which proposals answer which cluster, per direction

| Cluster | D-1 | D-2 | D-3 |
|---|---|---|---|
| F-01 phone recipe hides the start · F-20 | P-01 | P-01 as the Now page (P-21) | P-01 as the card front (P-27) |
| F-02 "what I changed" never shown | P-01, P-02 | P-02 with amber (P-22) | P-27 card back |
| F-03 two finishes in the log | P-03 | P-03 | P-03 (writing on the card back) |
| F-04 bakes don't show progress | P-02, P-18 | P-02, P-18, P-23 | P-27 |
| F-05 "You need" misleads | P-04 | P-04 | P-04 |
| F-06 baking mode's empty paper | P-05 | P-05 | P-05 |
| F-07 Enter submits · F-08 form front-loads | P-06 (+ P-07) | P-06 (+ P-07) | P-06 (+ P-07) |
| F-09 cookbook hides the library · F-19 | P-08 | P-08 as the Shelf | P-08 as the index divider |
| F-10 search can't ask "when" | P-09 | P-09 | P-09, P-26 Ask |
| F-11 planning is one recipe per trip | P-10 | P-10 as Plan (P-21) | P-10 as "This weekend" card |
| F-12 save gives no sign · F-14 dead end | P-11 | P-11 | P-11 |
| F-13 times omit the chill · F-21 | P-12 | P-12 | P-12 |
| F-15 account says nothing | P-14 (+ P-13) | P-14 (+ P-13) | P-14 (+ P-13) |
| F-16 scaling decimals | P-16 | P-16 | P-16 |
| F-17 where things live | P-15, P-20 | P-15, P-21 | P-15, P-25 |
| F-18 slips | P-17 | P-17 | P-17 |

---

## Shared proposals

### P-01: The recipe opens on a bake card
- Addresses: F-01, F-02, F-20
- Change: on a phone (w375), on your own recipe: a 56 px square thumbnail sits beside the title; under the title, one
  facts line (P-12's wording) with the oven temperature when step 1 states one ("160 °C"). Then **Last time** as
  three labelled lines, *What I changed* / *What happened* / *Next time* (from the bake's `changes`, `notes`,
  `nextTime`; a line with nothing in it is left out, and a bake with nothing but notes shows one line), its date and
  stars. Then **Start cooking** (paprika) and **Log a bake** (outlined) side by side. All of this sits above the tab
  bar at 375×812. The full-width photo follows as the first plate, then ingredients and method. The headnote clamps
  to two lines under the photo. On a shared recipe the same top holds: thumbnail, title, facts, **Save to my
  cookbook**, then ingredients. Desktop (w1280) keeps two panes; the Last time card moves to the top of the right
  pane, above the method. Dark: the card gets a hairline border on `--paper-raised` so it separates from the page.
- Why: on a phone nothing you need to cook is on the first screen, and "what did I change?" has no answer there.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-1 (adapted)
- Keep-list risk: K-7 (photo-led top), mitigated: the photo stays full-width and plain, one screen down, and leads on
  desktop and on Discover. K-1 is strengthened.

### P-02: What you changed, in pencil, where it applies
- Addresses: F-02, F-04
- Change: when the last bake's *What I changed* names an ingredient or a step ("cooler water", "72% hydration"), it
  prints as a pencil margin note beside that ingredient line or step on the recipe page, "Last time: 72%". Bakes
  rows (Journal and By recipe) show the same as a one-line change under the note: "Changed: cooler water · ★3 → ★4",
  where the stars compare with the bake before. Nothing prints when nothing was written.
- Why: "what did I change?" gets answered where the baker is looking, and the history shows movement from one bake to
  the next.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-2 (adapted)
- Keep-list risk: K-3 (two-line note excerpt), mitigated: the change line is a third line, the note stays.

### P-03: One way to finish a bake
- Addresses: F-03
- Change: the log sheet's header close becomes an × labelled "Close" (it keeps a draft, so nothing typed is lost). The
  footer keeps the single "Log this bake". Fields reorder: stars, *What happened* (with Dictate), *What I changed*,
  *Next time*, then Photographs, then When (pre-filled). A bake started with Start cooking keeps its draft as you go,
  so leaving baking mode never loses notes.
- Why: two finishes leave both strangers and veterans unsure which one saves, and the writing sits under the photo
  box.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-3 (adapted: keeps the sheet, removes the second finish)
- Keep-list risk: K-6 (the sheet over the recipe, one pinned action), kept. K-16 (every sheet's close says "Done"):
  this sheet becomes the one exception, because it is a form.

### P-04: Each ingredient line belongs to one step
- Addresses: F-05
- Change: a step's "You need" shows only the ingredient lines assigned to it. Assignment comes from ingredient headings
  (a "Crust" line belongs to the crust's steps) and, failing that, from the order the method first names them: a
  line goes to the first step that names it and isn't offered again. When two lines share a name and nothing tells
  them apart, the step says so: "Sugar: 1 cup (or 2 tbsp — two lines are named sugar)". The editor can set "goes in
  step __" on a line.
- Why: today the filling step tells you to add the crust's sugar too.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-10 (adapted)
- Keep-list risk: K-2, none (the step screen gains accuracy, not controls).

### P-05: Baking mode carries last time's pencil, and says where you are
- Addresses: F-06, F-02
- Change: in baking mode at w375: a step with a step note from a past bake shows it in pencil under the step ("Last
  time: oven ran hot, 10 min less"). Step 1 shows the last bake's *Next time* (already built) and *What I changed*.
  The step count is set large at the top, "5 of 11", in ink, not grey. "Plan this bake" counts the same 11 steps
  (headings aren't steps). In dark, the count, the inactive progress and the Note key's border meet 3:1 against the
  ground.
- Why: the empty middle is where last time's notes belong, and two step counts for one recipe erode trust.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-9 (adapted)
- Keep-list risk: K-2, mitigated: no new controls; one large Next stays alone in the thumb zone.

### P-06: Enter never saves a recipe, and the form starts with the recipe
- Addresses: F-07, F-08
- Change: on the new-recipe form and full editor: Enter in an ingredient row adds the next row and moves the cursor
  there; Enter in a step adds the next step. Only the Save / Create recipe button saves. The form order becomes
  Title, Ingredients, Method, then a folded "More" (headnote, photographs, details, notes); the import panel folds
  into one line at the top ("Paste a link or text instead"). On a phone the tab bar hides while editing and Save
  docks at the bottom. The ingredient area's hint becomes a visible first row: "Paste a list here — it splits into
  rows".
- Why: Enter saved a stranger's banana bread with one ingredient; the form puts photos before ingredients.
- Cost: S
- Rules: WITHIN RULES
- Origin: session (the within-rules part of X-4)
- Keep-list risk: K-20 (desktop editor with live preview, Save in the header), kept on desktop; only the phone docks
  Save.

### P-07: One writing surface for every recipe
- Addresses: F-07, F-08
- Change: the full editor and "Edit here" become one writing page: a title line, then lines. A gutter tags each line
  live as ingredient (amount · unit · name) or step ("3"); a line beginning "—" is a heading. Enter only makes a new
  line. Photos, headnote, details and import fold below. On a phone it fills the screen like baking mode; on a
  desktop the live "As it will read" preview stays beside it.
- Why: two editors with two ingredient models (rows and a textarea); a single surface where typing a recipe is just
  typing.
- Cost: L
- Rules: RULE-BREAK: R25 — a parsed, gutter-tagged textarea is close to the removed markdown editor. It buys one
  ingredient model and an Enter key that cannot submit.
- Origin: X-4 (as written)
- Keep-list risk: K-20 (preview kept), K-9 (empty cookbook's "Write it" now opens this page).

### P-08: The cookbook is an index on a phone
- Addresses: F-09, F-19
- Change: at w375 the cookbook is a list, 10–12 rows a screen: a 40 px thumbnail (or the initial plate), the title on
  up to two lines, the chapter, and the last thing you wrote about it in pencil if there is one. Search is pinned at
  the top with the active sort and chapter beside it. "Pick up where you left off" becomes one ribbon row above the
  list. Contents becomes a jump control (chapters with counts, all of them, and an A–Z rail on the right edge).
  Grid stays available, and the choice is remembered. A cookbook of one to five recipes shows only the recipes: no
  chapters, sort, filter or view switch.
- Why: the first phone screen shows no recipe, and the grid fits four of 203.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-5 (adapted)
- Keep-list risk: K-5 (shrinks to a ribbon row; still first), K-13 (Contents becomes the jump control, counts and
  dot leaders kept), K-12 (search stays, pinned).

### P-09: Search understands when
- Addresses: F-10
- Change: the cookbook search recognises months and seasons ("Aug", "summer", "last spring") and turns them into a
  date chip that filters by when a recipe was baked; the rest of the words still search titles, ingredients and
  notes. Results can be grouped by month of last bake. "Recently baked" gets an "All bakes by month" row.
- Why: "that rye loaf from the summer" finds nothing today.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-6 (adapted)
- Keep-list risk: K-12, strengthened.

### P-10: Plan several bakes at once, and see what the cupboard covers
- Addresses: F-11
- Change: "Add from a recipe" lets you tick several recipes before closing ("Add 3 recipes"). The cookbook list gets
  a select mode with the same action. The merged list opens with a count, "17 to buy · 3 in the cupboard", and lines
  the cupboard covers stay visible, struck through, in sage, under "You have these". Odd lines are mended ("4
  apples", "butter, for greasing"). The cupboard gets search once it holds 20 items, and the scan icon a label. One
  "Nothing to buy" in an empty Shop.
- Why: planning three bakes is three trips, and the cupboard's help is invisible.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-7 (adapted)
- Keep-list risk: K-15, strengthened.

### P-11: Saving a shared recipe stays on the page and says so; the page has a way on
- Addresses: F-12, F-14, F-01 (shared)
- Change: "Save to my cookbook" no longer navigates. The button becomes "Saved · in Dessert", a toast says "Saved to
  your cookbook" with Undo, and an "Open my copy" button appears. The shared page ends with "More from @proof" (up to
  6 tiles) and "More desserts on Discover". For someone who arrived by a link, the back button reads "Proof" and goes
  to Discover; it reads "Discover" only when they came from Discover.
- Why: a stranger who just said yes sees no sign it worked, and the page leads nowhere.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-12 (adapted)
- Keep-list risk: K-10, kept (no sign-up, one primary action).

### P-12: Times say when it will be ready
- Addresses: F-13, F-21
- Change: the facts line is derived from the method as well as prep/cook: "Hands-on 20 min · Oven 1 h 15 · Chill
  overnight". A wait the method names ("at least 6 hours", "overnight") prints as a wait, never folded into a total.
  Tiles and profile cards print "Ready next day" in place of "1 h 35" when a wait runs overnight. Placeholder timings
  stay unprinted. "Plan this bake" draws a step with no stated time as an outline marked "?" rather than "15 min ·
  assumed".
- Why: an overnight cheesecake claims 1 h 35.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-11 (adapted)
- Keep-list risk: K-14, strengthened.

### P-13: The account is offered when there's something to protect
- Addresses: F-15
- Change: no sign-up in the avatar menu for a baker with nothing to protect. After the third logged bake, one line
  under the toast: "3 bakes on this phone only. Keep a copy?" → a one-field sheet (email, then a link). The handle is
  asked at first publish. Publishing while signed out opens the same sheet.
- Why: four fields for something nobody has been told the use of.
- Cost: M
- Rules: RULE-BREAK: R26 — a persuasive moment moves into the app from the landing page. It buys a pitch that arrives
  when the baker has something to lose.
- Origin: X-13 (as written)
- Keep-list risk: K-17 (local-first, stated) kept; the prompt says where the bakes live now.

### P-14: Sign-up says what it's for, and asks for two things
- Addresses: F-15
- Change: the sign-in and sign-up sheets open with three plain lines: "Keep your cookbook on all your devices (Pro)",
  "Publish recipes and get a page at proof…/@you", "Your cookbook stays on this device either way." Sign-up asks for
  email and password only; the handle and display name are asked at first publish. The publish sheet for a
  signed-out baker shows a preview of the public page (title, photo, "by you") above "Create an account". "My
  published recipes" moves into Discover, as "Yours", for signed-in bakers.
- Why: the sheets say what an account isn't needed for, not what it gives.
- Cost: S
- Rules: WITHIN RULES
- Origin: session (the within-rules part of X-13)
- Keep-list risk: K-16, K-17, kept.

### P-15: Settings live where they act, and units exist
- Addresses: F-17
- Change: units (cups ↔ grams) become a toggle on the recipe's servings stepper, remembered. Handwritten notes moves
  into the log sheet's ••• . Haptics, spoken timers, wave to advance and voice move into baking mode's ••• menu.
  Storage, Export and Import move to a "Stored on this device" row at the top of the cookbook's Contents, with "Last
  exported: never" and the "Kept when space runs low" answer in plain words plus its fix. Settings remains as one
  page for theme and account, reached from the avatar.
- Why: backup sits mid-page behind seven switches, and there's no units setting.
- Cost: M
- Rules: WITHIN RULES
- Origin: X-14 (adapted: Settings page kept for theme and account)
- Keep-list risk: none.

### P-16: Scaling prints what you can measure
- Addresses: F-16
- Change: scaled amounts snap to kitchen measures: "1.08 cup" → "1 cup + 1 tbsp", "2.17 tbsp" → "2 tbsp + ½ tsp",
  "7.58 tbsp" → "½ cup". Grams print alongside, rounded to 5 g. The stepper also offers "Scale to what I have": pick
  an ingredient, give the amount.
- Why: no one can measure 1.08 cups.
- Cost: S
- Rules: WITHIN RULES
- Origin: X-16 (adapted)
- Keep-list risk: none.

### P-17: The small slips
- Addresses: F-18
- Change: "Search 1 recipe…" (plural agreement). The 404's "Back to the cookbook" becomes an outlined button. Leaving
  baking mode reads "Pause, come back later" / "End without logging" / "Keep baking". The floating "Baking …" pill
  becomes a docked strip above the tab bar, "Baking: The BEST Cheesecake · step 5 · Resume", that doesn't cover
  content.
- Why: small things that each cost a stranger a moment.
- Cost: S
- Rules: WITHIN RULES
- Origin: session
- Keep-list risk: K-14 (the in-voice 404), kept.

### P-18: Bakes show progress honestly
- Addresses: F-04
- Change: By recipe numbers every bake, photo or not. The trend line is drawn only when ratings differ; otherwise the
  row says "★3 every time". The header line says what kind of best: "best-rated recipe: Braised stuffed cabbage", and
  the stamp says "Your best" with its star count. Compare becomes a header button that opens on the current
  recipe's last two bakes side by side, with *What I changed* on each.
- Why: the history can't show whether attempt five beat attempt two, and two "best"s disagree on one screen.
- Cost: S
- Rules: WITHIN RULES
- Origin: session (MB-11, MB-12, MB-13)
- Keep-list risk: K-3, K-4, kept (rows and note cards unchanged; numbering added).

### P-19: The recipe page and baking mode are one scroll
- Addresses: F-01, F-06, F-03
- Change: the recipe page is baking mode at reading size. Last time is the first card, ingredients the second, then
  one card per step in large type. "Start cooking" docks a Next key at the bottom and hides the chrome; the final
  card is the log. There is one step count, because there is one list of steps.
- Why: the page's job is to cook; two screens with two step counts become one.
- Cost: L
- Rules: RULE-BREAK: R21 — recipe pages take baking mode's chromeless layout. It buys one place to be and one step
  count.
- Origin: X-18 (as written)
- Keep-list risk: K-2 (a dedicated chromeless step screen) and K-7 (the printed recipe page): both change. The
  reading position must still print and read as a recipe page.

---

## D-1 proposals

### P-20: One search per width, notes as a chapter
- Addresses: F-17
- Change: desktop: the top bar's "Search or jump to…" is the only search; on the Cookbook it filters the book in place
  (the page-level field goes). Phone: the cookbook's pinned search (P-08) is the only one. Loose notes become the
  chapter "Scraps" at the end of Contents, each note named by its first line.
- Why: two stacked search fields with no stated difference; notes with no place in the shell.
- Cost: S
- Rules: WITHIN RULES
- Origin: session (LB-11, LB-14)
- Keep-list risk: K-12 (search over notes), kept. K-11 (desktop search in the top bar), kept.
- Direction: D-1

---

## D-2 proposals

### P-21: Shelf ← Now → Plan
- Addresses: F-01, F-09, F-11, F-17
- Change: on a phone, three pages in a swipe row replace the four tabs. **Now** (home): the active bake with Resume, or
  "Next bake" (the recipe you last baked, with last time's three lines and Start). **Shelf**: the recipe index (P-08)
  with "Other shelves" (Discover) as its last section. **Plan**: the shopping list and cupboard as one board (P-10).
  Labelled keys at the bottom corners ("Shelf", "Plan") and the page's one primary action between them. Desktop:
  three columns, Shelf | Recipe | Notebook margin.
- Why: the log is the point; the home screen should be the next bake.
- Cost: L
- Rules: RULE-BREAK: R21 — three places replace four destinations and the bottom tab bar goes. It buys a home screen
  that is the bake log.
- Origin: X-15, X-17 (adapted)
- Keep-list risk: K-11 lost; K-5 becomes the whole home screen.
- Direction: D-2

### P-22: The notebook look: dot grid, numbers as heroes, amber for "changed"
- Addresses: F-02, F-04
- Change: paper `#F4F2EC` with an 8 px dot grid in the hairline colour; graphite ink; highlighter amber `#E6B93A`
  marks anything that differs from the last bake (a changed amount, a changed oven time, a new step note); numbers set
  large in Inter Tight tabular; Fraunces only for recipe titles; photos as 1:1 thumbnails. Dark: charcoal with a chalk
  dot grid.
- Why: the change is the information, and the numbers are what a baker adjusts.
- Cost: L
- Rules: RULE-BREAK: R14, R16, R17 — a new colour with a new meaning, a textured ground, numerals as display type. It
  buys a look that is about change.
- Origin: D-X2
- Keep-list risk: K-8 (the cookbook voice) changes; K-7 (photo-led) lost.
- Direction: D-2

### P-23: Compare is two columns, not a mode
- Addresses: F-04
- Change: any bake opens beside the one before it, two columns, with differences in amber: stars, what changed, notes,
  photos, step notes.
- Why: comparing is the question a veteran asks most.
- Cost: M
- Rules: WITHIN RULES (its amber depends on P-22)
- Origin: D-X2
- Keep-list risk: none.
- Direction: D-2

### P-24: Discover lives in the Shelf
- Addresses: F-14, F-17
- Change: Discover is "Other shelves" at the foot of the Shelf, and a shared recipe's "More from @proof" leads there.
- Why: fewer places; strangers' recipes sit beside your own.
- Cost: S
- Rules: RULE-BREAK: R21 (part of P-21)
- Origin: D-X2
- Keep-list risk: K-11.
- Direction: D-2

---

## D-3 proposals

### P-25: The card box shell, with Ask
- Addresses: F-09, F-10, F-17
- Change: no tab bar or top bar. Dividers across the top: Cookbook, Bakes, Shop, Discover. A pinned Ask bar at the
  bottom: free text, answered from the device only (titles, ingredients, notes, bake dates and changes), with plain
  search as its fallback. Settings are the last card in the box. The index is the default view over 20 recipes.
- Why: the box is one object you reach into, and Ask answers the questions search can't.
- Cost: L
- Rules: RULE-BREAK: R21, R19 — no tab bar; a free-text control as navigation. It buys one surface and a way to ask.
- Origin: D-X3
- Keep-list risk: K-11 lost; K-12 extended.
- Direction: D-3

### P-26: Card-stock look
- Addresses: F-01 (arm's-length reading)
- Change: cream card stock on a warm grey counter, ruled every 24 px, a printed red top rule, a punched corner;
  blue-black ink; a typewriter slab for headings and bake numbers; Caveat by default on card backs; a flat "Best"
  stamp. Dark: dimmed cards on a slate counter.
- Why: a card propped against the flour tin is read at arm's length, one thing at a time.
- Cost: L
- Rules: RULE-BREAK: R14, R16, R17, R8 — a stamp motif, ruled texture, a new face, and a dark theme that isn't "the
  same book at night".
- Origin: D-X3
- Keep-list risk: K-8 lost.
- Direction: D-3

### P-27: The back of the card is its bake log
- Addresses: F-01, F-02, F-04
- Change: the card front is the bake card (P-01). Tap the corner to flip: the back lists each bake in order, newest
  first, each with stars, what changed and the note, handwritten. Desktop shows front and back side by side.
- Why: the history travels with the recipe as a physical fact.
- Cost: M
- Rules: WITHIN RULES (its look depends on P-26)
- Origin: D-X3
- Keep-list risk: K-3 (journal rows) move to card backs; the Bakes divider keeps a dated list.
- Direction: D-3

### P-28: Cards wear with use
- Addresses: F-04
- Change: each bake adds a flat mark to the card's corner (a thumbprint, a butter spot), up to five; the corner folds
  at ten. Read from the index at a glance.
- Why: the bake count, shown as wear, keeps the log visible on the cookbook screen.
- Cost: S
- Rules: RULE-BREAK: R16 — texture as information.
- Origin: X-8
- Keep-list risk: K-8.
- Direction: D-3
