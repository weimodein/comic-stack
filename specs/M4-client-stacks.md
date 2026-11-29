# M4 — Client stacks

**Tier:** Light (Full for `useStack`) · **Spec:** SPEC §3.3, §5 (U-06 – U-10)

## Build
- [ ] Copy `server/ds/Stack.js` + `ListNode.js` to `client/src/ds/` (same code)
- [ ] `useStack(key)` — Stack in a `useRef`, re-render counter, save/load `sessionStorage` (bottom → top array)
- [ ] `StackContext` provides `recent`, `back`, `forward`, `pile`
- [ ] Recently viewed panel: push on details view, remove duplicate first (temp-stack), limit 10, Clear
- [ ] Back / Forward buttons (`useNavStack`), disabled when empty
- [ ] Reading pile page: list top-first, Read next (pop + open), Peek, Clear; no duplicates

## useStack — the one part to test first
- [ ] Reload the page → same order as before
- [ ] Push and pop re-render the component
- [ ] Corrupt `sessionStorage` value → starts empty, no crash

## Done when
- [ ] T-08 view 1, 2, 3, 1 → recent shows 1, 3, 2
- [ ] T-09 view 11 comics → only the latest 10
- [ ] T-10 Catalog → Details → Pile, Back ×2, Forward ×1 → Details
- [ ] T-11 pile P, Q; Read next → opens Q; pile has P

## Skip
No sync across tabs or devices; no user accounts.
