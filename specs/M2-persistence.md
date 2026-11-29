# M2 — SQLite persistence

**Tier:** Full · **Time box:** 40 min · **Status:** Done · **Spec:** SPEC §4, §11 (Consistency)

## Goal
The four server stacks survive a restart. SQLite only stores them; the stacks are the working copy.

## Files
- `server/db/database.js` — `openDb(file)` with `DatabaseSync` from `node:sqlite`; runs `schema.sql`
- `server/services/persistence.js` — `loadStack(db, table)`, `saveStack(db, table, stack)`
- `server/services/stackStore.js` — holds `comics`, `genres`, `categories`, `admins` stacks; `init()` loads + seeds
- `server/tests/persistence.test.js` — uses `:memory:`

## Rules
- Load: `SELECT * FROM <table> ORDER BY stack_position ASC` (bottom first) → `buildStack(rows)`.
- Save: one transaction (`BEGIN` … `COMMIT`). Walk `toArray()` (top first) and write positions
  bottom = 1 … top = size. Insert rows without an `id`, update the rest, delete ids no longer in the stack.
- New rows get their `id` from SQLite (`lastInsertRowid`); put it on the item in the stack.
- Save fails → `ROLLBACK` and rebuild the in-memory stack from a `toArray()` snapshot taken before the change.
- Seed when a table is empty: ~10 comics, 7 genres, 5 categories, 1 admin from `SEED_ADMIN_*` (bcrypt).
- Table names come from a fixed list (`comics`, `genres`, `categories`, `admins`), never from user input.
- Plain SQL with `?` placeholders. No ORM, no migrations.

## Edge cases (tests first)
- [x] Empty tables → empty stacks, no error
- [x] Save then load → identical `toArray()` (T-07)
- [x] Remove mid-stack, save, load → positions 1…n, no gaps, removed row deleted
- [x] Failed save → stack equals the snapshot

## Acceptance
- [x] T-07 restart the server → all four stacks reload in the same order

## Skip
No connection pooling, no WAL tuning, no backups, no repository classes.

## Notes
- `node:sqlite` prints an "ExperimentalWarning" on Node 22. It's harmless; `NODE_NO_WARNINGS=1` hides it.
- `stackStore.change(name, fn)` wraps every change: snapshot (copies) → fn → save; on any error the stack is rebuilt from the snapshot. Returns fn's result (M5 needs `{ removed, steps }`).
- `saveStack` puts new ids on items only after COMMIT, so a failed save leaves no fake ids.
- Read stacks as `stacks[name]` every time; a failed change replaces the stack object.
- Deleting a genre/category that comics still use fails on the foreign key → rollback + restore. The friendly in-use check is still cut (A-09).
- `init(db, { username, password })` takes the seed admin as an argument; `server.js` passes `SEED_ADMIN_*`.
