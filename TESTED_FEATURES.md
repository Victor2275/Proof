# Proof: Tested Features Tracker

This is a 1-to-1 mirror of CURRENT_FEATURES.md. Use checkboxes to track manual testing status.

## 1. Core Recipe Management
- [ ] **Structured Schema (on the device)**: Recipes stored in IndexedDB with all required fields; an ingredient with no amount stores none.
- [ ] **Fuzzy Search & Filtering**: Typo-tolerant search on dashboard.
- [ ] **Nested Sub-Recipe Drawers**: Linking recipes to instruction steps.
- [ ] **Compact & Grid Views**: Dashboard view toggle.
- [ ] **Recipe Folders**: Organizing recipes into named folders.
- [ ] **Sub-recipe Instruction Links**: Inline drawer for linked recipes.

## 2. "The Kitchen Lab" (Active Baking Mode)
Rebuilt in the UI overhaul, Phase 3: see section 18.
- [ ] **Voice Commands**: Next, Back, Read, Ingredients, Start timer, Quiet, Show all, Up/Down, Help, Finish, Close.
- [ ] **Wave-to-Advance**: motion detection via the front camera, switched on from ⋯.
- [ ] **Swipe Gestures**: swipe left for Next, right for Back.
- [ ] **Real-Time Timers**: timers run offline and survive a reload; signed in, they sync between the same account's devices.
- [ ] **Haptics**: tactile feedback on timer and step events (Android build).
- [ ] **Wake Lock**: the screen stays on during baking.
- [ ] **Audio & Notifications**: a finished timer is spoken and notified.
- [ ] **Reverse Bake Scheduler**: backward time calculation from a target eating time.
- [ ] **Bluetooth Scale Integration**: weight and target appear once connected; the step advances at the target.
- [ ] **Voice Dictation in Bake Log**: speech-to-text for "What happened".

## 3. Bake Logs & Learning
The bake log lives on its recipe: see section 18.
- [ ] **Custom Image Tags**: labels on bake photographs, shown under each picture.
- [ ] **Before & After Photo Comparison**: two photographs side by side; "Then and now" slider between first and latest bakes.
- [ ] **Personal Bests**: one per recipe, stamped.

## 4. Data Insights, AI, and Utilities
- [ ] **AI Recipe Extraction**: URL → structured recipe via Gemini.
- [ ] **AI Recipe Restructuring**: Raw text → structured recipe with diff preview.
- [ ] **AI Ingredient Substitutions**: suggestions on opening; any substitute shows the recipe adjusted, as a preview (section 30).
- [ ] **The model chain**: an AI feature still answers when the first model in `MODELS` is out of quota, overloaded or too slow; a bad request fails at once rather than trying every model.
- [ ] **The cupboard**: a thing in the cupboard marks the recipe's ingredient "have it"; see section 21 for the page.
- [ ] **Barcode Scanning**: UPC scan to add a thing to the cupboard.
- [ ] **The shopping list**: a recipe's missing ingredients go onto Shop → To buy; see section 21.
- [ ] **Baking Analytics**: gone; Bakes opens on its summary line instead (section 19).
- [ ] **Nightly DB Backup (cron)**: JSON backup of MongoDB data.
- [ ] **Orphaned Image Cleanup**: Cloudinary cleanup via Admin API.
- [ ] **Offline PWA Engine**: app shell and fonts cached; with the network off the cookbook still opens, edits and saves.

## 5. Sub-Resources & Media
- [ ] **Bake Logs**: Attach logs with photos and notes to recipes.
- [ ] **Bake logs grid**: notes on hover, one click opens the make, attempts numbered from the oldest, personal best marked in text as well as an icon.
- [ ] **Photographs on the device**: a photo added in the editor or a bake log is stored on the device and still shows offline.
- [ ] **PDF / Recipe Card Export**: jspdf + html2canvas print output.
- [ ] **Shareable cards**: see section 20.
- [ ] **Card provenance**: no fabricated timing; labelled phase keys where proved, one key per step for a short generic recipe, phase keys past sixteen steps.
- [ ] **Card resolution**: a card exported from a phone is still 1080 (2160 at 2×), not the size of the preview.
- [ ] **Log slide**: appears only when the bake or recipe actually has notes.
- [ ] **QR Code Deep-links**: qrcode.react for recipe sharing.

## 6. Security & Auth
- [ ] **No PIN**: nothing asks for a PIN; saving a recipe, bake, note or pantry item needs no account.
- [ ] **Crypto-Random Session Tokens**: sessions survive a server restart; the `sessions` collection holds hashes, not tokens.
- [ ] **Rate Limiting**: sign-in and AI routes throttle repeated attempts from one caller, not from everyone at once.

## 2a. Dashboard (Phase 2 — hero surface)
Rebuilt as the cookbook home: see section 19.
- [ ] **Duration parsing**: bare-minutes and unit-annotated/bracketed prepTime+cookTime sum correctly.
- [ ] **Running bake**: the resume card and the timer pill reflect the same running bake; it resumes at the correct step after closing the tab.

## 2b. Application shell (Phase 2)
- [ ] **Shell**: replaced in the UI overhaul — see section 17.
- [ ] **Status bars retheme**: the offline and stale bars read in both themes.

## 2c. Photo plates (Phase 2a)
- [ ] **Bake history by recipe (Phase 5)**: one row per recipe, oldest bake on the left, counting attempts not photographs.
- [ ] **Bake history by date**: every bake newest-first, cut into months.
- [ ] **Bake history empty state**: unlit plates rather than an illustration of absence.
- [ ] **Gallery grid**: photographs lead, names read underneath, two up at 390px and three or four on a desktop.
- [ ] **Hover**: the detail panel slides up, the border lights, and nothing resizes or shifts.
- [ ] **Provenance**: a recipe with real phases shows a step row; a generic one shows bake type and ingredient count instead. No tile claims 50 MIN.
- [ ] **Show more**: paging loads the next 48, and resets when you search or pick a bank.
- [ ] **Plates**: every recipe shows its photograph; tiles keep their geometry where one is missing.
- [ ] **Dead or absent image**: falls back to an unlit plate, never a broken-image glyph.
- [ ] **Scroll performance**: photographs load as rows come into view, not all at once.
- [ ] **Step keys**: a three-phase recipe still reads as keys, not as wide empty boxes.

## 3a. Recipe Viewer (Phase 3)
Replaced by the printed-cookbook recipe page: see section 18.
- [ ] **Missing recipe**: `/recipe/<unknown id>` shows the 404 panel with Back to the cookbook.
- [ ] **Long units**: a unit like "tablespoon heaped" stays inside the quantity column at 375px and does not overlap the name.

## 6a. Recipe Editor and Notes (Phase 6)
The editor was rebuilt in the UI overhaul, Phase 6: see section 21.
- [ ] **Shared `Sheet` primitive**: Tab stays inside an open sheet, Escape closes it, focus returns to the control that opened it, and the page behind does not scroll.
- [ ] **Sheet stacking**: a sheet opened over another sheet — Escape closes only the top one, and the page stays locked until both are shut.
- [ ] **`TextArea` and `Select`**: multi-line fields and the difficulty picker match `Field`'s outline, focus signal and error wiring.
- [ ] **Field-by-field AI review**: only changed fields are drawn; each can be kept or rejected alone; applying takes exactly what was kept.
- [ ] **AI review with nothing to say**: a model that proposes no change says so rather than showing an empty diff.
- [ ] **Prep and cook times survive a save**: open a recipe storing `"20 mins"`, confirm the field reads 20, save without touching it, and confirm the value is still there.
- [ ] **Retyped times normalise**: typing 45 into prep time and saving stores `"45"`, not `"45 mins"`.
- [ ] **Sub-recipe link search**: the sheet searches rather than listing all 203 recipes, and caps the list.
- [ ] **Step reordering carries its links**: move a step with a linked sub-recipe and confirm the link moved with it.
- [ ] **Notes without the markdown editor**: a note is a title field and a textarea, with no toolbar or split pane.
- [ ] **Notes on a phone**: All notes opens the list as a bottom sheet, and switching notes works at 390px.
- [ ] **Notes save state**: the Save control appears only when there is something to save, and reads "Saved" otherwise.
- [ ] **Notes save failure**: with storage blocked, the typed text stays on screen and the error names the recovery.

