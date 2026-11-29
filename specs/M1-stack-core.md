# M1 — Stack core

**Tier:** Full · **Status:** Done · **Spec:** SPEC §3

## Goal
One hand-built stack class used for every collection, plus the temp-stack algorithms that
let admins edit or remove an item below the top without breaking LIFO.

## Files
- `server/ds/ListNode.js` — `{ data, next }`
- `server/ds/Stack.js` — `push`, `pop`, `peek`, `isEmpty`, `size`, `toArray`, `StackUnderflowError`
- `server/services/stackOps.js` — `buildStack`, `removeById`, `updateById`, `findAll`
- `server/tests/stack.test.js`, `server/tests/stackOps.test.js`

## Rules
- Linked list; `top` and `size` are private (`#top`, `#size`). O(1) push/pop/peek.
- `toArray()` returns items **top first**, for display only. It never changes the stack.
- `pop()` / `peek()` on an empty stack throw `StackUnderflowError`.
- `removeById` / `updateById` only ever call `pop` and `push` on the main stack and a temp stack.
- Each returns `steps`: `{ op, item, from, to, text }` for the visualizer (M6).
- Not found → the stack is restored exactly; result is `null`.
- `updateById` keeps the item in the same position and never changes its `id`.

## Edge cases
- [x] Remove the top item (0 moves to temp)
- [x] Remove the bottom item (all others move and return)
- [x] Remove from an empty stack → not found, no error
- [x] Remove an ID that doesn't exist → order unchanged (T-06)
- [x] Update with a changed `id` field → `id` ignored

## Acceptance
- [x] T-01 push A, B, C; pop → C; size 2; peek B
- [x] T-02 pop empty → `StackUnderflowError`
- [x] T-04 D, C, B, A (D top); remove B → D, C, A; steps pop D, pop C, pop B (removed), push C, push D
- [x] T-05 edit C → keeps its position
- [x] T-06 remove missing ID → "not found", unchanged

## Notes
- The node file is `ListNode.js` instead of `Node.js` so it isn't confused with the Node.js runtime.
