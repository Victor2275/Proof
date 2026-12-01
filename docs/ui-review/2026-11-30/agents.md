# Agents, run 2026-11-30

*Mode: --extreme · branch `main` @ `7f0f8f7` (working tree has uncommitted work)*

| Persona | subagent_type | Agent ID | Launched |
|---|---|---|---|
| Mid-Bake Baker | ui-review-mid-bake | ac60fd7401eaccffe | round 1 |
| Librarian | ui-review-librarian | a5f45f05bd5a1ceda | round 1 |
| Keeper | ui-review-keeper | afb23d5d9dd5caea8 | round 1 |
| First-Timer | ui-review-first-timer | aa7547f0a854d5c6a | round 1 (live walk, from /welcome) |
| Link Follower | ui-review-link-follower | a42c5fc214ae357ee | round 1 (live walk, from /r/the-best-cheesecake-recipe) |

Notes:
- Keeper's first reply covered fold shots only; it was sent back once to finish the remaining screens (same agent).
- Both walkers saved their live screenshots in the repo root; the session moved them to `audit-shots/review/2026-11-30/`.
- No UNMOCKED lines in the stand-in server's log during either walk. Console showed only the known manifest/favicon noise.
- The Link Follower's final "Create account" click was blocked by the permission system; the session ran that check itself.
| Provocateur | ui-review-provocateur | a00617eb9d7380ec1 | provocations + directions |

Checking rounds:
- Round 1: all five reviewers and the Provocateur, by SendMessage to the IDs above. Direction vote: D-1 15, D-3 8, D-2 7.
- Round 2: the Keeper's and the Provocateur's replies were cut off by a usage limit; after the session restarted,
  both were asked to finish and did.
- Round 3: final; all five top-10 lists returned.