## 6b. The selected make, and the viewer's overlays
Rebuilt as the bake sheet: see section 18.
- [ ] **QR code**: readable in dark mode — the code keeps its white surround.
- [ ] **Stacked sheets announce separately**: with the log sheet open over a bake, each dialog carries its own name.

## 7a. Analytics, Settings, Landing, 404 (Phase 7)
- [ ] **Settings**: see section 21.
- [ ] **Theme**: exactly one of Light/Dark/System is chosen; picking System forgets the stored preference and follows the device.
- [ ] **Backup without the owner**: Server backup is not offered to anyone but the owner account.
- [ ] **Library meter**: 3 of 203 lights one cell, not zero, and shows no orange at the top.
- [ ] **Landing**: see section 20.
- [ ] **Landing has no app chrome**: no top bar, no tab bar, at every width.
- [ ] **Landing CTA**: "Open my cookbook" enters the app and the landing page does not reappear on the next visit.
- [ ] **404**: see section 21.

## 7b. Mobile targets and the last alerts
- [ ] **375px sweep**: no horizontal scroll on the editor, notes, analytics, settings, landing or 404.
- [ ] **Thumb targets**: the editor's row controls, Add row / Add step, the notes controls and every sheet's close control are all 44px.
- [ ] **Known exception**: the × inside a tag chip is smaller by design; confirm it is still hittable.
- [ ] **Mobile ingredient row**: two lines per ingredient, with units like "clove crushed" and "juice of 1" fully visible at 375px.
- [ ] **Desktop ingredient row**: still one line — grip, quantity, unit, name, delete.
- [ ] **Copy confirmations**: copying a link or a grocery list shows a status strip that clears itself, with no browser alert.

## 8. Finish (Phase 8)
- [ ] **Reduced motion**: with the OS setting on, pages do not slide, sheets and the recipe drawer do not spring.
- [ ] **Visual baselines**: `npm run test:visual` passes on a clean checkout; `npm run test:visual:update` regenerates.
- [ ] **375px floor**: no horizontal scroll on any of the ten routes.
- [ ] **Safe areas on a real Android device**: the tab bar, the toast and the notice bars clear the gesture bar; the recipe drawer's last row is not under it. *(Only simulated so far.)*
- [ ] **Signal control contrast**: "Start recipe" is legible at arm's length in both themes.
- [ ] **App icon and share image**: the browser tab, an installed PWA and a rebuilt APK's launcher icon all show the ink book with the paprika ribbon; the APK's splash is the same mark on paper, or on charcoal in dark mode. `public/og.png` shows the mark, "Proof" and its one line.
- [ ] **Offline fonts**: load with the network off and confirm no request to fonts.googleapis.com and no fallback typeface.
- [ ] **PWA splash**: a cold start shows black, not a white flash.
- [ ] **Baking Mode reports in the panel**: force a scale failure and a bake-log failure; both appear as a bar under the head, neither is a browser dialog, and typed notes survive.
- [ ] **Finish by voice**: say "finish" and confirm the panel asks rather than the browser.

## 9. Public launch — Phase 0 UI audit
- [ ] **Bread phases**: Arepa pelua opens baking mode on COOK, not LEVAIN; Challah reads Mix → Bulk → Bake.
- [ ] **Template descriptions**: Danish Rye Bread's page shows no "A delicious Side dish." line; the three real descriptions still show.
- [ ] **Baker's %**: on Danish Rye Bread it says the flour needs to be weighed and shows no percentages; on a recipe weighed in grams it shows them.
- [ ] **This step needs**: Danish Rye step 1 lists Rye Grain and Water only; "Allow the bread to cool" lists nothing.
- [ ] **Scale target**: with a scale connected, a step with any un-weighed ingredient shows no target.
- [ ] **Reverse schedule**: Arepa's schedule marks steps without a stated time as assumed and explains it above the list.
- [ ] **Now Baking total**: a running bake of a placeholder-timed recipe shows dashes, not 50 MIN.
- [ ] **Tablet width**: at 768–1023px the top bar fits its wordmark, four destinations, New and the avatar on one line with no sideways scroll.
- [ ] **Recipe Viewer at 768 and 1024**: ingredients read in one column above the method, names on one line; at 1280 they sit side by side.
- [ ] **Cookbook header**: at 768 and 1024 the search sits full width under the title with Inspire Me beside it; at 1280 they share the title's row; nothing scrolls sideways.
- [ ] **Sub on a touch tablet**: the ingredient Sub control is visible without hovering.
- [ ] **Phone browser top**: every page's headline has space above it, not flush to the top edge.
- [ ] **AI substitutions**: a skeleton while waiting; a sentence if nothing comes back; Try again after a failure; Escape closes.
- [ ] **Sub-recipe drawer**: rises from the bottom, shows a skeleton then the recipe; with the server down it says so and offers Try again.
- [ ] **Baking Mode sheets**: Ingredients, Log bake and Voice commands open as sheets; Escape closes the sheet without leaving Baking Mode; the arrow keys do not change the step while one is open.
- [ ] **Barcode scanner**: the camera view opens in a sheet and closes on Escape.
- [ ] **Timer prompt and timers sheet**: the prompt shows the duration as plain figures; the timers sheet shows each timer on butter, a minus sign past zero, and named Pause and Remove buttons.
- [ ] **Recipe Viewer menus**: Share and Start recipe open menus that close on Escape or a click outside and walk with the arrow keys; on a phone, ⋮ opens More actions with share, favorite and edit.
- [ ] **Reverse scheduler**: drawn as a panel with a timetable; the default target reads 09:00 tomorrow in local time.
- [ ] **No "Loading" text**: navigating to a new screen and opening the card exporter show skeletons.
- [ ] **Red means now**: on a recipe, the timer chips in the method are outlined, not red; only the Start key is red.
- [ ] **New Recipe key**: lit on the cookbook with nothing baking; unlit on every other screen, and unlit on the cookbook while a bake runs.
- [ ] **Now Baking**: the panel's border, lamp and running key are red; the total and Resume are not.
- [ ] **Faults**: an error (e.g. Analytics with the server down) reads in the amber fault colour in both themes, legible in light.
- [ ] **Offline bar in light theme**: legible amber-brown, not pale orange.
- [ ] **Delete**: the editor's Delete shows a dark red rule with an ink legend; it fills on hover.
- [ ] **AI substitutions**: no purple; the generate control is the standard primary key.
- [ ] **Audit snapshot**: `npm run audit:snapshot` writes the live library to `e2e/audit/.data/` and reports the record counts.
- [ ] **Audit matrix**: `npm run audit:ui` shoots every cell into `audit-shots/`; a stopped run continues with `AUDIT_RESUME=1`.
- [ ] **Audit report**: `npm run audit:report` writes `audit-shots/report.md` and a contact sheet per surface and theme.
- [ ] **Separate from the baselines**: `npm run test:visual` does not pick up the audit specs.
- [ ] **Overhaul review set**: `npm run audit:overhaul` writes a fold shot, a full-page shot and a text file per screen into `audit-shots/overhaul/before/`; the desktop page shots run past 800px where the page does.
- [ ] **Overhaul label**: `OVERHAUL_LABEL=after npm run audit:overhaul` writes into `audit-shots/overhaul/after/` and leaves `before/` untouched.
- [ ] **Overhaul set separate from the baselines**: `npm run test:visual` does not pick up `e2e/overhaul/`.
- [ ] **/ui-review stops on a stale DESIGN.md**: with DESIGN.md still describing the Step Row design, `/ui-review` stops at preflight and says to rewrite it.
- [ ] **Review capture**: `REVIEW_LABEL=x npm run review:capture` writes `fold.png`, `page.png`, `text.txt` and `facts.json` per screen into `audit-shots/review/x/`, each named `<owner>__<screen>__<theme>__<width>`.
- [ ] **Capture facts**: a screen that calls an endpoint the stand-in doesn't know lists it under `unmocked` in its `facts.json`.
- [ ] **Review server**: `npm run review:api` answers `/api/published`, `/api/published/index`, a shared slug, profiles, sign-up and URL import on port 3001, and prints `UNMOCKED …` for anything else. It refuses to start, and says why, if the port is taken.
- [ ] **Review server tests**: `npm run test:review` passes.
- [ ] **Regular device for live checks**: after `npm run review:seed`, running `.claude/skills/ui-review/scripts/reset-regular.js` in the MCP browser opens the cookbook with the live library. `reset-empty.js` leaves a stranger's device that lands on `/welcome`.
- [ ] **Newcomers kept new**: the First-Timer and Link Follower agents have only `Read` and browser tools, and their round-1 task does not include `RULES.md`.
- [ ] **Three checking rounds**: a run leaves `proposals-v1..3.md` and `check-1..3/` in its run folder, and every rule-breaking proposal sits under "Needs your ruling" in `REPORT.md`, never in the plan.
- [ ] **Report page**: a run ends with a published page linked at the top of `REPORT.md`, with a diagram of the run's stages and counts, a chart of verified findings by screen and severity, the strangers' walks with confusion scores, before/after pairs (each frame captioned "Screenshot" or "Mock"), a verdict heatmap and the keep list. It has no sideways scroll at 375px.
- [ ] **AI Checker**: every mode launches `ui-review-ai-checker` once in round 1 and never messages it again; its verified tells land in `ai-tells.md`, and `REPORT.md` and the page each have an "AI tells" section with a verdict, the tells by strength with fixes, and the hand-made list.
- [ ] **Prototype**: the report page opens on a device frame showing `app.html`. Every changed screen is reachable by tapping, not by typing an address, and scrolls to the bottom. Unbuilt controls say "Not built in this mock". Before shows today's page shot, Show changes adds numbered pins, Phone / Desktop resizes the frame, and each Try it button lands on its screen.
- [ ] **--ai_check**: `/ui-review --ai_check` launches only the AI Checker. Its report marks every flag A1–A36 as found, not found or can't tell, and the page shows the verdict, the checklist grid, ranked fixes and the tells, with no prototype. `--ai_check --light` stops and asks which one.
- [ ] **--light**: `/ui-review --light` launches only the First-Timer, the Librarian, the Keeper and the AI Checker, runs one checking round, and its report lists small fixes (all cost S) and major flaws (no fix proposed).
- [ ] **--extreme**: `/ui-review --extreme` gets two or three directions from the Provocateur, picks one by the round-1 vote, keeps rule-breaking proposals in the plan with their labels, and adds a direction sheet and a navigation map to the page.
- [ ] **Both flags**: `/ui-review --light --extreme` stops and asks which one.
- [ ] **Playwright check**: with no `playwright` MCP server configured, `/ui-review` adds one and stops, asking for a reload before it runs.
- [ ] **Review set separate from the baselines**: `npm run test:visual` does not pick up `e2e/review/`.

