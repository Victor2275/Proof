# AI Checker

## Headline
Proof reads as built by people with a point of view. The look is warm paper, serif titles, a single paprika accent, no gradients or glass, and copy that says little. The recipe pages, the bake journal and the 404 page read as deliberate. What remains is a small set of faint to moderate tells. The landing page has a three-up feature row with an icon in front of each item. The empty cookbook uses three identical icon cards. The tagline is a triplet. The README is full of emoji and hype. The page has no description or share image. Nothing here would make a stranger say "AI made this" on sight.

**Verdict: SOME TELLS** (leaning hand-made; the strongest tells are in the README and metadata, not the product UI).

## Tells
| ID | Flag | Category | Tell | Screens | Evidence | Strength | Why it reads as AI | Fix | Label |
|---|---|---|---|---|---|---|---|---|---|
| AI-1 | A9, A16, A17, A20 | code | The README is a stock AI product pitch. Its title is "🥖 Proof — Sourdough & Culinary Lab Manual". It has emoji section heads ("🌟 Key Features & How to Use", "📖", "👨‍🍳"). It uses hype words ("high-performance", "Instantly generate", "Smart Timer Detection", "Hands-Free Interactive Baking Mode"). It still says "single-user" and describes a design the project replaced. | README.md lines 1-30 | `README.md:1,3,9,11,16,22` | strong | A README is the first thing a developer or reviewer reads. This one has the emoji-headed feature list and "high-performance … precision" tone that people recognise at once. It also contradicts the shipped product (printed cookbook, local-first, multi-user). | Rewrite it as a short plain README: one line on what Proof is, how to run it, how it is tested, and a pointer to DESIGN.md and LAUNCH_PLAN.md. No emoji, no feature marketing. | WITHIN RULES |
| AI-2 | A36 | code | The page has the right `<title>Proof</title>`, a real SVG favicon and a theme colour. It has no meta description and no Open Graph or Twitter image. The `mask-icon` colour is the stock iOS red `#ff3b30`, which is not the paprika `#B5391F`. | index.html | `index.html:17` (title), `index.html:8` (mask-icon `#ff3b30`), `index.html:10`; Grep for `og:` and `description` in index.html found nothing. | moderate | A shared link with no preview card and a generic description looks unfinished. The default red hints at generated boilerplate. | Add `<meta name="description">` and `og:title`, `og:description` and `og:image`. Use a plate photo or a paper card with the wordmark. Set the mask-icon colour to `#B5391F`. | WITHIN RULES (R6 allows meta injection for `/r/:slug`; this covers the static shell) |
| AI-3 | A7, A8 | look | The empty cookbook offers three identical action tiles. Each has a line icon in a white circle on a tinted tile, a serif title and a grey subline: "Write it / Start from a blank page", "Paste a link or text / Tidied into ingredients and steps", "Photograph a page / From a cookbook or a recipe card". | `first-timer__stranger-empty-cookbook__light__w1280__fold.png` | Text in `first-timer__stranger-empty-cookbook__light__w1280__text.txt` lines 6-11 | moderate | A row of three equal cards, each with an icon in a tinted circle, is the standard AI "feature grid". Here it is also a set of three parallel items. | Make it one list of full-width rows in the Panel/PanelRow style, as the book's own table of contents does. Use dotted leaders and chevrons, and drop the icon circles. Lead with "Write it" as the primary row and demote the other two to plain rows. | WITHIN RULES |
| AI-4 | A7, A8, A19 | look | The landing page ends in a three-up feature strip. Each item has a small line icon, a serif title and one line: "Works offline", "Timers in every step", "Share a recipe". They are evenly spaced and the same length. | `first-timer__stranger-landing__light__w1280__page.png` | Text in `first-timer__stranger-landing__light__w1280__text.txt` lines 34-44 | moderate | It is the classic hero, demo, three-icon-features, CTA sequence. The icons are untinted, which softens it, but the pattern is the same. | Fold the three facts into the demo panel as margin notes beside the Danish rye bread example. Keep only one: "Tap '20 minutes' in a step and it counts down", shown as a real tappable timer in the example. Or drop the icons and set the three as a plain serif sentence. | WITHIN RULES (R26 allows the landing to persuade) |
| AI-5 | A19, A22 | copy | The headline is a three-beat triplet, "Bake it. Write it down. Bake it better." The landing's primary button, "Open my cookbook", appears twice with the same label. The 404 page has two stock buttons. | `first-timer__stranger-landing__light__w1280__fold.png` | `first-timer__stranger-landing__light__w1280__text.txt` lines 2, 6, 48 | faint | A rhythmic triplet is the standard AI headline shape. It does say what the product does, though, and "Open my cookbook" is specific rather than "Get started". | Keep the idea but make it concrete to the bake log: "Bake it. Write down what happened. Do better Saturday." Or lead with the product line already used as the subhead. | WITHIN RULES |
| AI-6 | A30 | structure | Settings lists "Wave to advance" ("Wave at the camera for the next step.") and "Voice commands" ("Say next, back, read or start timer."). Both are off by default and read as experimental extras beside the working toggles. The code does reference them, so they are not dead. | `librarian__regular-settings__light__w1280__page.png` | `librarian__regular-settings__light__w1280__text.txt` lines 18-21; Grep finds `wave` in BakingMode.tsx and Settings.tsx | faint | Camera and voice control are typical AI "smart feature" additions. Without a visible payoff they read as scaffold. | Keep them but group them under a "Hands-free" heading, with a note on the first enable stating what permission they ask for. Drop them if they are not used. | WITHIN RULES |
| AI-7 | A27 | content | The Discover grid shows 20+ cards by one author ("@proof" under every card), and the empty-cookbook starter recipes are the same set. The first starter, "The BEST Cheesecake Recipe", has a stock tagline: "How to make the creamiest, BEST Cheesecake Recipe! Oh, and there's no water bath required!". Review data set the author up, so only the layout is judged: the uniform "@proof" line under every card adds nothing. | `link-follower__stranger-discover__light__w1280__text.txt` | lines 16-108 | faint | An identical author byline on every card looks like seeded content. | When all cards share an author, hide the byline. Show the author only when two or more bakers are present. | WITHIN RULES (R11: draw only what the data supports) |
| AI-8 | A8 | look | Icons sit in front of many controls: Export and Import in Settings, "How Proof works", the search field, and the landing's "Open my cookbook" (a book icon). | `librarian__regular-settings__light__w1280__page.png`, `first-timer__stranger-landing__light__w1280__page.png` | Settings page lines "Export", "Import", "How Proof works" | faint | An icon on every button is a common AI habit. Here it is restrained and it is a standard library icon set. | Drop the icons from the Export, Import and Help buttons. Keep them only where they do work, such as search or the overflow menu. | WITHIN RULES |
| AI-9 | A20 | copy | The notes in the Bakes journal and the recipe card use em-dashes: "Bulk ran warm (26C) — over-proofed slightly…". This is review data, not app copy. | `mid-bake__regular-bakes-journal__light__w1280__text.txt` line 12 | line 12 | faint | Em-dashes in generated notes read as AI. They are stand-in data set up by the review, so this is not the product's fault. | None for the app; the product's own copy has no em-dash overuse and no exclamation marks. Noted for the record only. | WITHIN RULES |

