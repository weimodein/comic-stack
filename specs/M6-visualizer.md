# M6 — Dashboard + stack visualizer

**Tier:** Light · **Spec:** SPEC §6 (A-02, A-12), admin mockups

## Build
- [ ] `GET /api/admin/stats` → size + `peek()` of each stack
- [ ] Dashboard: 4 stack cards, comicStack top 5, genres and categories top-first
- [ ] `StackVisualizer`: takes the `steps` array from a remove/edit response and replays it
  as two columns (main stack, temp stack) with Prev / Next / Play all
- [ ] Shown in the Manage comics side panel after a mid-stack remove or edit

## Done when
- [ ] Removing #4 of 8 shows 7 steps: 3 pops to temp, 1 removed, 3 pushes back
- [ ] The final state matches the table

## Skip
No animation library; CSS transitions at most. Visualizer is for comics only unless time allows.