## 10. Public launch — Phase 1: the local-first cookbook
- [ ] **Works offline**: with the network off, create, edit and delete a recipe, log a bake with a photo, add a note and a pantry item; reload; all still there.
- [ ] **Client-minted ids**: a new recipe's address is a 26-character ULID.
- [ ] **Tombstones**: a deleted recipe vanishes from the cookbook, search and grocery list, and does not come back on reload.
- [ ] **Compressed photographs**: a 4 MB phone photo adds roughly 200 KB to Settings' storage reading.
- [ ] **Upgrade carries old offline bakes**: a bake logged offline on the previous version still appears, photo included, after updating.
- [ ] **Storage kept**: Settings shows whether the browser will keep the cookbook, the space used as a meter, and whether the server is reachable.
- [ ] **Export**: Settings → Export downloads `proof-cookbook-YYYY-MM-DD.zip` holding JSON files and the photographs.
- [ ] **Import**: importing that file on a fresh browser restores everything; importing it again reports nothing new; an older export does not overwrite a recipe edited since.
- [ ] **Not a backup**: importing an unrelated `.zip` names the problem.
- [ ] **Copy the server library** (operator): brings the server's recipes, bakes, notes and pantry onto the device; a second run adds nothing.
- [ ] **No offline bar**: going offline adds no strip across the screen.
- [ ] **Editor never offers a blank form**: `/edit/<unknown id>` says the recipe is not in the cookbook, with no Save or Delete.
- [ ] **Failed reads named**: a blocked database shows a named failure and Try again in Bakes, Shop and the cookbook, never an empty or zeroed panel.
- [ ] **Photo-less bake**: a bake with no photograph shows in the gallery as an unlit plate and is counted.
- [ ] **Server library retired**: `POST /api/recipes`, `/api/bakelogs`, `/api/notes`, `/api/pantry` and `/api/upload` answer 404; `GET /api/library` asks for the operator PIN.
- [ ] **String-id migration**: a dry run against a copy of the database reports the counts and writes nothing; `--apply` backs up first, then every record and reference is a string; a second run reports nothing to do.
- [ ] **Published photos kept**: after the nightly sweep, a published recipe whose library record was deleted still shows its photograph.
- [ ] **Photographed legacy bake**: a bake whose photos are only in its labelled list shows them in the gallery and on the recipe's previous makes.
- [ ] **AI gate**: as a stranger, Import from a URL, Restructure and Substitutions explain why they are closed.

## 11. Public launch — the shared cookbook, read side
- [ ] **Published API**: `/api/published` lists only approved, live recipes; `/api/published/<slug>` returns one; with the database down both answer 503 saying your own recipes are unaffected.
- [ ] **Seed script dry run**: `npx tsx scripts/curate-library.js` reports the counts and the withheld recipes with reasons, and writes nothing.
- [ ] **Seed script writes**: `--publish` and `--fix-library` each write a backup to `server/backups/` first, and a second run changes nothing new.
- [ ] **Starter shelf**: a fresh browser's cookbook shows "Or start from one of these" with featured recipes; Add adds one and opens it.
- [ ] **Starter shelf offline**: with no connection the shelf says so, and the three doors above it still work.
- [ ] **Shared recipe page**: `/r/<slug>` shows Shared by @handle, no Edit or Favorite, and Save to my cookbook; once saved, Open my copy.
- [ ] **Fork attribution**: a saved copy reads "Adapted from @handle", linking to the original; its Share copies the original's address.
- [ ] **Unpublished page**: an unpublished slug reads as "Nothing at this address".

## 12. Public launch — Phase 2: accounts
- [ ] **Sign up**: avatar → Sign in → Create an account with email, handle and a 10+ character password; the account appears in Settings.
- [ ] **Handle rules**: `proof`, `admin` and a taken handle are refused with the reason on the handle field.
- [ ] **Sign in / out**: signing in on a second browser works; Sign out in Settings signs only that device out.
- [ ] **Wrong password**: says the email and password don't match, the same as for an unknown email.
- [ ] **Offline account**: with the network off, Settings still shows the signed-in account.
- [ ] **Session ended elsewhere**: after changing the password on one device, the other is signed out and asked to sign in again.
- [ ] **Profile**: display name, bio and handle save; a taken handle is refused.
- [ ] **Export account data**: downloads `proof-account.json` with the account and its published recipes.
- [ ] **Delete account**: refused with a wrong password; with the right one the account is gone and its recipes unpublished, and the cookbook on the device is untouched.
- [ ] **Claim line**: Settings → Account reads "Your N recipes and M bakes stay on this device."
- [ ] **AI for strangers**: Import from a URL offers Sign in instead of running.
- [ ] **AI allowance**: a confirmed account sees "5 of 5 left this month", which drops after an import and does not drop after a failed one; the sixth in a month is refused with when it resets.
- [ ] **Pro AI ceiling**: on a Pro account with its month's count set to 199 in the database, one AI action emails the owner once ("@handle has used 200 AI actions this month"); further actions that month send nothing more. With the count at 500, the next action is refused with "500 AI actions this month" and when it resets. The account still reads "AI · Unlimited".
- [ ] **Import fence**: importing `http://127.0.0.1/` or `http://169.254.169.254/` is refused; a normal recipe page imports and keeps its source URL.
- [ ] **Timers offline**: signed out and offline, a step's timer starts, rings, and survives a reload.
- [ ] **Timers per account**: two devices signed into one account share timers; a third signed into another account does not see them.
- [ ] **Content-Security-Policy**: the deployed page sends the header, the console shows no CSP violations, and the theme still applies before first paint.
- [ ] **Claim script**: `claim-library.js --email=<operator>` dry run reports the counts; `--apply` makes the account @proof and the author of the seeded recipes.

