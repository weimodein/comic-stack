# M2 — Persistence

**Tier:** Full · **Status:** Next · **Spec:** SPEC §4, §11 (Consistency)

## Goal
The four server stacks survive a restart. MySQL only stores them; the stacks are the working copy.

## Files
- `server/db/pool.js` — one `mysql2/promise` pool from `.env`
- `server/services/persistence.js` — `loadAll()`, `saveStack(name)`
- `server/services/stackStore.js` — holds `comicStack`, `genreStack`, `categoryStack`, `adminStack`
- `server/db/seed.js` — `npm run seed`

## Rules
- Load: `SELECT … ORDER BY stack_position ASC` (bottom first), `push` each row → same order as saved.
- Save: in one transaction, rewrite `stack_position` from the stack (bottom = 1, top = size).
  Insert new rows, update changed rows, delete removed rows.
- If a save fails: roll back the transaction **and** restore the in-memory stack from a
  `toArray()` snapshot taken before the change.
- Seed: ~10 comics, 7 genres, 5 categories, 1 admin (`SEED_ADMIN_*`, bcrypt-hashed). Seed only if tables are empty.
- Keep it to plain SQL with `?` placeholders. No ORM, no migrations tool.

## Edge cases (write tests first)
- [ ] Empty tables → empty stacks, no error
- [ ] Save then load → identical `toArray()` (T-07)
- [ ] Remove mid-stack, save, load → positions are 1…n with no gaps
- [ ] Save failure → stack equals the snapshot

## Acceptance
- [ ] T-07 restart the server → all four stacks reload in the same order

## Notes
- Tests can use a separate `cbis_test` database (`DB_NAME` override).
