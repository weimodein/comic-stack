# M0 — Setup

**Tier:** Checklist · **Status:** Done

- [x] `server/` with Express 5, `npm run dev` (nodemon) and `npm test` (node:test)
- [x] `server/.env.example` with DB, session and seed-admin settings
- [x] `server/db/schema.sql` — `comics`, `genres`, `categories`, `admins` (SPEC §4)
- [x] `GET /api/health` → `{ "status": "ok" }`
- [x] `client/` with React 19 + Vite, React Router 7, Tailwind v4
- [x] Clean minimal tokens (light + dark) in `client/src/index.css`; Manrope loaded
- [x] Vite proxies `/api` and `/uploads` to `http://localhost:3000`

**Done when:** `npm run dev` in both folders shows the app shell with "API: ok".

## Your local steps
1. Install MySQL 8, then: `mysql -u root -p < server/db/schema.sql`
2. `cp server/.env.example server/.env` and fill in your password and secrets.