## 13. Public launch — Phase 3: the global cookbook (server)
- [ ] **Publish**: an unconfirmed account is refused; a confirmed one publishes and the recipe appears at `/r/<slug>` without its Favorite tag.
- [ ] **Push update**: republishing after an edit keeps the same address, even after renaming.
- [ ] **Attribution**: an imported recipe is refused without a credit, and accepted with one or with "my own words".
- [ ] **Photographs**: a device photo is published to Cloudinary; a hot-linked photo is left behind and the count says so.
- [ ] **Pre-screen**: with Gemini configured a normal recipe goes live; without it, the recipe is held for the operator.
- [ ] **Unpublish**: the author's unpublish removes the page; another account cannot unpublish it.
- [ ] **Browse**: sorting by most baked and by recent, and filtering by tag and author, return the right recipes.
- [ ] **Ratings**: rating twice replaces the first; the author can't rate their own; "I baked this" counts.
- [ ] **Comments**: a day-old confirmed account can comment; a new one is told to wait; a held comment shows only to its author.
- [ ] **Reports & queue**: a report reaches the queue (operator or moderator) with its target; take down, approve and resolve all work.
- [ ] **Profiles**: `/api/profiles/<handle>` lists live recipes and bake counts, with no email.
- [ ] **Link previews**: pasting `/r/<slug>` into a chat shows the recipe's title, description and photo; Google's Rich Results Test reads the Recipe data.

## 14. Public launch — Phase 3: the global cookbook (app)
- [ ] **Publish state**: a new recipe reads "Only on this device"; after publishing, "Live in the shared cookbook"; after an edit, "Live, with edits not yet pushed" and the key says Push update; a held one reads "Waiting for review".
- [ ] **Publish sheet**: says what goes public and that saved edits update it; shows the photos that will go and marks the ones from other sites "Won't publish"; asks an imported recipe for its credit; shows the public page link afterwards.
- [ ] **Unpublish**: needs a second press; the page then 404s.
- [ ] **Rejected**: an operator rejection shows "Held back: <reason>" under the recipe's header.
- [ ] **LIVE tag**: published recipes, and only those, carry LIVE on the cookbook's tiles.
- [ ] **Discover**: searches by title and baker, filters by tag, sorts four ways; offline it says it needs a connection (layout: section 21).
- [ ] **Navigation**: Discover is one of the four destinations; the operator and moderators see Moderation in the avatar menu.
- [ ] **Profile**: `/@proof` shows the seeded library; `/@nobody` is the 404.
- [ ] **Ratings**: signed in, rating and "I baked this" update the counts; the author can't rate their own.
- [ ] **Notes on a shared recipe**: a held note shows "only you can see it"; a new account is told to wait a day; Delete and Report work.
- [ ] **Report**: reporting a recipe or comment says the operator will look at it, and it appears in the queue.
- [ ] **Moderation page**: hidden from everyone but the operator and moderators; approve, hold back with a reason, take down and leave up all work.

## 15. Public launch — Phase 2: account email
- [ ] **Confirm**: with Resend configured, signing up sends a link; opening it says the email is confirmed and Publish opens; opening it again says it expired or was used.
- [ ] **Resend**: Settings → Account → Send the link again sends a fresh one, and the old link stops working.
- [ ] **No email yet**: without `RESEND_API_KEY`, sign-up says the confirmation couldn't be sent; a moderator's Confirm, or `verify-account.js`, confirms the account.
- [ ] **Forgot password**: the sheet gives the same message for a real and an unknown address; the reset link sets a new password, signs every device out, and works once.

## 16. UI overhaul — Phase 1: the cookbook foundation
- [ ] **Paper by default**: with no theme stored (fresh browser), the app opens on warm paper, with no dark flash on load.
- [ ] **Dark is warm**: Settings → Dark shows warm charcoal, not black; muted text and sheets stay readable.
- [ ] **Theme control**: Settings → Appearance is a Light | Dark | System segmented control; Tab reaches it once and the arrow keys move the choice; "System" survives a reload and follows the device.
- [ ] **Faces**: titles in Fraunces, recipe prose in Source Serif 4, controls and figures in Inter Tight — with the network off after one visit (precached).
- [ ] **Sentence case**: no uppercase, letter-spaced labels anywhere (including the photo Before/After labels).
- [ ] **No gradient, blur or glow**: panels are flat paper; a sheet's backdrop is a plain dim.
- [ ] **The press**: buttons, icon buttons, tiles and segments sink slightly and tint while pressed; with reduced motion on, they tint without moving.
- [ ] **IconButton**: icon-only controls are 44px, read their name to a screen reader, and show it as a tooltip.
- [ ] **BackButton**: "‹ Name" goes back to the previous screen with its scroll kept; opened cold from a shared link, it goes to the parent screen instead of leaving the app.
- [ ] **Segmented**: one option checked; arrow keys move it; a tick on a phone with haptics on.
- [ ] **Readout**: figures are plain tabular numbers with a lower-case unit; a running timer past zero reads in paprika.
- [ ] **Phases line**: the bake's phases show as a thin line of segments — running one paprika, done ones ink; tapping a segment in Baking Mode jumps to its first step.
- [ ] **Drop cap**: a recipe with no photo (or a dead photo link) shows its initial on paper at the same size, never an empty box.
- [ ] **Tile line**: a recipe with a real time shows "Chapter · 1 h 15"; one with the placeholder 20/30 shows its ingredient count instead.
- [ ] **Publish state in words**: "Private · only on this device", "Waiting for review", "Public in the shared cookbook", "Public · edits not yet shared".
- [ ] **Meter**: a single rounded track; a tiny real value still shows a sliver; zero shows none.
- [ ] **Component lab**: `/lab` in development shows buttons, icon buttons, back, segmented, tiles and plates, phases, figures, panels, fields, sheets, menu, pantry chips, meters, publish states and tags.

## 7. UI/UX Foundation
- [ ] **The printed cookbook**: every screen is paper and ink, with paprika only on the one primary action and the stars; no gold, glass, lit keys or segment readouts anywhere.
- [ ] **Paper is flat**: `npm test` fails if a gradient, blur, glow, uppercase tracked label, stock palette colour or an old token name (`bg-panel`, `text-ground`, …) is added to any component.
- [ ] **Two themes**: Paper is the default on a fresh browser; Dark is warm charcoal, not black; reloading never flashes the other theme.
- [ ] **Self-hosted typography**: with the network off after one visit, titles, method and controls keep their faces.
- [ ] **Phase derivation**: a bread recipe shows Levain · Mix · Bulk · Shape · Bake; a soup never shows a levain.
- [ ] **Component lab** (`/lab`): present in development, absent from a production build.
- [ ] **Themed browser surfaces**: selection is butter, the caret paprika, the focus ring paprika with a gap.
- [ ] **Reduced motion**: with reduced motion on, presses don't scale, sheets and pages don't slide, and the stamp doesn't thump.
- [ ] **Landing**: first-time visitors see the landing page; there is no onboarding tour.
- [ ] **Skeletons and empty states**: Discover shows a skeleton while it loads; an empty Shop list and an empty cookbook each say so in one line.
- [ ] **Error Boundary**: Catches unhandled render errors gracefully.
- [ ] **Server Architecture**: Modular Express server architecture with separated routes and services.

