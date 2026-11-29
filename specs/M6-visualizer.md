# M6 — Visualizer step list

**Tier:** Light · **Time box:** 15 min · **Spec:** SPEC §6 (A-12, simplified)

## Build
- [x] After a remove or edit below the top, show the response's `steps` as a numbered list in a side panel
  ("1. pop D → temp", …), the removed/edited step highlighted

## Done when
- [x] Removing #4 of 8 lists 7 steps: 3 pops to temp, 1 removed, 3 pushes back

## Skip
No Prev / Next / Play controls, no animation, no two-column stack drawing (the admin mockup shows the later, full version).

## Notes
- Steps come from the API as `{ op, text }`; the `remove`/`update` step is highlighted. Shown in a side panel (`StepList`) next to the list, with Close.
- Checked on the admins stack (1 real + 7 temp admins): removing #4 gave 7 steps. The temp admins were removed afterwards.
- Also added: removing a genre/category that comics still use now returns 409 "In use by comics" instead of a 500 (the database's foreign key blocks it). This isn't the full A-09/T-12 check (no comic count).
