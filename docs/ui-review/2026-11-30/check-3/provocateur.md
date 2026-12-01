# Provocateur, checking round 3 (final)

## Wilder alternatives

I flag four places where v3 undersells its fix, and one more where its acceptance test is soft. Each row gives a braver version for the owner's decision. None is built into v3.

| For proposal | Owner's objection | Alternative | Label |
|---|---|---|---|
| P-03 (one way to finish) | Veterans and strangers: a Close key on a sheet that holds a draft, plus a separate "Log this bake", is still two exits. Relabelling "Done" doesn't make saving obvious. | The draft v3 already keeps from Start cooking becomes the bake. There is no "Log a bake" ceremony: the only button is "Finish bake", and Close just leaves. An unfinished bake shows on the recipe as "Bake 6, unfinished". This is the owner's R1 made literal in the product. | WITHIN RULES |
| P-06 (Enter never saves) | First-Timer: after the fix the screen is still a form with a fold. | Open New on one title field. The first line starting with a number turns the ingredients on, and the method starts at the next blank line. Everything else sits under Save. "Check" (P-07's flip) is the exit to rows. Without parse chips this is WITHIN RULES. | WITHIN RULES |
| P-12 (times) | Librarian: 199 of 203 recipes carry placeholder prep and cook, so most facts lines will print only a wait or nothing. A line that is mostly empty looks broken. | Say so deliberately. When a recipe has no real times, the facts line reads "Times not recorded" in muted ink, with a one-tap "Add times". The honest blank becomes an invitation and a way to improve the data. | WITHIN RULES |
| P-15 (Settings) | Librarian: Settings stays a page of switches with backup moved to the top. It is the same drawer. | Delete the page. Theme goes on the avatar sheet, and search jumps to any setting ("units", "backup"). | RULE-BREAK: R21 — search becomes a way to reach settings, and Settings stops being a place. It buys no page to forget. |
| P-17 (docked strip) | Mid-Bake Baker: a docked strip is one more band on screens P-01 is clearing. | The strip shows only while a timer runs. At other times a dot on the Cookbook tab says a bake is open. | WITHIN RULES |

## Too timid

**P-03 is the one I'd flag first.** It is the safest-looking proposal, because it only relabels and reorders. F-03 is about a wrong belief (that "Done" saves), and the draft behind the sheet already exists in v3. Take the next step and make the draft the bake.

**P-17's strip** is the second, because it adds a band to every screen to fix a pill. The timer-only version removes the problem and leaves the dot.

**Soft acceptance in P-01.** The test says the first two ingredient lines must fit "when Last time runs to two lines or fewer". On the Mid-Bake Baker's own data, notes run longer, so the test passes on the shortest case and the thumbnail fallback becomes the common case. State the fallback's trigger as a measured line count, so the owner sees in advance how often K-7 is paid for.

## The one open idea I'd pick first

**The recipe page and baking mode meet at the step you tap (my round-2 P-19 alternative).** Tapping any step on the recipe page opens baking mode at that step, "Resume step 5" replaces Start cooking on the recipe being baked, and "5 of 11" reads the same everywhere. It costs one deep link per step and nothing else.

- It answers the one objection that sank P-19, because the separate one-step screen (K-2) stays exactly as it is.
- It makes the recipe page and baking mode feel like one place without merging them, which was what F-01 and F-06 wanted from P-19.
- It is the cheapest of the open ideas and the one with no keep-list risk.

Label: WITHIN RULES.

If the owner will take two, the second is the P-03 draft-is-the-bake change, for the reason above.