## 17. UI overhaul — Phase 2: the shell and navigation
- [ ] **Four destinations**: the phone shows four tabs, Cookbook · Bakes · Shop · Discover, each icon over label and at least 44px tall; there is no More and no floating +.
- [ ] **Tab marks where you are**: on a recipe, an edit page, a new recipe or Loose notes, Cookbook is marked; on Settings no tab is marked.
- [ ] **Tab haptic**: on the Android build with haptics on, changing tab ticks; pressing the tab you are on does not.
- [ ] **Desktop top bar**: from 768px a slim bar shows Proof (back to the cookbook), the four destinations with a paper thumb that slides to the one chosen, New and the avatar. No sidebar.
- [ ] **New**: the Cookbook header (phone) and the top bar (desktop) have a labelled New button; it opens a sheet with "Write it" (blank editor) and "Paste a link or text" (editor with the import open).
- [ ] **Avatar**: the menu (desktop) or sheet (phone) holds Settings, Sign in (signed out), My published recipes, Help; staff also see Moderation. Signed in, it shows your initials, and the menu leads with your name and @handle.
- [ ] **Export or import**: lands on Settings → Data on this device, scrolled to it.
- [ ] **Help**: opens a sheet explaining the cookbook, cooking, bakes, shop and that it stays on this device.
- [ ] **My published recipes** (`/published`): signed out, it asks you to sign in and says why; signed in, it lists each published recipe with where it stands, each opening the recipe.
- [ ] **Bakes** (`/bakes`): see section 19.
- [ ] **Shop** (`/shop`): To buy | In the cupboard switch in place; In the cupboard is `?view=cupboard`.
- [ ] **Old addresses still work**: `/gallery` and `/analytics` land on Bakes; `/grocery` and `/pantry` on Shop in the matching view.
- [ ] **Loose notes**: General Notes is now "Loose notes", reached from a row in the Cookbook's chapter list, with Back to Cookbook.
- [ ] **Timer pill**: start a timer in baking mode, leave to Bakes: a butter pill reads "Oven · 12:04" at the top (phone) or in the top bar (desktop), with "+1" for a second timer; pressing it returns to baking mode. It is not shown inside baking mode.
- [ ] **Timer pill without a bake**: with a timer running and no bake open, pressing the pill opens the timers sheet, where each timer can be paused, resumed and removed.
- [ ] **Shared pages are chrome-free**: `/r/:slug` and `/@handle` show no tab bar and no top bar, at every width.
- [ ] **Site link preview**: paste the site's address into a chat: the preview reads "Proof", "A cookbook and bake log for home bakers." and shows the book-and-ribbon card. A recipe link still shows the recipe, with one description in the page source.
- [ ] **Transitions**: switching tabs cross-fades; opening a recipe slides in from the right; Back slides in from the left; a reload or a deep link does not animate. With reduced motion on, nothing slides.
- [ ] **Scroll memory**: scroll the cookbook, open a recipe, press Back: you are where you were. Switch to Bakes and back to Cookbook: the cookbook keeps its scroll.
- [ ] **Sheet detents**: New, Help and the account sheet open at half height; the grabber cycles half and nearly full; dragging the grabber moves between them or, dragged low, closes the sheet; Done is always visible; Tab stays inside the sheet throughout.
- [ ] **Toast and Undo**: in `/lab`, "Show a toast with Undo" shows the report above the tab bar for six seconds, longer while hovered or focused; Undo works from the keyboard; a screen reader announces the report.
- [ ] **Undo restores a deleted record**: restoring a deleted recipe, bake, pantry item or note brings it back with its photographs (`repo.restore`).
- [ ] **Disclosure**: in `/lab`, "5 more chapters and loose notes" opens with a turning chevron and growing height; closed, its links cannot be reached by Tab.
- [ ] **Component lab**: `/lab` shows the page header, the disclosure, the toast and the sheet with detents.

## 18. UI overhaul — Phase 3: the recipe page and baking mode
- [ ] **Reading order (phone)**: a recipe opens on its photograph edge to edge, then title, headnote, one facts line, Last time, Start cooking and Log a bake, ingredients, method, Your bakes.
- [ ] **Desktop spread**: at 1280, photograph, facts and ingredients on the left, the method on the right, Your bakes under both.
- [ ] **Back by chapter**: a Dessert recipe's back reads "‹ Dessert" and returns to the cookbook filtered to Dessert; opened cold, it still goes there.
- [ ] **Placeholder times**: a seeded recipe (20 mins / 30 mins) shows no times and offers "Add times".
- [ ] **Headnote**: an imported "Be sure to check out my video…" sentence is not shown.
- [ ] **Source credit**: "Adapted from <site> ↗" opens the source in a new tab.
- [ ] **Publish chip**: reads Private · this device; pressing it opens the publish sheet; a held-back recipe's sheet gives the reason and the fix, not in red.
- [ ] **Last time card**: the newest bake's date, stars, first line and "Next time" note; pressing it opens Bakes for this recipe.
- [ ] **Docked Start cooking**: on a phone, scroll down into the ingredients — a bar with the title and Start cooking rises above the tab bar, and goes when the original is back in view.
- [ ] **Fractions and units**: "⅔ cup", "⅛ tsp", "1 tbsp" instead of 0.51 fl oz; no "0.13 tsp" anywhere.
- [ ] **Weights column**: "graham cracker crumbs (170g)" shows "170 g" on the right, not in the name.
- [ ] **Serves stepper**: + and – scale every row; "Back to 12" returns to the written amount.
- [ ] **Ticks**: tapping a row ticks it with a sage mark and strikes it through.
- [ ] **Pantry quiet**: with no pantry, no row says anything about one; add Eggs to the cupboard and the eggs row reads "✓ have".
- [ ] **Add missing to Shop**: one press adds the missing ingredients; the rows read "On list"; Undo in the toast takes them off; the shopping list keeps them after a reload.
- [ ] **Baker's %**: offered on a bread with weighed flour, not on a cheesecake; shows a % column with — for unweighed rows.
- [ ] **Method**: "--- Cheesecake ---" is a subhead, not a step; numbering skips it; no "Read more" anywhere.
- [ ] **Inline timers**: "50–60 minutes" is one butter chip starting a 50-minute timer.
- [ ] **Margin note**: after logging a bake with a note on step 9, step 9 shows it in pencil.
- [ ] **Your bakes**: oldest left; a photo-less bake is a note card; the best bake stamped; Log a bake at the end.
- [ ] **Then and now**: with two photographed bakes, the slider wipes between the first and latest, and moves with the arrow keys.
- [ ] **Log a bake from the page**: stars, photo, notes, what I changed, next time and best all save; the toast says "Bake logged".
- [ ] **One personal best**: marking a second bake as best unmarks the first.
- [ ] **Bake sheet**: shows everything logged; Edit opens the log sheet filled in; Set as cover changes the photograph; Delete removes it at once and Undo brings it back with its photographs.
- [ ] **Share**: on a phone, the system share sheet; on desktop, Proof's sheet — a private recipe says it has no link and offers Publish; Copy as text, Save as PDF and Print work.
- [ ] **Delete recipe**: from ⋯, at once, back to its chapter, with Undo.
- [ ] **Duplicate**: from ⋯, opens "<title> (copy)".
- [ ] **Shared recipe**: no favourite, edit or Start cooking; Save to my cookbook sits under the facts.
- [ ] **Baking mode head**: ×, title, "n of N", ⋯; the thin parts line is longer for longer parts; pressing a part jumps to it.
- [ ] **Step**: large serif text; its timer as a big butter "Start 10 minutes" that turns into the countdown once started.
- [ ] **You need**: the step's own ingredients with amounts.
- [ ] **Last time on this step**: a note filed on this step in the last bake shows under it.
- [ ] **Next time at the start**: the last bake's "Next time" shows on step 1.
- [ ] **Note mid-bake**: Note → type → Save files it; it shows under the step and arrives in "How did it go?".
- [ ] **Back on step 1**: not shown, and the Next button does not move.
- [ ] **How did it go?**: the last Next opens the log; saving it ends the bake (the pill goes) and opens the recipe with the new bake.
- [ ] **Stop without logging**: from ⋯, ends the bake without a log, and Undo in the toast brings it back.
- [ ] **Desktop side panel**: at 1280, You need, Last time and a quick note sit beside the step.
- [ ] **Hands-free kept**: swipe, arrows, voice commands, wave to advance, the scale's auto-advance, wake lock.
- [ ] **Export includes the shopping list**: Settings → Export, then Import on a fresh device, brings the list back.
- [ ] **Component lab**: `/lab` shows stars, the star rating, the stamp (one pressed on) and margin notes.

