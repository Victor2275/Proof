# Provocateur: provocations

*Session check: every idea carries a label; none needed relabelling. All three directions answer every major cluster
(F-01…F-17); none leaves a blocker open (the ledger has none), so the session adds no direction of its own.*

Run 2026-11-30, --extreme. I worked from the ledger, BRIEF, RULES, formats and the CURRENT_FEATURES context, and did not open the screenshots. No blocker survived verification, so every major cluster (F-01 to F-17) gets at least one idea. Six of the 18 ideas break a rule: X-4, X-8, X-13, X-15, X-17 and X-18.

| ID | Answers | Idea | Why it might be right | Label |
|---|---|---|---|---|
| X-1 | F-01, F-02, F-20 | **The recipe page opens on a "bake card", not on the photo.** On a phone the first screen has a 56 px thumbnail beside the title and, below it, "Last time" as three printed lines: *What I changed / What happened / Next time*. Under those sit one Start cooking button and the oven temperature. The photo goes below, full width, as plate 1. | The phone baker asks "what did I do last time and what's the oven?" far more often than "what does it look like?". Both Keeper items press the same way: K-1 gets more prominent and K-7 only gets shorter. | WITHIN RULES |
| X-2 | F-02, F-04 | **Last time's changes are written on the recipe itself, in pencil.** A bake's "What I changed" prints in the margin next to the line it touched, for example "hydration 72%, was 75%" beside the flour line. The recipe page becomes the diff of the last bake, and Bakes rows show the same delta chip ("−3% water, ★3 → ★4"). | "What did I change?" gets answered where the baker is looking, not in a card they must find. It also gives the Journal the "progress from the attempt before" that F-04 says is missing. | WITHIN RULES |
| X-3 | F-03, F-04 | **A bake is born when you press Start cooking, and the log is just that bake's page.** There is no "Log a bake" sheet and no "Done" / "Log this bake" pair. The bake starts as a draft, notes autosave, and a swipe-down leaves it saved. Finishing is one verb: "Finish bake", with stars. Photos come after the words, not before. | The two-finish ambiguity disappears because there is only one thing to finish. Every cook session leaves a trace, even an abandoned one, which strengthens R1. | WITHIN RULES |
| X-4 | F-07, F-08 | **One writing surface replaces both editors.** A recipe is typed as a page, with a title line, then lines. The app marks each line live in a gutter: amount / unit / ingredient, or "step 3". Enter only makes a new line and never submits. A line starting with "—" is a heading, which fits the new ingredient headings. Import, headnote, photos and details fold below Save. The surface is one textarea in a sheet, so it works on a phone. | This removes the form that ate the First-Timer's banana bread. It also removes the split between the Amount/Unit rows and the "Edit here" textarea, because both become the same object. | RULE-BREAK: R25 — one textarea whose lines are parsed and tagged in a gutter is close to the removed markdown editor. The break buys a single ingredient model and an Enter key that cannot submit. |
| X-5 | F-09, F-19 | **Delete the phone grid.** The cookbook is an index, 10 to 12 lines a screen: title, a half-line of what you last wrote, a 40 px thumbnail and stars. Search is pinned. "Pick up where you left off" is one ribbon row, not a block. A cookbook of one recipe shows just the recipe, with no chapters, Sort or Filter. | 203 recipes at four a screen is about 50 screens. A printed index is how a cookbook is actually found. Titles stop clamping and recipes appear on the first screen. | WITHIN RULES |
| X-6 | F-10, F-04 | **Search understands "when".** "rye summer" turns into a date chip (Jun–Aug) plus a text match. Results group by month of last bake. Below them, a year strip shows each month as a mark per bake. | The Librarian's "that rye loaf from the summer" becomes answerable, and the same strip gives Bakes a calendar view. | WITHIN RULES |
| X-7 | F-11 | **Shop becomes a plan.** A tile's long-press, or a checkbox on every recipe row, adds it to "This weekend's bakes". The list merges them at once. Cupboard coverage prints on top ("You have 9 of 17") and covered lines stay in the list, struck through, in sage. Odd lines are repaired: "4 apples", "butter, for greasing". | The merged list already works. The failures are one-recipe-per-trip and the silent cupboard, and both disappear when planning is a selection and not a picker that closes. | WITHIN RULES |
| X-8 | F-04, F-02 | **Let the page wear.** A recipe's plate gets a flat ink thumbprint, a butter corner and a grease-spot mark for each bake, up to five, and the corner folds at 10 bakes. The bake count is read at a glance from the cookbook list, not from a chart. This is the one people will laugh at first. Nobody says "my recipe is stained" in a design review, but every baker already knows what a stained page means. | The real data is the bake count, so nothing is invented (R11 holds). It shows progress and attachment without a sparkline, and it keeps the bake log the main character on the cookbook screen. | RULE-BREAK: R16 — flat-fill marks are texture, not depth, which the "paper is flat" rule never imagined. The break buys wear as information. |
| X-9 | F-06, F-02 | **Baking-mode steps hold margin notes from last time.** Notes attach to a step number. Step 1, "Preheat oven", can say "last time oven ran 10° hot", so the 1,000 px of empty paper carries pencil. Step count becomes large serif, "5 / 11". | The emptiness is real space for the note nobody can find mid-bake. It is the pencil colour doing its one job. | WITHIN RULES |
| X-10 | F-05 | **An ingredient is spent by exactly one step.** Each ingredient line is assigned to the step that uses it, by the new headings and by the editor's "goes in step __". A step's "You need" shows only unspent lines. The second sugar line appears at step 5, and the crust sugar stayed in step 2. | Today the matcher guesses by name. Assignment makes the guess unnecessary, and a baker can't add 2 tbsp and 1 cup of the same sugar by accident. | WITHIN RULES |
| X-11 | F-13, F-21 | **Facts line says "Ready the next day".** Total time is derived from the method, including waits ("overnight or at least 6 hours"). The line becomes "40 min hands-on · 7 h waiting". Plan this bake draws the waiting as a plain bar, and an assumed time prints as a dashed outline, not as a figure. | Prep and cook omit the chilling that decides when you can serve. Draw only what the data supports: show the wait as a range, never a single made-up number. | WITHIN RULES |
| X-12 | F-12, F-14, F-01 | **Saving a shared recipe doesn't navigate.** The page stays, the ribbon drops in, a toast says "On your shelf" with Undo, and the button becomes "Saved". Below the method is a shelf, "More from @proof", plus "Similar bakes". The back button names where the link came from, or "Home". | The page is already the user's page. Navigating hides the success, and the dead end loses a stranger who just said yes. | WITHIN RULES |
| X-13 | F-15, F-17 | **Delete the sign-up screen.** The account is offered once, at the moment of value: after the third bake, "3 bakes on this phone only. Keep a copy elsewhere?", with one field (email), a magic link, and the handle asked on first publish. Publish for a signed-out baker opens the same one-field sheet. | Four fields for a thing nobody has been told the use of is a wall. Showing the account when it has something to protect answers LF-6 directly. | RULE-BREAK: R26 — a persuasive moment moves out of the landing page into the app. It buys a pitch that arrives when the baker has something to lose. |
| X-14 | F-17 | **Delete Settings as a page.** Each setting lives where it acts. Units sit on the recipe's servings stepper (cups ↔ grams, remembered). Handwriting sits in the log. Haptics sit in baking mode's ••• menu. Storage, export and import sit in the cookbook header's "Stored on this device" line. The avatar sheet keeps only account, published and help. | Seven switches mid-page are a drawer for things people never visit. This also adds the units setting that doesn't exist. | WITHIN RULES |
| X-15 | F-04, F-09, F-17 | **Merge Cookbook and Bakes into one place.** Phone tabs: Book (recipes), Shop, Discover. A recipe row has a "Notebook" toggle that flips the whole list from recipes to bakes. Compare is the header: pick any two rows from either mode. Loose notes become a chapter, "Scraps", first in Contents. | Two destinations that point at the same objects make the baker choose a view before a question. A segmented control inside one place is a cheaper choice. | RULE-BREAK: R21 — three destinations replace four. It buys one shelf where a recipe and its history are the same row. |
| X-16 | F-16 | **Scaling snaps to a measuring spoon, or to the thing you have.** "1.08 cup" prints "1 cup + 1 tbsp". The stepper also offers "I have 2 eggs" and "my pan is 9 inch", and scales from that. | The baker's real question is "what do I have", not "what is ×1.35". | WITHIN RULES |
| X-17 | F-09, F-17 | **Remove the tab bar on the phone and put a thumb index on the right edge.** The edge carries cut-out tabs like a dictionary: A–Z, then four tabs Book, Bakes, Shop, Discover. Dragging down the edge scrubs the list. The bottom of the screen belongs to the primary action. | The tab bar is the thing that cut off "Last time" in F-01, and the Contents is already a letter rail. | RULE-BREAK: R21 — no bottom tab bar. It buys the bottom 56 px back for content and one thumb action. |
| X-18 | F-01, F-06, F-03 | **The recipe page and baking mode are one scroll.** The recipe page is baking mode in reading position. Ingredients are card 0, then each step is a large-type card, with Last time as the opening card. "Start cooking" just docks the Next button and hides what's above. Log is the final card. | The first screen can't hide Start cooking if the page's whole job is to cook. Two screens with two step counts (11 vs 12) become one. | RULE-BREAK: R21 — recipe pages gain baking mode's chromeless layout, and the "no chrome in baking mode only" distinction goes. It buys one step count and one place to be. |

