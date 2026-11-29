# M4 — Client stacks

**Tier:** Light · **Time box:** 40 min · **Spec:** SPEC §3.3, §5 (U-06 – U-10)

## Build
- [ ] Copy `server/ds/Stack.js` + `ListNode.js` to `client/src/ds/` (same code)
- [ ] `useStack(key)` — Stack in a `useRef`, re-render counter, save/load `sessionStorage` (bottom → top array); bad stored value → start empty
- [ ] `StackContext` provides `recent`, `back`, `forward`, `pile`
- [ ] Recently viewed panel: push on details view, remove the duplicate first (`removeById`), limit 10, Clear
- [ ] Back / Forward buttons, disabled when their stack is empty
- [ ] Reading pile page: top-first list, Read next (pop + open), Peek, Clear; no duplicates

## Done when
- [ ] T-08 view 1, 2, 3, 1 → recent shows 1, 3, 2
- [ ] T-09 view 11 comics → only the latest 10
- [ ] T-10 Catalog → Details → Pile, Back ×2, Forward ×1 → Details
- [ ] T-11 pile P, Q; Read next → opens Q; pile has P

## Skip
No sync across tabs or devices; no user accounts; no tests for the hook beyond the T-xx checks.
