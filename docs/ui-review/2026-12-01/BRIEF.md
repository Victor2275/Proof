# UI review: shared brief

*Run 2026-12-01 · 2026-12-01 · branch `main` @ `2b88f89`*

## The product
**Proof** is a home baker's cookbook and bake log. A *recipe* is the pattern. A *bake* is one attempt at it, logged
with a date, notes, a rating and photos, so the baker improves from one attempt to the next. The bake log is the
product's main character.

It is local-first: your cookbook lives on your device and needs no account. You can optionally publish a recipe to a
shared public cookbook (Discover), share a recipe by link (`/r/<slug>`), and have a public profile.

## Why this review is happening
The owner wants one narrow question answered: does Proof look, read or behave as if an AI made it, and what would
fix each tell? Products built with AI help share recognisable habits: stock gradients, a feature grid of icons in
tinted squares, hype copy, cheerful identical empty states, scaffolded settings that do nothing, a framework's
default title. This pass looks for those habits on every screen, including the ones nobody looks at twice
(settings, the 404 page, empty states), and in the source.

**Mode: ai_check.** Does it look AI-made, and what fixes that. One reviewer, prompted once; no personas, no checking
rounds.

## The two devices
- **Stranger**: an empty device. Nothing saved, never visited.
- **Regular**: the live library (203 recipes, real photographs, real titles) plus a believable history of 17 bakes
  (14 written for the review, 3 real) across 6 recipes. Most of the history sits on 3 recipes, with "The BEST
  Cheesecake Recipe" on its fifth bake. The live library holds only 3 real bakes, too few to judge the iteration
  screens by. The regular baker is a **free user who is not signed in**: everything they own lives on the device.
  That's why publishing and "My published recipes" ask them to sign in.

## What in the data is not the app's fault
- **199 of 203 recipes carry identical placeholder timings (20 min prep / 30 min cook).** The data is a placeholder,
  but how the UI presents it is fair game.
- **Bake photographs are stand-ins** borrowed from other recipes in the same folder, and only every other bake has
  one. Judge how photos and missing photos are laid out, not whether the photo matches the bake.
- **The bake notes are about bread** ("Bulk ran warm…", "Cut hydration to 72%") even when the recipe is a
  cheesecake or a stir-fry. They're written for the review; judge how notes are shown, not what they say.
- **The server is a stand-in.** Discover, shared links, profiles, sign-up, sign-in, URL import, pasted-text tidying
  and photo import all work. These answer with a deliberate refusal: `POST /published` (publishing),
  `POST /published/:id/comments` (commenting), `POST /reports` (reporting), `POST /ai-substitutions`. Judge how the UI
  presents the action and its error, not the fact that it errored.
- **Console noise to ignore:** none was recorded in this capture.

## Screenshots
Folder: `C:\Users\gusev\Documents\Github\Proof\audit-shots\review\2026-12-01\`

Filename: `<owner>__<screen>__<theme>__<width>__<kind>`
- **owner**: the reviewer who owns the screen (`first-timer`, `link-follower`, `mid-bake`, `librarian`).
- **width**: `w375` (phone) or `w1280` (desktop).
- **kind**:
  - `fold.png`: the first screen a person sees;
  - `page.png`: the whole page, capped at 3200 px;
  - `text.txt`: the visible text;
  - `facts.json`: unmocked endpoints, console errors, broken images, sideways overflow.

How to read the shots:
- **The fold shot is the truth about chrome.** In page shots, anything pinned to the window (a top bar, a tab bar,
  a docked button) stops short or lands mid-page, because the page was let out to its full height. Wide horizontal
  rows can run past the right edge in a page shot. Check the fold shot before you file either.
- **Light is the default theme.** Dark is shot only where a screen is used at night or in a kitchen.
- Shots marked `[steps]` were taken after an action: the first open follows "Open my cookbook" from the landing
  page; sign-up is the "Create an account" sheet opened from the account menu on Discover; the log sheet follows
  "Log a bake" on the cheesecake; publish follows the "Private · this device" chip on the cheesecake; the recipe menu
  is "More actions" (•••) on the cheesecake; the account menu is open.

Screens captured (62 shots, every `facts.json` clean: no unmocked endpoints, console errors, broken images or
sideways overflow):
```
owner         — screen                     — path                                   — themes
first-timer   — stranger-landing           — /welcome                               — light+dark
first-timer   — stranger-first-open        — /                                      — light [steps]
first-timer   — stranger-empty-cookbook    — /                                      — light
first-timer   — stranger-new-recipe        — /new                                   — light
link-follower — stranger-shared-link       — /r/the-best-cheesecake-recipe          — light+dark
link-follower — stranger-discover          — /discover                              — light
link-follower — stranger-profile           — /@proof                                — light
link-follower — stranger-sign-up           — /discover                              — light [steps]
mid-bake      — regular-recipe             — /recipe/6a76c3e9977cedde950a165f       — light+dark
mid-bake      — regular-log-bake           — /recipe/6a76c3e9977cedde950a165f       — light [steps]
link-follower — regular-publish            — /recipe/6a76c3e9977cedde950a165f       — light [steps]
mid-bake      — regular-recipe-menu        — /recipe/6a76c3e9977cedde950a165f       — light [steps]
mid-bake      — regular-baking-mode        — /recipe/6a76c3e9977cedde950a165f/bake  — light+dark
mid-bake      — regular-bakes-journal      — /bakes                                 — light+dark
mid-bake      — regular-bakes-by-recipe    — /bakes?view=recipe                     — light
librarian     — regular-cookbook           — /                                      — light+dark
librarian     — regular-editor             — /edit/6a76c3e9977cedde950a165f         — light
librarian     — regular-shop               — /shop                                  — light
librarian     — regular-cupboard           — /shop?view=cupboard                    — light
link-follower — regular-published          — /published                             — light
librarian     — regular-notes              — /notes                                 — light
librarian     — regular-settings           — /settings                              — light
link-follower — regular-discover           — /discover                              — light
librarian     — regular-not-found          — /no-such-page                          — light
librarian     — regular-account-menu       — /                                      — light [steps]
```

## Capture check
None found. The screen list already matched every user-facing route in `src/App.tsx`; no selector needed changing.
Every fold taken after an action (first open, sign-up sheet, log sheet, publish sheet, recipe menu, account menu)
shows the intended state, and no shot was caught mid-load.

## Source
The project root is `C:\Users\gusev\Documents\Github\Proof`. Screens are in `src/pages`, the component layer in `src/components/ui`, tokens in
`src/index.css`, the entry page is `index.html`, and static assets are in `public/`.

## Formats
`C:\Users\gusev\Documents\Github\Proof\.claude\skills\ui-review\references\formats.md`
