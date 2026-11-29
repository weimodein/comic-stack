# CBIS — Comic Books Information System

A comic catalog where comics, genres, categories and admin accounts each live in a hand-built
LIFO stack. Built with Node.js + Express + SQLite and React + Vite + Tailwind.

- Spec: `docs/SPEC.md` · Milestones: `specs/README.md` · Rules for Claude: `CLAUDE.md`

## Run it

Requires Node.js 22+ only. SQLite is built in; `server/cbis.db` is created on first start.

```
# API (http://localhost:3000)
cd server
cp .env.example .env      # set SESSION_SECRET and SEED_ADMIN_PASSWORD
npm install
npm test                  # stack + stackOps unit tests
npm run dev

# UI (http://localhost:5173), in a second terminal
cd client
npm install
npm run dev
```

The home page shows "API: ok" when both are running.