## Directions

### D-X1: The Same Book, Shorter Path
- **In one sentence:** the current printed-cookbook look is kept exactly and the structure underneath is changed so the baker reaches the answer sooner.
- **Reference world:** a well-indexed paperback cookbook with a bookmark ribbon and a pencil in the margin. The interface fits users who already trust the paper look (K-8).
- **Navigation:**
  - **Phone:** four tabs kept (Cookbook, Bakes, Shop, Discover). The cookbook gets a pinned search and a right-edge letter rail. The recipe page opens on its bake card.
  - **Desktop:** the slim top bar with one search only (the page's search is removed, F-17). Recipe page keeps two panes, with last time's pencil pinned in the side pane.
  - Settings dissolves into where things act (X-14). Loose notes become the "Scraps" chapter.
- **Look:**
  - **Palette:** unchanged: paper `#FBF7F0`, ink in three weights, paprika for the primary action and stars, sage, butter, pencil, ochre.
  - **Type:** unchanged: Fraunces, Source Serif 4, Inter Tight.
  - **Materials:** flat paper, hairlines, 16 px sheet corners.
  - **Density:** about 10 index lines on the cookbook's first phone screen, thumbnails of 40 px, and a 56 px thumbnail in the recipe top.
- **Each owner's screens:**
  - **First-Timer:** New recipe becomes one writing page (X-4). Empty cookbook is kept (K-9). Account is offered at the third bake (X-13).
  - **Link Follower:** shared page saves in place, ends with a shelf, and is cut to the cooking facts on the first screen (X-12, X-11).
  - **Mid-Bake Baker:** bake card on top (X-1, X-2), one-finish bake that autosaves (X-3), step-anchored margin notes (X-9) and spent-by-one-step ingredients (X-10). The Journal rows get a delta chip.
  - **Librarian:** index list, date-aware search (X-5, X-6), plan board in Shop (X-7), units on the stepper, and no Settings page.
- **Answers:**
  - F-01, F-02, F-20: the bake card with a 56 px photo; dark gets an outlined Last time card.
  - F-03: X-3.
  - F-04: delta chips plus the calendar strip, with photo bakes numbered.
  - F-05 and F-06: X-10 and X-9.
  - F-07 and F-08: X-4.
  - F-09 and F-19: X-5.
  - F-10: X-6.
  - F-11: X-7.
  - F-12 and F-14: X-12.
  - F-13 and F-21: X-11.
  - F-15: X-13.
  - F-16: X-16.
  - F-17: X-14.
  - F-18: the return pill becomes a docked "Baking: cheesecake, step 5" strip that can be tapped.
  - No blocker is open, because the ledger has none.
- **Breaks:** RULE-BREAK: R25 (X-4), R26 (X-13).
- **What it gives up:**
  - K-7 loses the photo-led page top on a phone, so the photo is smaller.
  - K-13's grid is gone on a phone.
  - K-6's Done/Log pair collapses.
  - K-19 is mostly kept.

### D-X2: The Lab Notebook
- **In one sentence:** the baker's own log becomes the home screen and the cookbook is a shelf behind it. The product's point (get better each bake) is the first thing seen.
- **Reference world:** a ruled lab notebook and a baker's bench book, with a tab for each experiment and a pencil in the gutter. It fits the veteran who asks "what did I change?" more than "what shall I cook?".
- **Navigation:**
  - **Phone:** no tab bar. Three pages in a swipe row, **Shelf ← Now → Plan**. Now is home and shows the active bake or "Next bake" with the last bake's diff. A bottom-left Shelf and bottom-right Plan are dots under the thumb.
  - **Discover** moves into Shelf as "Other shelves". The thumb index (X-17) scrubs the Shelf.
  - **Desktop:** three permanent columns, Shelf | Recipe | Notebook margin. Search is one field above the Shelf.
- **Look:**
  - **Palette:**
    - paper is cooler and greyer than now, `#F4F2EC`, with a faint dot grid at 8 px in the hairline colour
    - graphite ink as text
    - one highlighter amber `#E6B93A` that means "changed since the last bake"
    - sage for have-it and done
    - paprika kept for the single primary action and stars
    - dark: charcoal with a chalk-white dot grid
  - **Type:** Source Serif 4 for the baker's words. Inter Tight tabular for every number, which becomes the hero (hydration, temperature, stars, bake number), set large. Fraunces for recipe titles only.
  - **Materials:** a dot grid, tab-cut page edges and a round coloured "bake" dot per attempt. No stains, no gradients.
  - **Density:** tighter than now, because the content is numbers and words, not photos. Photos are 1:1 thumbnails, and the full photo opens on tap.
- **Each owner's screens:**
  - **First-Timer:** the first open is Now with one big "Write your first recipe" and the starter recipes. Writing is the single page of X-4.
  - **Link Follower:** the shared page is the same recipe page in Notebook form, with a "Make it, then log it" ending. Saving drops it into the Shelf and says so.
  - **Mid-Bake Baker:** home. Now shows last time's three-line diff and Start. Baking mode steps carry the pencil. Finishing adds a bake dot. Compare is a pair of side-by-side bake columns, not a mode.
  - **Librarian:** Shelf is the index list with date-aware search; Plan holds Shop and the cupboard as one board. Settings dissolve into their places.
- **Answers:**
  - F-01, F-02, F-20: Now shows Last time and Start first, and the amber marks what changed.
  - F-03: autosaving bake page (X-3).
  - F-04: this is the direction's centre, with the diff on every row and numbered photo bakes.
  - F-05 and F-06: X-10 and X-9.
  - F-07 and F-08: X-4.
  - F-09 and F-19: Shelf index.
  - F-10: calendar search.
  - F-11: Plan is one board.
  - F-12 and F-14: save-in-place shelf.
  - F-13 and F-21: waits drawn on the Plan.
  - F-15: account at the third bake.
  - F-16: snapped scaling.
  - F-17: no Settings page, one search.
  - No blocker open.
- **Breaks:** R21 (no tab bar, no four destinations), R14 (amber added as a colour meaning "changed"), R17 (numerals set large, with a dot grid replacing "paper" feel), R26 (X-13). This direction also drops R16's "paper" feel, since the dot grid is a texture.
- **What it gives up:**
  - K-5 and K-8 are altered, because the cookbook is no longer the main page.
  - K-11's four labelled destinations are lost.
  - K-13's Contents becomes the index.
  - K-7's photo-led recipe page.
  - K-19's landing line is kept.
  - K-1 and K-2 are kept and strengthened.

### D-X3: The Card Box
- **In one sentence:** the app is a recipe-card box on a counter, not a book. Each recipe is a 4×6 card, its back is its bake log, and you can ask the box a question.
- **Reference world:** a tin recipe box with dividers, a grandmother's stained cards and a rubber stamp. It borrows from a printed object nobody photographs and everybody trusts. It fits a baker with floury hands, because a card is a single flat thing that can be propped against the flour tin.
- **Navigation:**
  - **Phone:**
    - one screen, the box, with a deck you scroll through like cards. Dividers across the top are Cookbook, Bakes, Shop and Discover.
    - A pinned **Ask** bar sits at the bottom with the primary action. It takes plain questions ("what did I change last time on the cheesecake", "rye in summer"), answered from local data only.
    - There is no tab bar and no top bar.
    - Flip a card (tap its corner) to see the bake log on its back.
  - **Desktop:** the box lies open. Dividers sit along the top edge, the card is large in the middle, the back of the card sits as a second card to its right, and Ask is a centred bar.
- **Look:**
  - **Palette roles:**
    - counter is warm grey `#D9D3C7`
    - card stock is cream `#FFFBEF`
    - text is blue-black ink `#1F2A44`
    - red rubber-stamp `#B5391F` for the primary action and stars
    - faded pencil blue for margin notes
    - sage for have-it
    - dark: the counter becomes slate `#1E1B18` and the cards stay cream, dimmed. Cards are the only light thing.
  - **Type roles:**
    - a typewriter-flavoured slab for card headings and bake numbers (for example Special Elite or Courier Prime, self-hosted)
    - Source Serif 4 for the method
    - Inter Tight for controls and figures
    - Caveat is promoted from optional to the default for the back of the card
  - **Materials:** index cards with a ruled line every 24 px, a printed red top rule, a punched corner, and a flat stamp for "Best". Corner wear marks count bakes (X-8). No shadows beyond the existing small lift.
  - **Density:** low and large: one card at a time on a phone, with the whole front readable at arm's length.
- **Each owner's screens:**
  - **First-Timer:** the box is empty and has one blank card with a cursor, "Write on this card". Typing is the single writing page (X-4). Paste and photograph are two stamps on the card.
  - **Link Follower:** a shared link arrives as a card on the counter, "from @proof". The Save stamp files it into the box in place, and the box shows "More from @proof" as the next cards.
  - **Mid-Bake Baker:** the card front is the bake card (X-1), with a long first line for the oven temperature and the Start stamp. The back holds Last time, the diff and the log, written in handwriting. Baking mode is the card at full size, one step per card.
  - **Librarian:** dividers replace Contents. Ask replaces search, and a plain search works as well. Shop is a card, "This weekend", holding the merged list. Settings are one card at the back of the box.
- **Answers:**
  - F-01 and F-02: front of the card is cooking, back is last time.
  - F-03: writing the back of the card has no sheet and no Done.
  - F-04: backs stack in order, each with its delta.
  - F-05 and F-06: X-10, with step cards carrying pencil.
  - F-07 and F-08: X-4.
  - F-09 and F-19: a deck of one card per screen is slower to scan, so the index view stays as a divider. 203 recipes are reached by Ask or the letter divider.
  - F-10: Ask handles "when".
  - F-11: the weekend card.
  - F-12 and F-14: save-in-place and next cards.
  - F-13 and F-21: the waiting time sits as a line on the card.
  - F-15: Ask never needs an account, and the account is the last card in the box.
  - F-16: snapped scaling.
  - F-17: one settings card.
  - No blocker open.
- **Breaks:** R21 (no tab bar or top bar), R17 (a typewriter face added and Caveat promoted), R14 (a stamp red is added as a rubber-stamp motif), R19 (Ask is a free-text control and not a button or tab), R16 (a ruled line and wear marks are texture), R8 (dark counter with light cards).
- **What it gives up:**
  - K-8's "the same book at night".
  - K-11 (four destinations).
  - K-13 (Contents with dot leaders, though the index survives).
  - K-7 (the page-like top).
  - K-3's journal rows (moved to the backs).
  - K-12 is kept and extended.
  - K-1, K-2, K-9 and K-17 are kept.
  - The risk is the deck: it makes scanning 203 recipes slower, so the index divider must be the default view for returning bakers.

**Contrast between the three:**
- D-X1 changes the route and none of the look.
- D-X2 changes what comes first, so the log leads and the numbers are the hero.
- D-X3 changes the object, a card box with questions asked of it.
- If only one survives, I would keep X-1/X-2 from D-X1 inside whichever shell the owner picks. They answer F-01 and F-02 in every direction and cost the least.
