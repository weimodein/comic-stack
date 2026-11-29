# Lightweight spec-driven workflow

`docs/SPEC.md` says **what** the whole system does. Each milestone file in this folder says
**what "done" means** for one slice of it. Spec effort goes where bugs are expensive; the rest
gets a checklist. The whole remaining build is **time-boxed to about 4 hours**.

## Spec tiers

| Tier | Use for | What the milestone spec holds | Tests |
| --- | --- | --- | --- |
| **Full** | Logic where a bug breaks the grade: the stack, temp-stack ops, persistence, auth and admin guards | Goal, rules, edge cases, acceptance checks | Written **before** the code |
| **Light** | Screens and routes built from parts that already work | Goal, a few acceptance checks | Only the spec's T-xx cases, by hand |
| **Checklist** | Setup and the final check | Boxes to tick | None |

Rule of thumb: logic you'd lose marks for → Full. UI you can see is right → Light. Config → Checklist.

## Milestones

| # | Milestone | Tier | Time box | Done when | Status |
| --- | --- | --- | --- | --- | --- |
| M0 | [Setup](M0-setup.md) | Checklist | — | App shell shows "API: ok" | Done |
| M1 | [Stack core](M1-stack-core.md) | Full | — | T-01, T-02, T-04, T-05, T-06 | Done |
| M2 | [SQLite persistence](M2-persistence.md) | Full | 40 min | T-07 | Done |
| M3 | [Public API + catalog](M3-catalog.md) | Light | 50 min | T-15 | Done |
| M4 | [Client stacks](M4-client-stacks.md) | Light | 40 min | T-08 – T-11 | Done |
| M5 | [Admin](M5-admin.md) | Full (auth, guards) + Light (pages) | 70 min | T-03, T-13, T-14 | Done |
| M6 | [Visualizer step list](M6-visualizer.md) | Light | 15 min | 7 steps for #4 of 8 | Done |
| M7 | [Check + demo](M7-polish.md) | Checklist | 20 min | Demo runs end to end | Next |

**Over the time box?** Stop, ship what works, and note what's left. Don't gold-plate a milestone
to make it "complete"; the Skip list in each file is there on purpose.

## Loop for each milestone

1. **Spec** — open the milestone file. Full tier: agree on the edge cases first.
2. **Plan** — list the files to touch (≤ 10 lines). No design documents.
3. **Build** — Full tier: tests first, then code until green.
4. **Check** — run the "Done when" check.
5. **Close** — tick the boxes, note any changed decision, commit `M<n>: …`.

## Cut to fit 3–4 hours (can come back later)

MySQL (now SQLite) · cover uploads · dashboard (A-02) · animated visualizer (A-12 is a step
list) · genre/category in-use check and duplicate names (A-09, A-13, T-12) · phone filter drawer.
