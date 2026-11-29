# Lightweight spec-driven workflow

`docs/SPEC.md` says **what** the whole system does. Each milestone file in this folder says
**what "done" means** for one slice of it. Spec effort goes where bugs are expensive; the rest
gets a checklist.

## Spec tiers

| Tier | Use for | What the milestone spec holds | Tests |
| --- | --- | --- | --- |
| **Full** | Core logic where a bug breaks the grade: the stack, temp-stack ops, persistence, auth and guards | Goal, scope, rules, edge cases, acceptance checks | Written **before** the code |
| **Light** | Screens and routes built from parts that already work | Goal, 3–6 acceptance checks, links to spec sections | Only the spec's T-xx cases, checked by hand or a quick API test |
| **Checklist** | Setup and polish | A list of boxes to tick | None |

Rule of thumb: if it's logic you'd lose marks for getting wrong → Full. If it's UI you can
see is right by looking → Light. If it's config → Checklist.

## Milestones

| # | Milestone | Tier | Done when | Status |
| --- | --- | --- | --- | --- |
| M0 | [Setup](M0-setup.md) | Checklist | Blank React page loads; `GET /api/health` → ok | Done |
| M1 | [Stack core](M1-stack-core.md) | Full | T-01, T-02, T-04, T-05, T-06 pass | Done |
| M2 | [Persistence](M2-persistence.md) | Full | T-07 passes | Next |
| M3 | [Public API + catalog](M3-catalog.md) | Light | T-15 passes; catalog matches mockup D | |
| M4 | [Client stacks](M4-client-stacks.md) | Light (Full for `useStack`) | T-08 – T-11 pass | |
| M5 | [Admin](M5-admin.md) | Full (auth + guards), Light (pages) | T-03, T-12 – T-14 pass | |
| M6 | [Dashboard + visualizer](M6-visualizer.md) | Light | Mid-stack remove plays every step | |
| M7 | [Polish + demo](M7-polish.md) | Checklist | All 15 test cases pass | |

## Loop for each milestone

1. **Spec** — open the milestone file. Full tier: agree on the edge cases first.
2. **Plan** — list the files to touch (≤ 10 lines). No design documents.
3. **Build** — Full tier: tests first, then code until green.
4. **Check** — run the "Done when" check.
5. **Close** — tick the boxes, note any changed decision, commit `M<n>: …`.

A change that alters behavior in `docs/SPEC.md` (a new field, rule or page) gets a one-line
note in the milestone's Notes and an edit to SPEC.md. Everything smaller just gets built.
