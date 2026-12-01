# Librarian, checking round 2

## Verdicts

| Proposal | Verdict | My findings it addresses | What it breaks for me | Amendment that would earn my ADOPT | Score 1–5 |
|---|---|---|---|---|---|
| P-01 | ABSTAIN | none | none | none | |
| P-02 | ABSTAIN | none | none | none | |
| P-03 | ABSTAIN | none | none | none | |
| P-04 | ABSTAIN | none | none | none | |
| P-05 | ABSTAIN | none | none | none | |
| P-06 | ADOPT | LB-6 fixed, LB-7 fixed | none. The folded "More" summary ("1 photo · won't publish · Dessert") and the Undo toast after Save are what I asked for. | none | 4 |
| P-07 | ADOPT | LB-6 fixed | none. It is optional, so rows stay the default. Each parse shows as a chip, "Check" flips to rows, Save writes only touched lines, and Undo follows. That removes my worry about a silently re-parsed quantity. | none. Keep the "Check" flip one tap from the editor header. | 4 |
| P-08 | ADOPT | LB-1 fixed, LB-3 fixed, LB-15 fixed | none. Sort, chapter and view are remembered, and the bake count is a number on each row. | Not a condition on my verdict, but add an acceptance test like P-01's: at 375×812, the pinned search plus the resume card plus the recents strip must still leave at least 3 index rows above the tab bar. Otherwise the first screen has crowded the library out again. | 5 |
| P-09 | ADOPT | LB-2 fixed | none. The editable date chip ("Jun–Aug 2026") and the "why it matched" line on each result make "rye loaf from the summer" answerable. | none | 5 |
| P-10 | ADOPT | LB-8 fixed, LB-9 fixed, LB-10 partly | none. The "17 to buy · 3 in the cupboard" header count is applied. | none | 4 |
| P-11 | ABSTAIN | none | none | none | |
| P-12 | ADOPT | none of mine directly. It touches my cookbook tiles ("Ready next day", placeholder timings unprinted). | none | none | 2 |
| P-13 | ADOPT | LB-11 partly | none. Sign in stays in the avatar menu, and the offer is one dismissible row on Bakes. | none | 2 |
| P-14 | ADOPT | LB-11 partly ("Yours" in Discover) | none | none | 3 |
| P-15 | ADOPT | LB-12 fixed, LB-11 fixed | none. "Your cookbook" is first on Settings, and the avatar sheet has "Back up your cookbook" and keeps a visible Settings row. | none | 4 |
| P-16 | ABSTAIN | none | none | none | |
| P-17 | ADOPT | LB-13 fixed | none | none | 2 |
| P-18 | ABSTAIN | none | none | none | |
| P-19 | ABSTAIN | none | none | none | |
| P-20 | ADOPT | LB-11 fixed, LB-14 fixed | none | none | 4 |

## What changed my mind

- P-07: AMEND → ADOPT. The v2 revision made it an optional mode beside the rows, put a correctable chip on each parse, added the "Check" flip, made Save write only touched lines, and added Undo. That answered my objection that a parsed textarea could silently change a quantity.
- P-13: AMEND → ADOPT. The v2 revision keeps Sign in in the avatar menu and moves the offer to a dismissible row on Bakes, shown once.
- P-15: AMEND → ADOPT. The v2 revision puts "Your cookbook" first on Settings, adds the avatar-sheet row "Back up your cookbook", and drops the backup row from Contents.
- P-06, P-08, P-09, P-10, P-12, P-14, P-17 and P-20 stay ADOPT. The abstentions stay as they were, because none of those proposals addresses my findings.

## Major flaws check
- Small after all: the cookbook's first phone screen can again fill with the resume card and the recents strip. The small fix is P-08's acceptance test above: at least 3 index rows above the tab bar at 375×812.
- Missing: none.
