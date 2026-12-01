# UI review 2026-11-30: what this interface should be

*2026-11-30 · branch `main` @ `7f0f8f7` (with uncommitted work: AI recipe drafting, ingredient headings, public
recipes that follow their edits) · mode: extreme · report page: [Proof UI review 2026-11-30](https://claude.ai/artifact/QhApa87SY1ffm8UaLdsWCg) (private until you share it)*

## The direction
*D-1: the same book, a shorter path. Chosen in round 1 over D-3 (the card box) and D-2 (the lab notebook), by
Borda 15 / 8 / 7. Every reviewer ranked it first.*

The overhaul keeps the printed cookbook you write yourself exactly as it looks: warm paper, ink, one paprika accent,
Fraunces for titles, Source Serif 4 for reading and Inter Tight for controls, flat, with pencil and butter in their
single jobs. Four destinations stay: Cookbook, Bakes, Shop and Discover, as a bottom tab bar on a phone and a slim top
bar on a desktop. What changes is the route through it. Every screen leads with what the person came for:
- the recipe opens on what you changed last time and the Start key;
- the cookbook opens on the library;
- baking mode fills its empty paper with last time's pencil;
- a shared recipe says that it saved and offers a way on;
- settings sit where they act.

Two of the nineteen changes break a rule, and both are labelled.

| Direction | Borda (round 1) | Fixes blockers | Breaks | Why it won or lost |
|---|---|---|---|---|
| **D-1 The same book, a shorter path** | **15** | none in the ledger | R25 (P-07), R26 (P-13) | First on all five rankings. It fixes nearly every major finding and keeps the look, the four labelled destinations and the separate step screen. The reviewers say those work. |
| D-3 The card box | 8 | none in the ledger | R21, R19, R14, R16, R17, R8 | The card with the bake log on its back explained the product best to the strangers. But the free-text Ask bar, the missing tab bar and the typewriter/ruled look cost legibility and wayfinding. |
| D-2 The lab notebook | 7 | none in the ledger | R21, R14, R16, R17, R26 | Its bake-first home ranked second with the veterans, and last with both strangers, who have no bakes on day one. Amber collided with butter (the timer colour) in baking mode. |

The ledger held no blockers, so "Fixes blockers" is the same for every direction. The vote was decided by the
rankings alone, with no tie to break.

## What the overhaul gives up
| Rule or keep item | What changes | Which proposals | What it buys |
|---|---|---|---|
| R25 · no markdown editor | An optional "Type it all" mode turns the recipe into lines a parser tags. Each tag is shown and correctable, rows stay the default, and Save writes only lines you touched. | P-07 | One ingredient model for "Edit here" and the editor, and a list you can type as fast as you think |
| R26 · the landing page is the one persuasive surface | A quiet, one-time row on Bakes after the third bake: "3 bakes, on this phone only. Keep a copy?" | P-13 | An account offered when the baker has something to keep, not before |
| K-7 · the photo-led recipe top | On a phone the hero becomes a 2:1 band (~188 px). If a build test at 375×812 fails, it becomes a 56 px thumbnail. | P-01 | Last time, Start cooking, Log a bake and the first ingredients on the first phone screen |
| K-16 · every sheet's close reads "Done" | Sheets that are forms close with "Close"; "Done" stays where nothing is saved | P-03 | No one mistakes the log sheet's close for "save" |
| K-5 / K-13 · resume card and Contents | The resume card is kept but compacted. Contents becomes a jump control, keeping its counts, dot leaders and A–Z rail. | P-08 | The library on the first phone screen (at least 3 index rows) |

Nothing else on the keep list loses: the Keeper ADOPTed all 19 plan items in round 3.

## The short version
Five reviewers raised 51 findings, two of them strangers walking the live app. After verification, 21 stood (15 major,
6 minor; a 22nd, F-22, turned up after the rounds) and none was a blocker. The two claimed blockers failed live checks: baking mode does lead to the log, and
Shop does merge several recipes. Most of the majors share one cause: each screen makes you scroll or switch to reach
what you came for.
- On a phone, Start cooking and what you changed last time are below the first screen (F-01, F-02).
- The cookbook's first screen shows no recipe from the library (F-09).
- The log sheet has two ways to finish (F-03).
- Saving a shared recipe gives no sign it worked (F-12).
- Enter in an ingredient row saves the whole recipe (F-07).
- Bakes can't show whether attempt five beat attempt two (F-04).

The reviewers chose to keep the look and fix the route. After three rounds every reviewer adopted every one of the 19
proposals.

The single biggest win is **P-01**: the recipe opens on a bake card, with last time's change, the Start key and the
first ingredients above the tab bar. It scored 39 Borda points, with four of five reviewers ranking it first or second.
Several findings repeat the 2026-11-18 review, whose plan hasn't been built yet. 11 claims were thrown out as
artifacts or contradicted live.

## The plan
*Ranked by the reviewers' final rankings: Borda count across the five round-3 top-10 lists, 10 points for 1st down to
1 for 10th. Ties are broken by the highest severity addressed, and where that also ties, the tie is shown. 19
proposals. Rule breaks are included and labelled.*

| Rank | Proposal | Phase | Borda | Severity | Cost | Rules |
|---|---|---|---|---|---|---|
| 1 | P-01 The recipe opens on a bake card | screens | 39 | major | M | within |
| 2= | P-03 One way to finish a bake · P-08 The cookbook is an index on a phone · P-15 Settings live where they act | foundation · navigation · navigation | 19 each | major (all three) | S · M · M | within |
| 5 | P-06 Enter never saves; the form starts with the recipe | screens | 18 | major | S | within |
| 6= | P-02 What you changed, in pencil · P-18 Bakes show progress; any two compare | screens | 17 each | major (both) | M · M | within |
| 8 | P-09 Search understands when | screens | 16 | major | S | within |
| 9 | P-12 Times say when it will be ready | foundation | 14 | major | M | within |
| 10= | P-10 Plan several bakes at once · P-14 Sign-up says what it's for | screens · navigation | 13 each | major (both) | M · S | within |
| 12 | P-05 Baking mode carries last time's pencil | screens | 12 | major | S | within |
| 13 | P-17 The small slips | foundation | 11 | minor | S | within |
| 14= | P-11 Saving a shared recipe says so · P-13 The account offered at the third bake | navigation · navigation | 10 each | major (both) | S · M | within · **R26** |
| 16 | P-07 "Type it all" | screens | 8 | major | L | **R25** |
| 17 | P-16 Scaling prints what you can measure | foundation | 8 | minor | S | within |
| 18 | P-20 One search per width, notes as a chapter | navigation | 6 | major | S | within |
| 19 | P-04 Each ingredient line belongs to one step | screens | 5 | major | M | within |

P-07 and P-16 tie on 8 points. P-07 ranks above because it addresses major findings and P-16 a minor one.

**Build phases**, in rank order within each:
- **Foundation** (the shared parts every screen uses): P-03 the "Close" rule for form sheets · P-12 honest
  time lines · P-17 the docked strip and the copy slips · P-16 amount formatting.
- **Navigation** (where things are and how you move between them): P-08 cookbook index and jump control ·
  P-15 settings in place and backup in the avatar sheet · P-14 account sheets · P-11 a way on from a shared recipe ·
  P-13 the account offer · P-20 one search, Scraps.
- **Screens:** P-01 · P-06 · P-02 · P-18 · P-09 · P-10 · P-05 · P-07 (after P-06) · P-04.

Full text of every proposal: [proposals-v3.md](proposals-v3.md).

### 1. P-01: The recipe opens on a bake card
- **Phase:** screens · **Borda:** 39 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** on a phone (w375), on your own recipe, top to bottom:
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
- **Condition (round 2):** the 375×812 acceptance test runs in the build, not by eye; the band carries no overlay (Keeper).
- **Why:** on a phone nothing you need to cook is on the first screen, and "what did I change?" has no answer there. (F-01, F-02, F-20; `mid-bake__regular-recipe__light__w375__fold.png`)
- **Raised by:** MB, LF · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Link Follower | ADOPT 5 | ADOPT 5 | ADOPT 5 |
  | Mid-Bake | AMEND 5 | ADOPT 5 | ADOPT 5 |
  | Librarian | — | — | — |
  | Keeper | AMEND 5 | ADOPT 5 | ADOPT 5 |

- **What changed across rounds:** Round 1: a 56 px thumbnail (Keeper, Mid-Bake AMEND) became a 2:1 photo band with a 375×812 acceptance test and the first ingredient lines on the fold. Round 2: the test runs in the build.
- **Keep-list risk:** K-7: the photo becomes a plain 2:1 band; if the 375×812 test fails, a 56 px thumbnail (K-7 on phones is the price).

### 2=. P-03: One way to finish a bake
- **Phase:** foundation · **Borda:** 19 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** the log sheet's header close becomes an × reading "Close"; it keeps a draft, so nothing typed is lost. The
  footer keeps the single "Log this bake". Fields run: stars, *What happened* (with Dictate), *What I changed* (with
  P-02's line chips), *Next time*, Photographs, When (pre-filled). A bake begun with Start cooking keeps its draft as
  you go. Across the app, every sheet that is a form closes with "Close"; "Done" stays only on sheets with nothing to
  save.
- **Why:** two finishes leave strangers and veterans unsure which one saves, and the writing sits under the photo box. (F-03; `mid-bake__regular-log-bake__light__w375__fold.png`)
- **Raised by:** MB, FT · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Link Follower | — | — | — |
  | Mid-Bake | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Librarian | — | — | — |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: "Close" on every form sheet, "Done" only where nothing is saved (Keeper).
- **Keep-list risk:** K-16: "Done" becomes "Close" on every form sheet.

### 2=. P-08: The cookbook is an index on a phone
- **Phase:** navigation · **Borda:** 19 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** at w375, top to bottom:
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
- **Condition (round 2):** at 375×812 the pinned search, the ribbon card and the "Recently baked" strip leave at least 3 index rows above the tab bar (Librarian).
- **Why:** the first phone screen shows no recipe, and the grid fits four of 203. (F-09, F-19; `librarian__regular-cookbook__light__w375__fold.png`)
- **Raised by:** LB, LF · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Link Follower | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Mid-Bake | — | — | — |
  | Librarian | ADOPT 5 | ADOPT 5 | ADOPT 5 |
  | Keeper | AMEND 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: the resume card stays a card with "Recently baked" under it; bake counts as numbers; sort and view remembered (Keeper, Librarian; Origin D-2, D-3). Round 2: at least 3 index rows above the tab bar (Librarian).
- **Keep-list risk:** K-5 kept as a card; K-13 counts and dot leaders kept in the jump control.

### 2=. P-15: Settings live where they act, and units exist
- **Phase:** navigation · **Borda:** 19 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** - The Settings page opens with "Your cookbook": storage, "Last exported: never", Export, Import, and the "kept when
    space runs low" answer in plain words with its fix.
  - The avatar sheet keeps a visible "Settings" row and adds "Back up your cookbook".
  - Units (cups ↔ grams) become a toggle on the recipe's servings stepper, and the choice is remembered.
  - Handwritten notes moves into the log sheet's •••.
  - Haptics, spoken timers, wave to advance and voice move into baking mode's ••• menu, after "Finish and log".
  - The page keeps theme and account.
- **Why:** backup sits mid-page behind seven switches, and there's no units setting. (F-17; `librarian__regular-settings__light__w375__text.txt`)
- **Raised by:** LB, FT · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Link Follower | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Mid-Bake | ADOPT 2 | ADOPT 2 | ADOPT 2 |
  | Librarian | AMEND 4 | ADOPT 4 | ADOPT 4 |
  | Keeper | ADOPT 3 | ADOPT 3 | ADOPT 3 |

- **What changed across rounds:** Round 1→2: "Your cookbook" first on Settings plus an avatar "Back up" row; Settings stays visible; baking toggles after "Finish and log" (Librarian, First-Timer, Keeper, Mid-Bake).
- **Keep-list risk:** K-2 kept; K-17 strengthened.

### 5. P-06: Enter never saves a recipe, and the form starts with the recipe
- **Phase:** screens · **Borda:** 18 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** on the new-recipe form and the full editor:
  - Enter in an ingredient row adds the next row; Enter in a step adds the next step. Only Save / Create recipe saves.
  - The order is Title, Ingredients, Method, then a folded "More" row whose summary says what's inside ("1 photo ·
    won't publish · Dessert"), holding the headnote, photographs, details and notes.
  - The import panel folds into one line at the top, "Paste a link or text instead".
  - The ingredient area's first row reads "Paste a list here — it splits into rows".
  - On a phone the tab bar hides while editing and Save docks at the bottom. On a desktop Save stays in the header
    beside the live preview.
  - After Save, a toast offers Undo.
  - The empty cookbook keeps its three full routes (Write it / Paste a link or text / Photograph a page).
- **Why:** Enter saved a stranger's banana bread with one ingredient, and the form puts photos before ingredients. (F-07, F-08; walk step 3; `walk-ft-04-ingredients.png`)
- **Raised by:** FT, LB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 5 | ADOPT 5 | ADOPT 5 |
  | Link Follower | — | — | — |
  | Mid-Bake | — | — | — |
  | Librarian | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Keeper | AMEND 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: "More" summary keeps the per-photo publish state visible; the empty cookbook keeps its three routes; Undo after Save (Keeper, Librarian).
- **Keep-list risk:** K-20, K-9: kept.

### 6=. P-02: What you changed, in pencil, where it applies
- **Phase:** screens · **Borda:** 17 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** in the log sheet, *What I changed* can be tied to a line: tap an ingredient or a step from the recipe
  (shown as chips) and write the change against it ("72%"). A change tied to a line prints as a pencil margin note
  beside that line on the recipe page: "Last time: 72%". A change not tied to a line prints on the Last time card
  (P-01). Nothing is guessed from free text. Bakes rows (Journal and By recipe) gain a third line, "Changed: cooler
  water · ★3 → ★4", where the stars compare with the bake before and the line is left out when nothing was written.
- **Condition (round 2):** "Changed:" is absent when nothing was written; the star comparison prints only when both bakes have stars (Keeper).
- **Why:** "what did I change?" gets answered where the baker is looking, and the history shows movement from one bake to
  the next. (F-02, F-04; `mid-bake__regular-recipe__light__w375__fold.png`)
- **Raised by:** MB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | — | — | — |
  | Mid-Bake | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Librarian | — | — | — |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: changes are tied to a line in the log sheet, never inferred from free text (Keeper, Mid-Bake; Provocateur alternative).
- **Keep-list risk:** K-3: kept, the change is a third line.

### 6=. P-18: Bakes show progress honestly, and any two bakes compare
- **Phase:** screens · **Borda:** 17 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** - By recipe numbers every bake, photo or not, and each bake gets a "changed" line (P-02).
  - The trend line is drawn only when ratings differ. Otherwise the row says "★3 every time".
  - The header names which best it means: "best-rated recipe: Braised stuffed cabbage". The stamp says "Your best",
    with its stars.
  - Compare opens from any recipe's row or from a bake. A picker shows each bake by its number, and you choose any
    two. On a desktop they sit as two columns: stars, what changed, notes, photos, step notes. On a phone they're one
    card that flips between the two. Differences are underlined in pencil.
- **Why:** the history can't show whether attempt five beat attempt two, and two "best"s disagree on one screen. (F-04; `mid-bake__regular-bakes-by-recipe__light__w375__fold.png`)
- **Raised by:** MB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | — | — | — |
  | Mid-Bake | AMEND 4 | ADOPT 4 | ADOPT 4 |
  | Librarian | — | — | — |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: merged with D-2's P-23; Compare opens on any two bakes with a picker; differences in pencil, not amber (Mid-Bake, Keeper).
- **Keep-list risk:** K-3, K-4 kept.

### 8. P-09: Search understands when
- **Phase:** screens · **Borda:** 16 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** - The cookbook search recognises month names ("Aug") and season words ("summer"). It turns them into a date chip
    that shows the months it used ("Jun–Aug 2026") and can be edited.
  - The rest of the words still search titles, ingredients and notes.
  - Each result says why it matched: "2 bakes in Aug", "in a bake note", "in the title". (Origin: D-3's Ask, by the
    Librarian's and Keeper's amendments; it quotes, it doesn't compose.)
  - Results can be grouped by the month a recipe was last baked.
  - "Recently baked" gets an "All bakes by month" row.
- **Why:** "that rye loaf from the summer" finds nothing today. (F-10; `verify__search-note-375.png`)
- **Raised by:** LB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | — | — | — |
  | Mid-Bake | — | — | — |
  | Librarian | ADOPT 5 | ADOPT 5 | ADOPT 5 |
  | Keeper | ADOPT 4 | ADOPT 5 | ADOPT 5 |

- **What changed across rounds:** Round 1→2: the date chip shows the months used; each result says why it matched (Librarian, Keeper; Origin D-3).
- **Keep-list risk:** K-12 strengthened.

### 9. P-12: Times say when it will be ready
- **Phase:** foundation · **Borda:** 14 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** - The facts line prints only what the recipe states: prep and cook when they're real (placeholder timings stay
    unprinted), and any wait the method names, as a wait: "Prep 20 min · Oven 1 h 15 · Chill overnight". A wait is
    never folded into a total.
  - Tiles and profile cards print "Ready next day" in place of "1 h 35" when the method's wait runs overnight.
  - "Plan this bake" draws a step with no stated time as an outline marked "?" rather than "15 min · assumed".
  - When unsure, it prints nothing.
- **Why:** an overnight cheesecake claims 1 h 35. (F-13, F-21; `link-follower__stranger-profile__light__w375__text.txt`)
- **Raised by:** LF, MB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Mid-Bake | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Librarian | ADOPT 2 | ADOPT 2 | ADOPT 2 |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: prints only what the recipe states; nothing when unsure (Keeper, Provocateur).
- **Keep-list risk:** K-14 strengthened.

### 10=. P-10: Plan several bakes at once, and see what the cupboard covers
- **Phase:** screens · **Borda:** 13 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** - "Add from a recipe" lets you tick several recipes before closing ("Add 3 recipes"). The cookbook index gets a
    select mode with the same action.
  - The Shop header shows the count: "17 to buy · 3 in the cupboard".
  - Lines the cupboard covers stay visible, struck through in sage, under "You have these".
  - Odd lines are mended: "4 apples", "butter, for greasing".
  - The cupboard gets a search once it holds 20 items, and the scan icon gets a label.
  - An empty Shop says "Nothing to buy" once.
- **Why:** planning three bakes is three trips, and the cupboard's help is invisible. (F-11; `verify__shop-after-3-375.png`)
- **Raised by:** LB, FT · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Link Follower | — | — | — |
  | Mid-Bake | — | — | — |
  | Librarian | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: the cupboard count sits in the Shop header (Librarian).
- **Keep-list risk:** K-15 strengthened.

### 10=. P-14: Sign-up says what it's for, and asks for two things
- **Phase:** navigation · **Borda:** 13 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** - The sign-in and sign-up sheets open with two short lines: "Publish recipes at proof…/@you" and "Keep your
    cookbook on all your devices (Pro). It stays on this one either way."
  - Sign-up asks for email and password only. The handle and display name are asked at first publish.
  - For a signed-out baker, the publish sheet shows a small preview of the public page (title, photo, "by you") above
    "Create an account".
  - For signed-in bakers, "My published recipes" moves into Discover, as "Yours".
- **Why:** the sheets say what an account isn't needed for, not what it gives. (F-15; `link-follower__stranger-sign-up__light__w375__fold.png`)
- **Raised by:** LF · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Link Follower | ADOPT 5 | ADOPT 5 | ADOPT 5 |
  | Mid-Bake | — | — | — |
  | Librarian | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: trimmed to two lines for "copy says less" (Provocateur, R24).
- **Keep-list risk:** K-16, K-17 kept.

### 12. P-05: Baking mode carries last time's pencil, and says where you are
- **Phase:** screens · **Borda:** 12 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** at w375:
  - A step with a note from a past bake shows it small, in pencil, under the step text and never between the step and
    Next ("Last time: oven ran hot, 10 min less").
  - Step 1 also shows the last bake's *What I changed* beside the *Next time* it shows today.
  - A step that names an oven temperature or a timer shows that figure large ("160 °C", "50–60 min") under the step
    text. The figure comes from the step's own words, never invented.
  - The step count sits at the top in large ink type, "5 of 11".
  - "Plan this bake" counts the same 11 steps, because headings aren't steps.
  - In dark, the count, the inactive progress and the Note key's border reach 3:1 against the ground.
- **Condition (round 2):** the oven/timer figure stays smaller than the step text, which remains the largest type (Keeper).
- **Why:** the empty middle is where last time's notes and the step's own numbers belong, and two step counts for one
  recipe erode trust. (F-06, F-02; `mid-bake__regular-baking-mode__light__w375__fold.png`)
- **Raised by:** MB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | — | — | — |
  | Mid-Bake | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Librarian | — | — | — |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Round 1→2: the note sits under the step, never between step and Next; the step's own oven/timer figure shows large (Keeper, Provocateur). Round 2: the figure stays smaller than the step text.
- **Keep-list risk:** K-2: kept, no new controls.

### 13. P-17: The small slips
- **Phase:** foundation · **Borda:** 11 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** - "Search 1 recipe…": the plural agrees with the count.
  - The 404's "Back to the cookbook" becomes an outlined button.
  - Leaving baking mode reads "Pause, come back later" / "End without logging" / "Keep baking".
  - The floating "Baking …" pill becomes a docked strip above the tab bar: "Baking: The BEST Cheesecake · step 5 ·
    Resume". It never shows inside baking mode or on the recipe being baked, where Start cooking reads "Resume step
    5" instead, and it never pushes P-01's keys below the fold.
- **Why:** small things that each cost a stranger a moment. (F-18; `verify__grid-55-375.png`)
- **Raised by:** FT, LB, LF · **Severity addressed:** minor
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Link Follower | ADOPT 2 | ADOPT 2 | ADOPT 2 |
  | Mid-Bake | ADOPT 3 | ADOPT 3 | ADOPT 3 |
  | Librarian | ADOPT 2 | ADOPT 2 | ADOPT 2 |
  | Keeper | ADOPT 3 | ADOPT 3 | ADOPT 3 |

- **What changed across rounds:** Round 1→2: the "Baking…" strip never shows in baking mode or on the recipe being baked, and never pushes P-01's keys down (Keeper, Mid-Bake).
- **Keep-list risk:** K-14 kept.

### 14=. P-11: Saving a shared recipe stays on the page and says so; the page has a way on
- **Phase:** navigation · **Borda:** 10 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** - "Save to my cookbook" no longer navigates. The button becomes "Saved · in Dessert", a toast says "Saved to your
    cookbook" with Undo, and an "Open my copy" button appears.
  - The shared page ends with "More from @proof" (up to 6 tiles) and "More desserts on Discover".
  - For someone who arrived by a link, the back button reads "Proof" and goes to Discover. It reads "Discover" only
    when they came from Discover.
- **Why:** a stranger who just said yes sees no sign it worked, and the page leads nowhere. (F-12, F-14; `verify__saved-from-link-375.png`)
- **Raised by:** LF · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | ADOPT 5 | ADOPT 5 | ADOPT 5 |
  | Mid-Bake | — | — | — |
  | Librarian | — | — | — |
  | Keeper | ADOPT 4 | ADOPT 4 | ADOPT 4 |

- **What changed across rounds:** Unchanged across rounds.
- **Keep-list risk:** K-10 kept.

### 14=. P-13: The account is offered once there's something to protect · RULE-BREAK: R26
- **Phase:** navigation · **Borda:** 10 · **Cost:** M · **Rules:** RULE-BREAK: R26 — a persuasive moment inside the app; it buys an offer when the baker has something to lose.
- **Change:** - Sign in stays in the avatar menu, with a quiet row, "Keep your cookbook on all your devices".
  - After the third logged bake, a quiet row appears at the top of Bakes. It is never in the log flow and never under
    the log toast. It reads: "3 bakes, on this phone only. Keep a copy?" Tapping it opens a one-field sheet (email,
    then a link).
  - The row shows once and can be dismissed for good.
  - The handle is asked at first publish. Publishing while signed out opens the same sheet.
  - The landing line "No account. It stays on your phone." stays.
- **Condition (round 2):** the row is one line, dismissible with one tap, and sits directly under the Bakes header line so it never pushes the first journal row below the fold at 375×812 (Keeper).
- **Why:** four fields for something nobody has been told the use of; the offer should come when there's something to
  keep. (F-15; `link-follower__stranger-sign-up__light__w375__fold.png`)
- **Raised by:** LF · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | AMEND 3 | ADOPT 3 | ADOPT 3 |
  | Link Follower | AMEND 3 | ADOPT 3 | ADOPT 3 |
  | Mid-Bake | AMEND 1 | ADOPT 1 | ADOPT 1 |
  | Librarian | AMEND 2 | ADOPT 2 | ADOPT 2 |
  | Keeper | AMEND 3 | ADOPT 3 | ADOPT 3 |

- **What changed across rounds:** Round 1→2: Sign in stays in the avatar menu; the offer moved out of the log flow to one quiet, dismissible row on Bakes (all five). Round 2: one line, under the Bakes header (Keeper).
- **Keep-list risk:** K-17 kept; K-3 protected by placement.

### 16. P-07: "Type it all": an optional writing mode · RULE-BREAK: R25
- **Phase:** screens · **Borda:** 8 · **Cost:** L · **Rules:** RULE-BREAK: R25 — a parsed, tagged text page is close to the removed markdown editor; it buys one ingredient model and fast typing.
- **Change:** the editor gains an optional mode, "Type it all", beside the rows; the rows stay the default for a blank
  recipe. In this mode the recipe is one page of lines. A chip at each line's start shows how it was read (amount ·
  unit · ingredient, or "step 3", or a heading for a line beginning "—"), and a tap on the chip corrects it. "Check"
  flips the page to the rows view and back: one model, two views. Enter makes a new line only. Save writes only the
  lines you changed, and Undo follows. "Edit here" on the recipe page opens this mode. The desktop preview and the
  per-photo publish state stay.
- **Condition (round 2):** rows stay the default for a blank recipe and for "Write it"; "Edit here" opens this mode only if it never retags a line the baker didn't touch; it ships after P-06, which fixes F-07 and F-08 without it; "Check" is one tap from the editor header (Keeper, Librarian).
- **Why:** two editors with two ingredient models; typing a recipe should be just typing, with a safe way to check what
  the app understood. (F-07, F-08; `verify__edit-here-375.png`)
- **Raised by:** FT, LB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | AMEND 3 | ADOPT 3 | ADOPT 3 |
  | Link Follower | — | — | — |
  | Mid-Bake | — | — | — |
  | Librarian | AMEND 3 | ADOPT 4 | ADOPT 4 |
  | Keeper | REJECT 2 | AMEND 3 | ADOPT 3 |

- **What changed across rounds:** Round 1→2: from a replacement editor to an optional mode with correctable chips, a "Check" flip to rows, touched-lines-only Save and Undo (First-Timer, Librarian, Keeper). Round 2: rows stay the default; ships after P-06 (Keeper, Librarian).
- **Keep-list risk:** K-20, K-9, K-14: kept by its conditions.

### 17. P-16: Scaling prints what you can measure
- **Phase:** foundation · **Borda:** 8 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** - Scaled amounts snap to kitchen measures: "1.08 cup" → "1 cup + 1 tbsp", "2.17 tbsp" → "2 tbsp + ½ tsp", "7.58
    tbsp" → "½ cup".
  - Grams print alongside, rounded to 5 g.
  - The stepper offers "Scale to what I have": pick an ingredient and give the amount.
- **Why:** no one can measure 1.08 cups. (F-16; `walk-lf-02-servings.png`)
- **Raised by:** LF · **Severity addressed:** minor
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Mid-Bake | ADOPT 2 | ADOPT 2 | ADOPT 2 |
  | Librarian | — | — | — |
  | Keeper | ADOPT 3 | ADOPT 3 | ADOPT 3 |

- **What changed across rounds:** Unchanged across rounds.
- **Keep-list risk:** K-18 kept.

### 18. P-20: One search per width, notes as a chapter
- **Phase:** navigation · **Borda:** 6 · **Cost:** S · **Rules:** WITHIN RULES
- **Change:** - Desktop: the top bar's "Search or jump to…" is the only search. On the Cookbook it filters the book in place, and
    the page-level field goes.
  - Phone: the cookbook's pinned search (P-08) is the only one.
  - Loose notes become the chapter "Scraps" at the end of Contents, each note named by its first line.
- **Why:** two stacked search fields with no stated difference, and notes with no place in the shell. (F-17; `librarian__regular-cookbook__light__w1280__fold.png`)
- **Raised by:** LB · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | ADOPT 2 | ADOPT 2 | ADOPT 2 |
  | Link Follower | — | — | — |
  | Mid-Bake | — | — | — |
  | Librarian | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Keeper | ADOPT 3 | ADOPT 3 | ADOPT 3 |

- **What changed across rounds:** Unchanged across rounds.
- **Keep-list risk:** K-12, K-11 kept.

### 19. P-04: Each ingredient line belongs to one step
- **Phase:** screens · **Borda:** 5 · **Cost:** M · **Rules:** WITHIN RULES
- **Change:** a step's "You need" shows only the ingredient lines assigned to it. Assignment comes from ingredient
  headings, then from the order the method first names a line (a line goes to the first step that names it and isn't
  offered again), and can be set in the editor ("goes in step __"). When two lines share a name and nothing tells them
  apart, "You need" lists the one the order gives and adds a small neutral line under the list: "Two lines are named
  sugar — check the list."
- **Why:** today the filling step tells you to add the crust's sugar too. (F-05; `verify__bake-step5-375.png`)
- **Raised by:** session · **Severity addressed:** major
- **How the reviewers voted:**

  | Persona | Round 1 | Round 2 | Round 3 |
  |---|---|---|---|
  | First-Timer | — | — | — |
  | Link Follower | — | — | — |
  | Mid-Bake | ADOPT 4 | ADOPT 4 | ADOPT 4 |
  | Librarian | — | — | — |
  | Keeper | ADOPT 3 | ADOPT 3 | ADOPT 3 |

- **What changed across rounds:** Round 1→2: the ambiguity line became neutral and small, outside the step text (Mid-Bake, Keeper).
- **Keep-list risk:** none

## What makes it look AI-made
*The session's own observation, added after the review at the owner's request. No reviewer raised it and nobody
voted on it. It rests on this run's screenshots and the code read during verification. "Looks AI-made" here means
patterns that 2025–26 machine-generated sites share so widely that people now read them as a template, not as a
choice.*

**The short version.** The look itself is the biggest tell. Warm cream paper, a Fraunces-style soft serif, one
rust-red accent, italic serif section names and sentence-case Inter-family controls are, as a combination, the
default "tasteful" look AI tools produce today. Proof's design system mandates exactly that combination. It was
chosen with care, but a stranger can't see the care, only the familiar recipe. The second tell is the voice: tidy
three-beat lines and a book metaphor carried onto every surface. The third is sameness: every card, pill and empty
state built from the same few parts, with nothing hand-made or particular to this product.

| Tell | Where you see it | Why it reads as machine-made | App or data | What would counter it |
|---|---|---|---|---|
| Cream paper + soft serif + one rust accent | Every screen: paper `#FBF7F0`, Fraunces titles, paprika `#B5391F` (`librarian__regular-cookbook__light__w1280__fold.png`) | The single most common "warm, editorial" palette generated pages land on. It is so widespread now that it signals a default, not a decision. | App (mandated by DESIGN.md) | A colour and a face taken from baking itself: flour-white and crust browns, oven-glass black, a scale's LCD green, the lettering of a flour sack or enamel tin. Breaks R14 / R17 as written, so the owner rules. |
| Italic serif section names | "*Recently baked*", "*October 2026*", "*Cheesecake*" (`mid-bake__regular-bakes-journal__light__w1280__fold.png`) | An italic serif dropped in as an "accent" heading is a stock flourish of generated layouts | App (DESIGN.md: "italic for section names") | Plain upright headings, or a heading style used only where the book really needs one (chapter openers) |
| Three-beat slogans | Landing: "Bake it. Write it down. Bake it better." Log sheet placeholder: "The crumb, the crust, what surprised you." (`first-timer__stranger-landing__light__w375__fold.png`, `mid-bake__regular-log-bake__light__w375__fold.png`) | Rule-of-three cadence and parallel fragments are the most recognisable tic of generated copy | App | One plain sentence in a real baker's words. Placeholders that quote a real note ("Bulk ran warm — cut the water") |
| Dot-separated meta lines everywhere | "Serves 12 · Prep 20 min · Cook 1 h 15 · Medium", "17 bakes · 6 recipes · best: …", "Private · this device", "Oct 17 · Bake 5" | A row of facts joined by middle dots is a default way generated UIs pack metadata. Proof uses it on almost every screen. | App | Vary the form: a facts block with labels on the recipe, a sentence where a sentence reads better ("Your 5th bake"), figures set as figures |
| Three equal icon-in-a-circle cards | Empty cookbook: "Write it / Paste a link or text / Photograph a page", each an icon in a circle with a one-line description (`first-timer__stranger-empty-cookbook__light__w1280__fold.png`) | The "three feature tiles" row is the most-generated layout there is | App | One primary way in (Write it) with the others as plain lines under it, or a real example page the stranger can start from |
| The metaphor on every surface | "p. 404 · That page isn't in this book.", "Contents" with dot leaders, a ribbon bookmark, "Scraps", "Pick up where you left off", the round "Best" stamp | A single concept pushed into every corner reads as a generated "theme" rather than a product. Each one is charming; together they're a costume. | App | Keep the metaphor where it does work (Contents, the ribbon) and let error pages, empty states and labels speak plainly |
| Pills and tonal tracks | The desktop nav as a pill track (Cookbook / Bakes / Shop / Discover), Journal / By recipe and Chapters / A–Z as pill segmented controls, a tonal round avatar button | Fully rounded segmented pills on a tinted track are the default component of today's generated React UIs | App | Tabs that look like tabs (an underline or a cut tab, which also fits a book), square-cornered controls, an avatar with the person's initial |
| The default icon set | Heart, share, three dots, pencil, calendar-clock: the lucide set (`src/components/RecipeViewer.tsx` imports) at one stroke weight | lucide at 1.7 px is what nearly every generated React app ships with | App | A small set of drawn icons particular to baking (whisk, loaf, timer) for the few icons that matter, or fewer icons and more words |
| Inter-family controls | Inter Tight for every control and figure | Inter is the default UI face of generated apps; Inter Tight reads as "Inter, slightly styled" | App (DESIGN.md) | A sans with more character for controls and figures (a grotesque or a humanist with tabular figures). Breaks R17 as written. |
| Spacious, low-density desktop | At 1280 the Bakes journal sits in a narrow centred column with wide empty margins (`mid-bake__regular-bakes-journal__light__w1280__fold.png`); the cookbook's "Recently baked" row leaves its right third empty; Discover's featured card is one photo and a title across the whole width (`link-follower__stranger-discover__light__w1280__fold.png`) | Generous empty space with one large "featured" item is the stock generated landing composition | App | Use the width: two panes, the index beside the recipe, more recipes per screen |
| Sameness | Every card the same tonal fill and radius, every empty state "one line + one button", every sheet the same header | Perfect consistency with no exceptions reads as generated. Hand-made products have a few deliberately different moments. | App (enforced by `designSystem.test.ts` and the primitive layer) | Two or three places that are allowed to be different: the landing, a finished bake, the 5th bake of a recipe |
| Stock-perfect food photography | The landing's bread on a board, and every recipe's single styled hero photo | Glossy, perfectly lit food photos with no human trace look like stock or generated imagery | Mostly data (the library's photos come from blogs and TheMealDB) | Show the baker's own bake photos first once they exist, imperfect and dated |
| Blog headnotes in capitals | "How to make the creamiest, BEST Cheesecake Recipe! Oh, and there's no water bath required!" | Reads as SEO copy, which people now associate with generated content | Data (scraped headnotes), not the app | Trim headnotes on import, or show the baker's own line about the recipe in place of the source's |

**What this means for the plan.** None of the 19 changes addresses this, because the direction kept the look on
purpose: the reviewers judged it calm and legible, and the Keeper defended it as K-8. Countering the tells comes
in two levels:
- *Within the rules:* the voice (three-beat lines, the metaphor on every surface), the empty-cookbook tiles, the
  pill controls, the icon set, the desktop density and the order of photos.
- *Breaking R14 and R17:* the palette and the faces, the strongest tells, are mandated by DESIGN.md. Changing them
  means reopening the design system, which is the owner's ruling.

The tells that come from the data (the blog headnotes, the stock-style photos) fade as bakers add their own words and
photos.


| K-ID | What works | Fragile because | Protected by |
|---|---|---|---|
| K-1 | "Last time" on the recipe, above ingredients and method | moving history off the recipe, or below the method on a phone | P-01 (made the first thing on the phone), P-05 |
| K-2 | Baking mode: one big step, one Next, Note, no chrome | a scrolling recipe, small controls, extra panels | P-19 dropped for it; P-05 adds no controls; P-15 keeps toggles in ••• |
| K-18 | The recipe's working surface: Start / Log, have-it checks, servings, grams, "Add missing to Shop", inline timers | tabs, a menu, losing the grams or the shop link | P-01 keeps both keys equal; P-16 keeps grams |
| K-5 | "Pick up where you left off" with ribbon, note and stars | a generic grid on home | P-08 (amended to keep it a card, with Recently baked beneath) |
| K-6 | The log sheet: stars, When, photos, What happened with Dictate, one pinned action | a full page, a wizard | P-03 (reorders, one finish, keeps the sheet) |
| K-3 | Journal rows: photo or initial, "Bake 5", stars, quoted note, Best stamp | a photo feed; ranking ties | P-02, P-18 (a third "changed" line; "Your best") |
| K-4 | By recipe: per-recipe rows; photo-less bakes as note cards | requiring photos; trends from two points | P-18 (numbers every bake; trend only when ratings differ) |
| K-7 | The photo-led recipe top | shrinking the photo on a phone | P-01: a plain 2:1 band. **The stated price if its build test fails: a thumbnail** |
| K-8 | One voice: serif for reading, sans for controls, paper, ink, paprika only for the primary action and stars | a new palette; amber; true black | D-1 keeps the look; P-18 uses pencil, not amber |
| K-9 | Empty cookbook: Write it / Paste / Photograph, starters | a lone plus; a sign-up wall | P-06 (three routes kept), P-07 (rows default) |
| K-19 | Landing: headline, one action, "No account. It stays on your phone." | a feature grid; sign-up first | P-13 (landing line kept) |
| K-10 | Shared recipe: same layout, one "Save to my cookbook", no account | gating; banners | P-11 |
| K-11 | Four labelled destinations; named back buttons | a hamburger, icon-only tabs, a floating plus | D-1 keeps them; D-2/D-3 lost the vote over this |
| K-12 | One search over titles, ingredients and notes | titles only; hidden behind an icon | P-09, P-20 |
| K-13 | Contents with counts and dot leaders | an endless grid | P-08 (counts and leaders kept in the jump control) |
| K-14 | Absence and honesty: one-line empties, "1 h 15", Best only on comparisons, in-voice 404 | insight cards, padded charts | P-12, P-17, P-18 |
| K-16 | Sheets and small menus; Undo, not "Are you sure?" | confirm dialogs | P-03 ("Close" on forms only), P-06 (Undo after Save) |
| K-17 | Local-first, said where people look | routing core use through a server | P-13, P-14, P-15 |
| K-20 | Desktop editor with live preview; "Won't publish" per photo | dropping the preview or the per-photo state | P-06 ("More" summary), P-07 (preview kept) |
| K-15 | Shop: To buy / In the cupboard, quick add, Add from a recipe | a generic list | P-10 |

## Dropped
- **P-19 (the recipe page and baking mode as one scroll, R21):** the First-Timer, the Mid-Bake Baker and the Keeper
  rejected it in rounds 1 and 2 for the same reason: it loses the separate step screen (K-2). P-01 and P-05 already
  cover its findings.
- **P-21, P-22, P-24 (D-2) and P-25, P-26, P-27, P-28 (D-3):** left with their directions when D-1 won the vote.
  Their adopted parts moved into D-1: D-2's Compare (P-23) became part of P-18, and its "Now" top fed P-08's resume
  card. D-3's "why it matched" went into P-09, and its bake count on index rows into P-08.

## Excluded findings
11 claims were removed during verification: 6 in full and 5 in part, with the rest of each partial claim kept in the
ledger.

| Reviewer ID | Claimed | Why it's out |
|---|---|---|
| MB-6 (blocker) | No way to log from baking mode | On the last step Next becomes "How did it go?" and opens the log in place; the ••• menu has "Finish and log" (`verify__bake-after-last-375.png`, `verify__bake-menu-375.png`) |
| MB-3 (part) | Baking mode shows no step ingredients | Step 1 names none; steps 2 and 4–7 show "You need" (`verify__bake-step5-375.png`) |
| MB-4 (part) | "1 of 11" disagrees with the recipe page | The recipe also numbers 11; the 12 is "Plan this bake" counting a heading (kept in F-06) |
| MB-5 | No Back key | Hidden on step 1 only, by design |
| LB-4 | Most cookbook tiles are blank | Lazy-loading in the full-page shot; live, every photo loads (`verify__grid-55-375.png`) |
| LB-6 (part) | No in-place editing | "Edit here" in the ••• menu (`verify__edit-here-375.png`) |
| LB-8 (part, blocker) | Shop can't make one list | Three recipes merged into one aisle-grouped list (`verify__shop-after-3-375.png`); the rest is F-11 |
| FT-2 (part) | A pasted list doesn't split | The walker filled the field without a paste event; a real paste splits into rows (`verify__paste-list-375.png`) |
| LF-4 | Share does nothing | The automation browser opened the OS share dialog off-page |
| LF-7 | "Be the first to bake this" vs "baked 40 times" | The profile's totals come from the stand-in server |
| LF-9 | The maker reads as a brand | The fixture's only author is the house account |

## Open questions
- **A finding that arrived after the rounds (F-22, major).** While preparing this report, the session found that
  "Add from a recipe" drops a second recipe's quantity when the ingredient is already on the list. Apple Pie and
  Æbleskiver leave "½ tsp Salt · for Apple Pie" and lose Æbleskiver's 1 tsp. The cause is in `src/lib/shopping.ts`:
  `stillNeeded` skips any name already waiting on the list. The reviewers didn't vote on it. It sits naturally inside
  P-10 (planning several bakes at once), whose merged list should add quantities that share a unit and list the rest
  per recipe.
- **Open ideas from the Provocateur.** These arrived after the last revision round, so they aren't in the plan:
  - Its first pick: tapping any step on the recipe page opens baking mode at that step. It's within the rules, costs
    one deep link per step, and puts no keep item at risk.
  - The bake as a draft from the first tap, with "Finish bake" as its only control (P-03 made braver).
  - A title-only "New".
  - An always-visible "+ week" mark on every recipe.
  - Deleting the Settings page and reaching settings through search (RULE-BREAK: R21).
  - Grams first when scaling.
  - A "Baking…" strip that shows only while a timer runs.
  - "Times not recorded · Add times" for recipes with placeholder timings.
  - A "Last August you baked…" row.
- **P-01's fallback is likely to be common.** The Provocateur points out that the test's "two lines or fewer" case is
  the shortest one. Real notes run longer, so the thumbnail fallback (the K-7 price) may be the usual result. Measure
  how often it triggers before building.
- **Compare on a phone.** The Mid-Bake Baker suggests a stacked view of just the changed lines in place of a flip card,
  since a flip card can't show two attempts at once. It's a suggestion, not a condition.
- **F-05's root cause is data.** The cheesecake's ingredients carry no section headings. P-04 handles that, but
  recipes imported with headings (the new ingredient groups) would avoid the ambiguity entirely.
- **Sign-up wasn't walked to completion.** The permission system blocked creating an account on the stand-in server,
  for the Link Follower and then for the session. Source shows sign-up doesn't touch the device's cookbook.

## How this review ran
- **Capture:** 62 screen states across 25 screens, at 375 and 1280 px, light (plus dark on 6 screens). Every
  `facts.json` was clean. Capture problems fixed first:
  - three sheet screens were added (the log sheet, publish, and the recipe's menu);
  - the stand-in server didn't answer photo import, and now does.
- **Reviewers:**
  - First-Timer and Link Follower: live walkthroughs, one after the other;
  - Mid-Bake Baker and Librarian: the screenshot set, plus 10 live checks the session ran (and 2 more for the walkers:
    a real paste, and saving from a link);
  - Keeper: every screen, sent back once to finish the screens its first reply skipped;
  - Provocateur: the verified ledger.
- **Rounds:**
  - findings: 51 raised, plus 1 found by the session;
  - verification: 21 ledger findings stood, 11 claims excluded;
  - provocations: 18 ideas, 6 of them rule-breaking, and 3 directions;
  - round 1: direction vote won by D-1, 15 / 8 / 7;
  - three checking rounds: 28 → 20 → 19 proposals.
- **Interruptions:** a usage limit cut off the Keeper's and the Provocateur's round-2 replies, and the session
  restarted between rounds 2 and 3. Both were asked to finish, and their replies are saved with a note. The Playwright
  MCP browser didn't reconnect after the restart, so the report page was checked with the Playwright library instead.
- **Files:** `BRIEF.md`, `RULES.md`, `agents.md`, `round-1/`, `ledger.md`, `provocations.md`,
  `proposals-v1..3.md`, `check-1..3/`, `page/`. Screenshots: `audit-shots/review/2026-11-30/` (not in git).