## 19. UI overhaul — Phase 4: the cookbook and Bakes
- [ ] **Search first**: the cookbook opens with a full-width search and no unlabelled shuffle; while it loads the field does not say "0 recipes".
- [ ] **Resume card**: with a bake logged, the card shows the last bake's recipe, stars, bake count and its note to next time, with a ribbon; with a bake running, it reads "Resume baking" and opens baking mode.
- [ ] **Each recipe once**: the recipe on the resume card is not repeated in Recently baked.
- [ ] **Recently baked**: the header row and the "All bakes" tile open Bakes.
- [ ] **Contents**: chapters with dotted leaders and counts; pressing one opens `/?chapter=<name>` with Back to Cookbook; "N more chapters and loose notes" opens the rest and Loose notes.
- [ ] **Index A–Z**: A–Z swaps the contents for the index and puts `?view=az` in the address; the letter rail jumps on a press and while sliding a thumb, ticking at each letter on Android; empty letters are pale.
- [ ] **Tile line**: a baked recipe reads "Baked 3 days ago · ★4" (or "Baked on Sep 16"); an unbaked one shows its chapter; no tile shows an ingredient count.
- [ ] **Sort**: A–Z, Recently baked, Rating and Recently added reorder the list and survive a reload.
- [ ] **Filter**: the sheet's chapter, difficulty, baked, favourites, published (signed in) and Can make now (with a cupboard) narrow the list at once; the button counts them; Clear filters resets.
- [ ] **Grid and list**: List shows thumbnails with full titles; the choice survives a reload.
- [ ] **Paging**: scrolling down the 203 recipes loads more without a button press.
- [ ] **Search**: "butter" finds recipes with butter in them, and bakes whose notes mention it under "In your bake notes", each opening that bake.
- [ ] **Surprise me**: labelled, among search results and under All recipes.
- [ ] **⌘K**: on a desktop, ⌘K/Ctrl+K or the top bar's search opens the palette; typing finds recipes, chapters and places; arrows and Enter open one; it works offline.
- [ ] **Bakes summary**: "N bakes · N recipes", with "best: X" only between two or more recipes with no tie.
- [ ] **Journal**: bakes by month, newest first, each with photo or note card, recipe, date and bake number, stars and first line; the best stamped.
- [ ] **By recipe**: recipes baked more than once as oldest-to-newest strips, with a sparkline from three rated bakes; the rest under "Baked once".
- [ ] **One recipe's bakes**: a recipe's Last time card opens Bakes narrowed to it; "Every recipe" widens it again.
- [ ] **Compare**: Compare → tick two → Compare (2) shows them side by side, with a wipe when both have photographs.
- [ ] **Log bake from Bakes**: pick a recipe, and its log sheet opens.
- [ ] **Old addresses**: `/analytics` and `/gallery` open Bakes.
- [ ] **Component lab**: `/lab` shows the ribbon, the letter rail and the sparkline.

## 20. UI overhaul — Phase 5: first run and sharing
- [ ] **Landing**: a fresh browser opens on "Your recipes, and what happened each time you made them." over the rye loaf; the photo shows with the network off after one visit.
- [ ] **Two asks**: "Open my cookbook" is the filled button at the top, with no icon; "No account. It stays on your phone." reads at body size. "Add your first recipe" at the foot opens a blank recipe.
- [ ] **Example recipe**: the landing shows a recipe page with a Share button, the "Private · this device" chip, last time's note, a step with a butter timer, and four bakes with the third stamped Best; there is no three-column strip of features under it. "See an example recipe" scrolls to it.
- [ ] **No tour**: opening the cookbook for the first time shows the empty cookbook, with no modal.
- [ ] **Empty cookbook**: "Your cookbook is empty", the stored-on-device line, and three doors named by their titles alone, no line under each: Write it, Paste a link or text, Photograph a page.
- [ ] **Starter shelf**: large photographs with a small Add, four to a row on a desktop and two on a phone; Add saves the recipe and opens it.
- [ ] **Photograph a page**: on a phone the button opens the camera; a photographed cookbook page fills the title, ingredients and method (needs a confirmed account or the operator, and `GEMINI_API_KEY`); without access, the AI sheet explains instead.
- [ ] **Photo route limits**: `POST /api/ai-photo` refuses a non-image (400) and a photograph over 4 MB (413).
- [ ] **Shared page**: Save to my cookbook, Copy link and Print sit together under the facts.
- [ ] **What bakers noticed**: a recipe with ratings prints them in one line; one with none says "Be the first to bake this."; notes show pencilled under handles.
- [ ] **Rating a shared recipe**: signed in, the stars set a rating and pressing the chosen star again clears it; "I baked this" toggles.
- [ ] **Profile bookshelf**: `/@proof` shows initials, name, handle and counts, the bio, Share profile and "On the shelf"; Back goes to Discover.
- [ ] **Bake card**: from a bake's sheet, Share card shows the bake's own card first (photo, stars, note, next time); "All 4" adds the recipe page, ingredients and method; Download saves 1080×1350 JPEGs.
- [ ] **Card paper**: Paper and Night both read; a recipe without a photo gets its drop cap.
- [ ] **Print**: print a recipe — paper is white, no top bar, tab bar, buttons or bakes; ingredients sit beside the method; "My notes" lines and (for a published recipe) a QR code at the foot.

## 21. UI overhaul — Phase 6: the remaining screens
- [ ] **Editor form**: `/new` is an open paper form with no panels; the bar shows Back, the name with "N ingredients · N steps" as you type, "Tidy up with AI", Save and ⋯.
- [ ] **Delete with Undo**: ⋯ → Delete removes the recipe at once and leaves the editor; Undo in the toast brings it back with its photographs.
- [ ] **More details**: servings, difficulty and times sit behind "More details"; typing 75 into a time shows "1 h 15".
- [ ] **Chapter**: the folder field reads Chapter; a recipe saved into a new chapter appears under it in the cookbook's Contents.
- [ ] **Amounts**: typing "1½", "1 1/2" or "2/3" into an amount saves a number and reads back as a fraction; "a pinch" stays in the name.
- [ ] **Pasted list**: pasting three ingredient lines into one name makes three rows with amount, unit and name split.
- [ ] **Row menu**: each ingredient and step row's ⋯ moves it up or down, links a recipe to it, or removes it; a `--- Crust ---` line shows as a heading.
- [ ] **Start from a link, text or a photograph**: the disclosure imports a URL, tidies pasted text with the AI, and opens Photograph a page.
- [ ] **Reset from a link**: editing a recipe imported from a URL, Reset from a link is filled in with that URL. Reset from the page asks first; Cancel changes nothing; Reset replaces the title, ingredients and method and keeps the notes. Leaving without Save leaves the recipe as it was.
- [ ] **Two panes**: at 1280px and wider the editor shows "As it will read" beside the form, following each keystroke.
- [ ] **Edit here**: on your own recipe, ⋯ → Edit here makes the title, headnote, ingredients and steps editable in place; Save keeps the changes, Cancel drops them.
- [ ] **To buy by aisle**: add flour, milk and frozen peas; they appear under Flour, grains and bread, Dairy and eggs, and Frozen; "zzz" goes under Everything else.
- [ ] **To buy survives**: leave Shop and come back, and reload; the list is still there.
- [ ] **Add from a recipe**: pick a recipe; only what is missing from the cupboard and not already listed is added; Undo takes them off.
- [ ] **Basket**: ticking moves a thing to the basket; Clear ticked empties it; Undo brings it back.
- [ ] **Share list**: shown only when the list has something on it; shares the list as text (or copies it).
- [ ] **Cupboard**: In the cupboard shows chips; add one by typing or by barcode, remove one and Undo it.
- [ ] **Old addresses**: `/grocery` and `/pantry` still open the matching Shop view.
- [ ] **Discover layout**: one search and Sort; Tags opens a sheet; the chosen tag shows as a chip that removes itself; the first recipe spans the page with its headnote, the rest two to a row.
- [ ] **Bylines only with other bakers**: with every published recipe by one account, Discover has no subtitle, no "@handle" under any recipe and a "Search recipes or tags" box; once a second baker publishes, each recipe shows its "@handle".
- [ ] **Bylines**: a shared recipe that has been baked reads "@handle · baked N times"; one never baked shows only the handle.
- [ ] **Settings order**: Appearance, While you bake, Your cookbook, Account, Help, then Owner (for the owner account).
- [ ] **Settings copy**: no caption under the theme control; Haptics says "A buzz when a step moves on or a timer ends."; Import says "Restore an export."; Export, Import, How Proof works and the owner's buttons show no icon.
- [ ] **Switches**: every on/off is a switch; pressing the words toggles it; a screen reader announces "switch, on/off" with the label alone; each persists across a reload.
- [ ] **Handwritten notes**: switching it on sets margin notes, bake-sheet notes, baking mode's last-time note and community notes in a handwriting face, with no flash of the old face on reload; off returns them.
- [ ] **404**: `/nowhere` reads "That page isn't in this book."; searching "rye" opens the cookbook searching rye; "Back to the cookbook" goes home.
- [ ] **Timer notification copy**: with notifications allowed, a step timer that ends shows "Step N · 12 min is up" and "Tap to go back to step N."
- [ ] **Timer deep-link**: start a step's timer in baking mode, move to another step or another page, and press the notification when it rings; baking mode opens at the timer's step.
- [ ] **Deep-link from the recipe page**: a time in a step on your own recipe's page starts a timer whose notification opens baking mode at that step; a shared recipe's timer notification opens nothing.
- [ ] **Timer origin stays local**: signed in, the timer synced to another device carries no recipe id (check the socket frames); the timer still deep-links on the device that started it.
- [ ] **Timer past zero**: in Chrome on Android with notifications allowed, a 1-minute timer reaches zero: the app stays up, the notification shows, the timer counts on with a minus sign, and a reload does not ring it again.
- [ ] **Shared photograph**: in Chrome, pressing a tile in your cookbook grows its photo into the recipe page's; Back has no morph; a Discover tile fades.
- [ ] **Shared photograph, reduced motion**: with reduced motion on, the same press opens the recipe with no morph.
- [ ] **Shared photograph on Android**: on a mid-range Android phone, the morph runs without visible stutter.
- [ ] **Same-millisecond records**: "Add missing to Shop" on a recipe with several missing things lists them in the recipe's order every time.
- [ ] **Component lab**: `/lab` shows the switch, on and off.

