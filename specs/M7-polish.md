# M7 — Check + demo

**Tier:** Checklist · **Time box:** 20 min · **Spec:** SPEC §12

- [x] `npm test` passes in `server/` (40/40)
- [x] Run the kept test cases by hand: T-03, T-07 – T-11, T-13 – T-15
- [x] Check each screen in light and dark mode
- [x] Practice the 5-minute demo: push a comic (shows as #1 TOP), pop it, remove one from the middle
  (step list), recently viewed, Back/Forward, reading pile "Read next"
- [x] README run steps still work from a fresh clone

## Demo script (about 5 minutes)

Before you start: both dev servers running, the database at the seed (10 comics), a fresh browser tab.

1. **Catalog** (`/`): "Every list is a stack, shown top first." Point at the `#1 TOP` badge on Spy x Family.
2. **Search + filter**: type `spi` and click genre **Action**. Only Ultimate Spider-Man (#7) is left, still in stack order. Clear the filters.
3. **Recently viewed**: open Akira, then Watchmen, then Akira again. The panel shows Akira on top, then Watchmen, with no duplicate.
4. **Reading pile**: on Berserk, click "Add to reading pile". Do the same on Saga. Open the pile: Saga is `#1 TOP`. Click **Read next**. Saga opens and only Berserk is left in the pile.
5. **Admin login**: open `/admin` while logged out and you are sent to the login page. Log in with the seed admin.
6. **Push**: push a comic named "Demo A", then one named "Demo B". Demo B is `#1 TOP`. Click "View site" to show it at #1 in the user catalog.
7. **Remove from the middle**: back in Admin → Comics, remove "Demo A" (#2). The step list shows pop Demo B → temp, pop Demo A → removed (highlighted), push Demo B ← temp.
8. **Pop**: click **Pop top**. Demo B goes and the stack is back to 10 comics.
9. **Guard**: Admin → Admins, try to remove `admin (you)`. It is blocked with "You can't remove your own account".
10. *(Optional)* Restart the API (`rs` in the nodemon terminal) and reload: every list comes back in the same order (T-07).

## Notes

- 2026-11-30 check run: all kept T-xx cases passed and no code changes were needed. Every screen looked fine in light and dark (screenshots in `.playwright-mcp/m7-*.png`).
- T-07 was checked by restarting the API via nodemon and comparing the order of all four stacks before and after. They matched.
- While checking, seed comic "Spy x Family" was popped by mistake. It was put back in the database with its original id, values and position. The comics AUTOINCREMENT counter has moved on, so the next new comic gets id 17, not 11. That doesn't matter for the demo.
- 2026-11-30: the header Back/Forward buttons were removed at the user's request (the header now shows the ComicStacks logo). The back/forward stacks still record navigation in `useNavStack`, but nothing shows them, so T-10 and the old demo step 5 are no longer shown in the UI.
