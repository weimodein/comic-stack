# M4 — Client stacks

**Tier:** Light · **Time box:** 40 min · **Spec:** SPEC §3.3, §5 (U-06 – U-10)

## Build
- [x] Copy `server/ds/Stack.js` + `ListNode.js` to `client/src/ds/` (same code)
- [x] `useStack(key)` — Stack in a `useRef`, re-render counter, save/load `sessionStorage` (bottom → top array); bad stored value → start empty
- [x] `StackContext` provides `recent`, `back`, `forward`, `pile`
- [x] Recently viewed panel: push on details view, remove the duplicate first (`removeById`), limit 10, Clear
- [x] Back / Forward buttons, disabled when their stack is empty
- [x] Reading pile page: top-first list, Read next (pop + open), Peek, Clear; no duplicates

## Done when
- [x] T-08 view 1, 2, 3, 1 → recent shows 1, 3, 2
- [x] T-09 view 11 comics → only the latest 10
- [x] T-10 Catalog → Details → Pile, Back ×2, Forward ×1 → Details
- [x] T-11 pile P, Q; Read next → opens Q; pile has P

## Skip
No sync across tabs or devices; no user accounts; no tests for the hook beyond the T-xx checks.

## Notes
- `recentStack` and `readingStack` hold `{ id, title, author }`, not just IDs, so the panel and pile need no extra fetch.
- `stackOps.js` copied byte for byte to `client/src/services/` (keeps its `../ds/Stack.js` import).
- Back/Forward: `useNavStack` watches location changes. A push navigation is a visit; a replace (search typing) isn't. The browser's own back button also counts as a visit.
- Over the limit of 10, the bottom (oldest) item is removed with `removeById`.
- T-09 retested after M5 with a temporary 11th comic: the panel kept the latest 10 and dropped Akira (first viewed). The temporary comic was popped afterwards.