## 22. UI overhaul — Phase 7: documentation and clean-up
- [ ] **DESIGN.md**: describes the printed cookbook as built — tokens for both themes, the faces, the primitives including `Switch`, the motion table — and nothing of the Step Row.
- [ ] **Old token names gone**: searching `src/` for `bg-panel`, `bg-ground`, `text-ground`, `silkscreen` or `signal` classes finds nothing; `index.css` has no mapping for them.
- [ ] **Screens unchanged by the retirement**: the visual suite passes with no baseline regenerated for the token change.

## 23. Moderators
- [ ] **Moderator role**: a moderator's `/api/auth/me` says `moderator: true`; its `/@handle` page shows a Moderator tag.
- [ ] **Who may moderate**: a moderator account opens `/moderation`; an ordinary account sees the 404 there and stays signed in.
- [ ] **First moderator script**: `make-moderator.js --handle=<handle>` confirms the account and makes it a moderator; `--remove` takes it away; both appear in the log.
- [ ] **Viewing accounts**: Moderation → Accounts lists accounts newest first with email and tags; search finds by handle, email and name; Show narrows to unconfirmed, moderators and suspended.
- [ ] **Account details**: opening an account shows its facts, devices signed in, published recipes with their state, recent comments, reports against it and its history.
- [ ] **Confirming**: Confirm on an unconfirmed row confirms the account; the account can then publish and comment.
- [ ] **Making moderators**: as the owner, Make moderator on a confirmed account works and offers Undo; an unconfirmed account has no Make moderator; your own account shows no actions; a moderator sees no Make moderator at all.
- [ ] **Removing moderators**: as the owner, Remove moderator on a moderator works and offers Undo; they lose the Moderation page.
- [ ] **Suspending**: Suspend asks for a reason first; once suspended the account is signed out, its sign-in shows the reason, its recipes, comments and profile page are gone from view; Lift suspension (or Undo) puts them back.
- [ ] **No suspending moderators**: a moderator's sheet has no Suspend.
- [ ] **Sign out everywhere**: ends every session of the account; its devices are signed out on their next request.
- [ ] **Log**: Moderation → Log lists each decision as a sentence with who made it, the time and the reason.

## 24. Drafts, leaving a bake, and the trimmed avatar
- [ ] **Draft kept**: type a title and a few ingredients into a new recipe, go to Bakes, come back through New → Continue your draft: everything is there, under "Unsaved draft from …".
- [ ] **Draft of an edit**: change an existing recipe, leave without saving, open Edit again: the change is there with Discard draft.
- [ ] **Discard draft**: puts the form back as saved; Undo in the toast brings the draft back.
- [ ] **Draft cleared on save**: saving the recipe removes the draft; New no longer offers Continue your draft.
- [ ] **Stale draft**: with a draft of an edit open in one tab, save the recipe in another; reopening the draft says the recipe has been saved since.
- [ ] **Fresh start**: with a draft waiting, New → Write it opens a blank form; the draft is still offered until you type.
- [ ] **Draft photographs**: a photograph added to a draft is still there after an hour and a reload.
- [ ] **Leave baking mode**: × (and Escape) ask; Leave for now returns to the recipe with the bake still running; Keep baking closes the sheet.
- [ ] **Stop this bake**: from the × sheet, stops the bake and returns to the recipe; Undo brings it back with its step notes.
- [ ] **Back after leaving**: Start cooking → × → Stop this bake (or Leave for now) → browser Back: you are not returned to baking mode.
- [ ] **Back after logging**: finish a bake and log it, then press Back: baking mode does not reopen.
- [ ] **Avatar entries**: no Account or Export or import entry; signed in, the name at the top opens your `/@handle` page.

