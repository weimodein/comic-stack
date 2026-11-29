# CLAUDE.md — Comic Books Information System (CBIS)

A school DSA project: a comic catalog where comics, genres, categories and admin
accounts are each stored in a hand-built **stack** (LIFO). Users browse; admins manage.

- Full spec: `docs/SPEC.md` (source of truth for fields, rules, API, test IDs T-01…T-15)
- Milestone specs: `specs/M*.md` — work on ONE milestone at a time
- Workflow: `specs/README.md`

## Stack
Node.js 22+ · Express 5 · SQLite via Node's built-in `node:sqlite` (file `server/cbis.db`) · React 19 + Vite · React Router 7 · Tailwind CSS v4.
Plain JavaScript (ES modules). Tests: Node's built-in `node:test` (`npm test` in `server/`).

## The one hard rule: LIFO
- All stack data goes through `server/ds/Stack.js` (`push`, `pop`, `peek`, `isEmpty`, `size`, `toArray`).
- Never use a JS array as a stack, never read `ListNode`s from outside `Stack.js`.
- Touching an item below the top = the temp-stack algorithm in `server/services/stackOps.js`.
- Lists are always shown **top of stack first**, with the position badge (`#1 TOP`, `#2`, …).

## Don't over-engineer
This is a student project that must be built fast and demoed. Prefer the simplest code that
passes the milestone's acceptance checks.

Do NOT add, unless the user asks:
- TypeScript, an ORM (Prisma/Sequelize), Redux/Zustand/React Query, a UI component library
- Docker, CI pipelines, microservices, GraphQL, WebSockets, caching layers
- Generic "repository" / "service factory" / dependency-injection layers
- New npm dependencies beyond the list above (+ `bcrypt`, `express-session`, `dotenv`, `nodemon`) — ask first. No `better-sqlite3`, `mysql2` or `multer`
- Features, fields or pages that are not in `docs/SPEC.md`, or that `specs/README.md` lists as cut
- Tests for UI markup or styling (test logic only: stack, stackOps, persistence, guards, API rules)

Do:
- Reuse one page pattern for Genres, Categories and Admins (they are the same shape).
- Keep files small and named as in the spec's folder structure.
- Match the Clean minimal design tokens in `client/src/index.css`; don't invent new colors.
- When something in the spec is unclear, ask one question instead of guessing big.

## Time box
The remaining build is about 4 hours total. Each milestone has a time box in `specs/README.md`.
If a milestone runs over, stop at a working state and say what's left; don't polish past the box.

## Working loop (per milestone)
1. Read the milestone spec in `specs/`. If its tier is **Full**, write/confirm the tests first.
2. Post a short plan: files to touch, ≤ 10 lines. Wait for "ok" only if the milestone is Full tier.
3. Implement. Run `npm test` (server) and the milestone's "Done when" check.
4. Tick the boxes in the milestone spec; add a line to its "Notes" if you changed a decision.
5. Suggest a commit message: `M<n>: <what>`.

## Commands
```
cd server && npm install && npm run dev    # API on http://localhost:3000
cd server && npm test                      # unit tests
cd client && npm install && npm run dev    # UI on http://localhost:5173 (proxies /api)
```
