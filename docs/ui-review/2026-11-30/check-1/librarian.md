# Librarian, checking round 1

## Verdicts

| Proposal | Verdict | My findings it addresses | What it breaks for me | Amendment that would earn my ADOPT | Score 1–5 |
|---|---|---|---|---|---|
| P-01 | ABSTAIN | none | none | none | |
| P-02 | ABSTAIN | none | none | none | |
| P-03 | ABSTAIN | none | none | none | |
| P-04 | ABSTAIN | none | none | none | |
| P-05 | ABSTAIN | none | none | none | |
| P-06 | ADOPT | LB-6 fixed, LB-7 fixed | none. Docked Save on a phone and a hidden tab bar are what I asked for. | none. Add an Undo toast after Save, because a wrong-quantity fix still has no safety net (live: no Undo after Save). | 4 |
| P-07 | AMEND | LB-6 partly | A parsed textarea at 200 recipes can silently re-parse "1 1/2 cup" or "4 apples" into a different quantity and Save it. That is the wrong-quantity case I care about. | Show the parsed amount and unit in the gutter before Save. Save changes only lines I touched. Offer Undo after Save. Keep a plain structured-row fallback. | 3 |
| P-08 | ADOPT | LB-1 fixed, LB-3 fixed, LB-15 fixed (all chapters, jump control, A–Z rail) | none. The K-13 counts and dot leaders survive. | none. Also remember sort, chapter and view across visits. | 5 |
| P-09 | ADOPT | LB-2 fixed | none | none. Live "summer" and "Aug" returned 0 results, so the gap is real. Say in the chip which dates matched. | 5 |
| P-10 | ADOPT | LB-8 fixed, LB-9 fixed, LB-10 partly | none | None required. Make the "have it" count visible in the header too, and give the cupboard a search at 20 items. | 4 |
| P-11 | ABSTAIN | none | none | none | |
| P-12 | ADOPT | none of mine directly. It touches my cookbook tiles ("Ready next day", placeholder timings left unprinted), and LB-5 stays fine. | none. It keeps the scan view honest. | none | 2 |
| P-13 | AMEND | LB-11 partly (the account entry in the avatar menu) | Hiding sign-in from the avatar menu until the third bake leaves a signed-out baker with no door to Sign in. | Keep one quiet "Sign in" row in the avatar menu. The prompt after bake 3 is an addition, not a replacement. | 2 |
| P-14 | ADOPT | LB-11 partly (moves "My published recipes" out of the avatar menu into Discover) | none | none | 3 |
| P-15 | AMEND | LB-12 fixed, LB-11 partly | Backup and Export go on a row at the top of Contents. P-08 turns Contents into a jump control, so the backup row would sit inside a control, and it is reachable only from the Cookbook, not from the avatar. | Put "Your cookbook" (storage, Last exported, Export, Import) first on the Settings page. Add an avatar-menu row "Back up your cookbook". Keep the plain-words answer in place of "Not promised". | 4 |
| P-16 | ABSTAIN | none | none | none | |
| P-17 | ADOPT | LB-13 fixed | none | none | 2 |
| P-18 | ABSTAIN | none | none | none | |
| P-19 | ABSTAIN | none | none | none | |
| P-20 | ADOPT | LB-11 fixed (one search per width), LB-14 fixed (notes as a chapter named by first line) | none | none. One search per width is a clear win. | 4 |
| P-21 | AMEND | LB-10 fixed (Shop and cupboard on one board), LB-11 partly | No tab bar. Three swipe pages hide where Discover and the 203 recipes are. "Now" as home puts the index one gesture away from where I start. | Keep a visible labelled bar with Now, Shelf, Plan. Swipe is only a shortcut. Keep Discover as its own item, not a section inside Shelf. | 3 |
| P-22 | AMEND | none | A dot grid behind a 200-row index adds noise. Amber "changed" has no meaning in the library list. | Keep the grid out of lists and the index. Use amber only on the recipe page and Bakes. | 1 |
| P-23 | ABSTAIN | none | none | none | |
| P-24 | REJECT | LB-11 not | Discover as the last section under 203 rows is about 50 screens down. Without a pinned destination it fails scenario 5 ("get around"). | Keep Discover as a visible destination. | 1 |
| P-25 | AMEND | LB-2 partly, LB-11 partly | Ask is free text with no stated limits, and the answer to "rye in summer" must not be a guess. The Ask bar also sits beside the primary action in the thumb zone and competes with it. | Ask returns a result list with the reason ("2 bakes in Aug"), never a prose answer. Keep plain search as the fallback. Dividers stay visible on every screen. | 4 |
| P-26 | AMEND | none | Ruled lines every 24px and a typewriter face on every heading hurt a dense 200-row index. | Apply the card-stock look to the recipe card only. Keep the index and Shop in plain Inter Tight on flat cream. | 1 |
| P-27 | ABSTAIN | none | none | none | |
| P-28 | REJECT | none | Wear marks in a 40px index row are illegible and invent a second encoding for a count I already read as a number. | Print the bake count as a number or "★4 · 5 bakes" in the row. | 1 |

## Directions

| Direction | Rank (1 = best) | What it gets right for my goal | What it costs me |
|---|---|---|---|
| D-1 | 1 | It fixes nearly everything I filed (LB-1, LB-2, LB-3, LB-6, LB-7, LB-8 to LB-12, LB-14, LB-15) with four visible destinations I can find. The phone index and date-aware search make "that rye loaf from the summer" a 10-second job. Planning stays in Shop. | It adds nothing new for a veteran who thinks in bakes. Shop and the cupboard remain two views. |
| D-3 | 2 | The Ask bar and the index default for a cookbook over 20 recipes answer "find three fast" better than any tab can. Four dividers stay visible. Settings as the last card makes backup findable if P-15 is amended. | A free-text Ask is a risk at 200 recipes if its answers are loose. The card-stock look (ruled lines, typewriter) works against a dense scan view. A pinned Ask bar beside the primary action takes thumb space. |
| D-2 | 3 | Plan merges Shop and the cupboard into one board, which is what I wanted for the week. Shelf, Now and Plan is a clean model for a veteran. | Dropping the tab bar and putting Discover at the foot of the Shelf hides destinations at 200 recipes. The dot grid and amber add noise to the list. The cookbook stops being home. |