## 25. The owner account (the PIN retired)
- [ ] **Make the owner**: in `server/`, `npm run make-owner -- --handle=madboy2275` prints that the account is confirmed (if it wasn't), on Pro with no end date, and the owner; running it again says it already was.
- [ ] **No PIN anywhere**: Settings has no Operator panel or PIN sign-in signed out or as an ordinary account; `POST /api/auth/pin` answers 404.
- [ ] **Owner panel**: signed in as the owner, Settings shows Owner with Moderation, Copy the server library here, Server backup and Re-host photographs, and each works.
- [ ] **Owner's AI**: the owner's AI sheets say "AI · Unlimited".
- [ ] **Owner protected**: as a moderator, the owner's account in Moderation → Accounts shows an Owner tag and "The owner's account. It can't be changed here." with no actions.
- [ ] **Owner tag on the profile**: `/@madboy2275` shows Owner.
- [ ] **Moderators filter**: Moderation → Accounts → Show moderators lists the owner too.
- [ ] **Log**: an action by the owner reads "@madboy2275 …" in Moderation → Log.

## 26. Plainer copy
- [ ] **No over-explaining**: Bakes, a recipe's bakes, Shop's list, My published recipes, Settings, Discover, Loose notes, Help, the AI gate, the publish sheet, Not found and the landing page read as short plain lines, with no sentence explaining what the app is about to do or that the cookbook is safe.

## 27. Sync, for Pro accounts
- [ ] **First sync**: signed in as the owner (Pro), Settings → Account shows Sync and, after a moment, "Up to date"; the server's `syncrecords` collection holds the cookbook.
- [ ] **Second device**: sign in as the owner in another browser profile: the whole cookbook arrives, photographs included (with Cloudinary configured).
- [ ] **Edits travel**: rename a recipe on one device; within a few seconds of the other device being opened or refocused, it shows the new name. Deletes travel too.
- [ ] **Offline**: edit while offline; on reconnecting the edit syncs on its own.
- [ ] **Losing edit kept**: edit the same recipe on both devices while one is offline; when it reconnects, the older edit loses, the toast says it is kept as a draft, and Edit shows it under "Unsaved draft".
- [ ] **Photographs waiting**: with no Cloudinary on the server, Settings says how many photographs are waiting; records still sync.
- [ ] **Free account**: no Sync row or Sync now; no `/api/sync` requests in the network tab.
- [ ] **Account export and delete**: export includes `cookbook`; deleting the account removes its synced records.

## 28. The AI reads recipes properly; ingredient groups; a public recipe follows its edits
- [ ] **Import and tidy**: import https://sugarspunrun.com/tres-leches-cake/, then Tidy up with AI: the proposal keeps the method's Leches topping and Whipped cream headings, does not split steps, gives the cinnamon no amount, writes spoons as tsp, and drops "Recipe" from the title.
- [ ] **Paste with groups**: paste a recipe whose ingredients sit under "For the cake:" / "For the frosting:" into "Or paste the recipe's text" and tidy it: the rows arrive grouped under Cake and Frosting.
- [ ] **Photograph a page**: a photographed recipe card with sections reads into grouped ingredients and method headings.
- [ ] **AI leaves your fields alone**: a pasted recipe that names no servings leaves the form's servings as they were.
- [ ] **AI review shows groups**: a proposal that only adds groups shows the headings in Proposed, unnumbered.
- [ ] **Groups on the recipe page**: a grouped recipe prints each heading in italics over its rows; ticking a row ticks only that row.
- [ ] **Groups in baking mode**: All ingredients shows the headings; on a Whipped cream step, "This step needs" lists the whipped cream's vanilla only.
- [ ] **Editor headings**: Add a heading to the ingredients adds a Heading field; renaming it renames the group; Move down past a heading moves the row into the next group; removing a heading keeps its rows.
- [ ] **Paste a grouped list**: paste "2 cups flour / For the glaze: / 1 cup icing sugar" into an ingredient field: icing sugar lands under Glaze.
- [ ] **Edit here with groups**: Edit here shows "--- Heading ---" lines; adding one and saving groups the rows after it.
- [ ] **Copy and share**: Copy ingredients and Share as text print the group headings.
- [ ] **Edits auto-publish**: edit a public recipe and Save: the toast reads "Saved · public page updated" and the public page shows the edit; the header reads public, not edits not shared.
- [ ] **Push fails**: offline, save an edit to a public recipe: the toast reads "Saved · public page not updated" with Retry; back online, Retry updates it.
- [ ] **Credit kept**: a recipe published with "in my own words" and no credit auto-publishes without asking again.
- [ ] **Favourite doesn't push**: toggling a public recipe's favourite shows no publishing toast.
- [ ] **Bake photo asks**: log a bake with a photo on a public recipe: "Bake logged · publish its photo?" appears; ignoring it leaves the public page unchanged; Publish photo makes it the cover and updates the public page.
- [ ] **Cover asks**: in a bake, Set as cover on a public recipe asks "Cover set · publish it too?".
- [ ] **Private recipe**: logging a bake with a photo on a private recipe just says "Bake logged".
- [ ] **Won't publish**: an imported recipe's photo is marked "Won't publish" in the editor and dimmed in the publish sheet, which offers Add a photo.
- [ ] **Add a photo from the sheet**: Add a photo in the publish sheet saves the photo to the recipe; Publish puts it on the public page.
- [ ] **Own photo first**: a recipe with three imported photos and one of your own publishes your own.
- [ ] **Photo storage off**: with no Cloudinary on the server, publishing your own photo says "Your photo wasn't published: photo uploads are off on the server."

## 29. Ingredient matching by words; a step's ingredients chosen by hand
- [ ] **Only flour**: a recipe whose only flour is Bread flour, with a step "Add the flour": Baking Mode's You need lists the bread flour.
- [ ] **Two flours**: with Bread flour and Whole wheat flour and no headings, "Add the flour" lists neither; under a method heading that matches one flour's ingredient group, it lists that one.
- [ ] **Egg nog**: a recipe with Eggs and Egg nog: "Pour in the egg nog" lists only the egg nog; "Whisk the egg into the egg nog" lists both.
- [ ] **Different product**: a recipe with Peanut butter and Sugar: "Cream the butter and sugar" lists only the sugar.
- [ ] **Almond flour**: a recipe whose only flour is Almond flour, with a step "Fold in the flour": You need lists the almond flour.
- [ ] **Squeeze the lemon**: a recipe with Lemon juice: "Squeeze in the lemon" lists the lemon juice; with Lemon juice and Lemon zest, "Grate the lemon" lists the zest.
- [ ] **Sugar means granulated**: a recipe with Granulated sugar and Light brown sugar: "Add the sugar" lists the granulated sugar.
- [ ] **Synonyms**: a step saying "AP flour" lists All-purpose flour; "icing sugar" lists Confectioners' sugar.
- [ ] **Pantry kinds**: with Bread flour in the cupboard, a recipe's Flour reads "✓ have"; with Flour in the cupboard, Bread flour does too; Rye flour in the cupboard leaves Bread flour unticked.
- [ ] **Pantry parts**: Eggs in the cupboard tick Egg yolks; Lemons tick Lemon juice.
- [ ] **Pantry different products**: Peanut butter in the cupboard leaves Butter unticked; Oat milk leaves Milk unticked; Malt leaves Salt unticked.
- [ ] **Pantry variety words**: Salted butter ticks Unsalted butter; Instant yeast ticks Active dry yeast.
- [ ] **Can make now and Shop**: the cookbook's Can make now and Add missing to Shop agree with the "✓ have" marks above.
- [ ] **Uses chips**: in the editor, each step shows "Uses" with its guessed ingredients, or "nothing".
- [ ] **Choose by hand**: press a step's Uses, tick Salt, Save: the step reads "Salt · chosen by hand"; save the recipe; Baking Mode's You need on that step lists only the salt.
- [ ] **Match automatically**: on a chosen step, Match automatically brings back the guess.
- [ ] **Guess saved unchanged**: open a step's Uses and Save without changing anything: the step stays automatic (no "chosen by hand").
- [ ] **Choice follows the step**: move a chosen step up or drag it elsewhere: its choice moves with it; remove a step: the choices of the steps after it stay on their steps.
- [ ] **Choice follows a rename**: rename an ingredient a step chose: the chip shows the new name.
- [ ] **Reset clears choices**: reset a recipe with chosen steps from a link: no step reads "chosen by hand".
- [ ] **Published choices**: publish a recipe with a chosen step, save it to another account's cookbook, and open Baking Mode on the copy: that step lists the chosen ingredients.
- [ ] **Synced choices**: on a Pro account, choose a step's ingredients on one device; after sync the other device's editor shows the same choice.

## 30. Substitutes that adjust the recipe; a faster AI
- [ ] **Type a substitute**: on a recipe, press ✨ on an ingredient, type a substitute under "Instead of …" and press Adjust: what to expect, the full ingredient list with Changed / New / Left out marks, and the changed steps (or "The method stays the same.").
- [ ] **Press a suggestion**: suggestions appear without pressing anything; pressing one shows the recipe adjusted for it.
- [ ] **Scaled preview**: scale the recipe to double, then adjust: the preview's amounts are doubled too.
- [ ] **Back to suggestions**: Substitutes returns to the list, focus lands in the field, and the suggestions are not asked for again.
- [ ] **Nothing saved**: after a preview, close the sheet: the recipe is unchanged.
- [ ] **One action for one swap**: on a free account, open substitutes and adjust for one: the allowance drops by one, not two. A second adjustment drops it by one more.
- [ ] **Cached repeats**: close and reopen substitutes for the same ingredient: the suggestions appear at once and the allowance does not change.
- [ ] **Slow AI named**: when every model runs past its time, the sheet says "The AI took too long to answer." with Try again.
- [ ] **Shared recipe**: on a shared recipe page (`/r/:slug`), substitutes and the adjusted preview work the same.
- [ ] **Less thinking**: suggestions arrive in a few seconds; importing a messy recipe through Restructure and a photographed page still keeps its groups, sections and amounts.