## What reads as hand-made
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

## Checklist
| Flag | Status | Evidence or where you looked | Tell |
|---|---|---|---|
| A1 | not found | No gradients on any capture; `designSystem.test.ts` fails the build on one. | |
| A2 | not found | Sheets and the top bar are flat; blur is test-banned (R16). | |
| A3 | not found | No glows or coloured shadows in any fold shot. | |
| A4 | not found | Bespoke `src/components/ui` layer; no shadcn (CLAUDE.md). | |
| A5 | not found | Cards vary: tile, panel, plate, ribbon. Corners are 4/6/8 px. | |
| A6 | not found | Landing hero is left-aligned with no pill badge. | |
| A7 | found | Empty cookbook tiles and the landing's three-up strip. | AI-3, AI-4 |
| A8 | found | Icons on Settings buttons, the landing button and the empty-state tiles. | AI-3, AI-8 |
| A9 | found | In the README only (🥖, 🌟, 📖); none in the UI text files. | AI-1 |
| A10 | not found | No sparkles or wand in any capture text. | |
| A11 | not found | Real food photos; no 3D or stock illustration. | |
| A12 | not found | Three faces (Fraunces, Source Serif 4, Inter Tight). | |
| A13 | not found | Headline is a single colour, no gradient text. | |
| A14 | not found | Dark is warm charcoal `#16120F` with a paprika accent (R8). | |
| A15 | not found | Left-aligned, two-pane layouts with varied spacing. | |
| A16 | found | README only ("high-performance", "Smart Timer Detection"); none in UI text. | AI-1 |
| A17 | found | README only ("Instantly generate"); none in UI text (grep over the w1280 text files found nothing). | AI-1 |
| A18 | not found | No "Whether you're…", "Say goodbye to…" in any text file. | |
| A19 | found | Landing headline triplet and the three feature items. Faint. | AI-4, AI-5 |
| A20 | found | README exclamation and dash density; em-dashes in the review-written bake notes only. | AI-1, AI-9 |
| A21 | not found | The landing subhead says what Proof is: "Your recipes, and what happened each time you made them." | |
| A22 | found | Faint: the same "Open my cookbook" label twice on the landing. It is specific, not "Get started". | AI-5 |
| A23 | not found | Empty states differ in wording: cookbook, notes, cupboard, published. | |
| A24 | not found | No John Doe, Acme or lorem ipsum in src or captures. | |
| A25 | not found | No invented counts on the landing or anywhere else. | |
| A26 | not found | No testimonials, logos or ratings on the landing. | |
| A27 | found | Faint: "@proof" on every Discover card; the placeholder timings are labelled "assumed". | AI-7 |
| A28 | not found | Landing is hero, demo, three facts, CTA. It has no logos, testimonials, pricing or FAQ. | |
| A29 | not found | No dead footer or social links on the landing; routes match App.tsx. | |
| A30 | found | Faint: "Wave to advance" and "Voice commands" settings, though referenced in code. | AI-6 |
| A31 | not found | Overlays are used for real work: sign-up, log, publish. | |
| A32 | not found | Grep for `indigo\|slate\|zinc\|gray\|neutral\|violet\|purple` followed by a shade number in `src` found nothing. | |
| A33 | found | README is generator-style, out of date (single-user, Black & Gold-era). | AI-1 |
| A34 | not found | Grep for `TODO\|FIXME\|Add more\|Example usage\|console.log` in `src` found nothing. | |
| A35 | can't tell | Not audited; a full dead-code scan was out of scope. Only a grep for stock comments was done. | |
| A36 | found | `index.html`: title is correct and the favicon is custom, but there is no description or OG image, and the mask-icon colour is stock `#ff3b30`. | AI-2 |

## What I could not judge
- Dead components, unused variants and props (A35): no full scan of `src/components/ui`.
- Whether a share preview image is generated server-side for `/r/:slug` (the meta injection described in CLAUDE.md); only the static shell was checked.
- The landing's dark theme and the 375 px shots were not individually inspected for new tells.
- Bake notes, the "Untitled fhgfhgfNote" on the Notes page, and "@proof" authors are review stand-in data, so they were not counted against the app.
- I did not check whether the Wave and Voice features work at runtime.
