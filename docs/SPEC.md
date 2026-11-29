# Comic Books Information System — Software Specification

Nov 29, 2026 · @Jhoren Tuazon

## 1. Overview

The Comic Books Information System (CBIS) is a web app where guests browse a comic catalog and admins manage its contents. Every core collection — comics, genres, categories and admin accounts — is held in its own hand-built **stack** that strictly follows LIFO (Last In, First Out).

**Goals**

- Show a working, custom stack data structure inside a real web application.
- Let users browse, search and filter comics, with the catalog shown in stack order (top of stack first).
- Let admins add, edit and remove comics, genres, categories and admin accounts using stack operations only.

**In scope (Basic)**

- Comic fields: title, author, publisher, genre, category, release year, cover image, description.
- User side: catalog, comic details, search/filter, recently viewed, back navigation, reading list.
- Admin side: login, CRUD for comics, genres, categories and admin accounts, all through stack operations.

**Out of scope**

- User registration, login, ratings and reviews.
- Series, volumes, issues and characters.
- Payments, reading comics online, or any e-commerce.

**Assumptions** (change any of these if they don't fit your project)

- Tech stack: Node.js + Express, with **SQLite** (Node's built-in `node:sqlite`) as the database. No database server to install.
- The stack is a custom class built on a singly linked list. JavaScript's built-in `Array.push()` / `pop()` are not used for the stacks.
- Users are guests (no accounts). Their recently viewed list, back history and reading list live in the browser session.

## 2. Users and roles

| Role       | Login               | Can do                                                                                                   |
| ---------- | ------------------- | -------------------------------------------------------------------------------------------------------- |
| Guest user | None                | Browse catalog, view comic details, search/filter, use recently viewed, back navigation and reading list |
| Admin      | Username + password | Everything a guest can, plus manage comics, genres, categories and admin accounts                        |

The first admin account is seeded on first run (e.g. `admin` / a password set in `.env`). Admins can add more admins after that.

## 3. Stack data structure design

One generic `Stack` class is written by hand and reused for every collection. Only the top of a stack is ever touched directly; any work on a deeper item goes through a temporary stack.

### 3.1 Stack class

Implemented as a singly linked list. Each `Node` holds `data` and `next`. The stack keeps `top` and `size`.

| Operation    | What it does                                                               | Time |
| ------------ | -------------------------------------------------------------------------- | ---- |
| `push(item)` | New node becomes `top`                                                     | O(1) |
| `pop()`      | Removes and returns `top`; error if empty                                  | O(1) |
| `peek()`     | Returns `top` without removing it                                          | O(1) |
| `isEmpty()`  | `true` when `size` is 0                                                    | O(1) |
| `size()`     | Number of items                                                            | O(1) |
| `toArray()`  | Walks from `top` to bottom, returns items in that order (for display only) | O(n) |

Optional: `isFull()` with a max capacity (e.g. 500 comics) if your instructor wants overflow handling.

### 3.2 Stacks in the system

| Stack                        | Lives on           | Holds             | Top of stack =     |
| ---------------------------- | ------------------ | ----------------- | ------------------ |
| `comicStack`                 | Server             | Comic records     | Newest comic added |
| `genreStack`                 | Server             | Genre records     | Newest genre       |
| `categoryStack`              | Server             | Category records  | Newest category    |
| `adminStack`                 | Server             | Admin accounts    | Newest admin       |
| `recentStack`                | Browser (per user) | Comic IDs viewed  | Last comic viewed  |
| `backStack` / `forwardStack` | Browser (per user) | Pages visited     | Previous page      |
| `readingStack`               | Browser (per user) | Comic IDs to read | Next comic to read |

### 3.3 Algorithms

**Add** — `push(item)`. The new item appears first in the catalog.

**Remove the top item** — `pop()`.

**Remove a specific item (not on top)** — uses a temporary stack so LIFO is never broken:

1. Create empty `temp` stack.
2. `pop()` from the main stack and `push()` onto `temp` until the target is on top.
3. `pop()` the target and discard it.
4. `pop()` everything from `temp` and `push()` it back onto the main stack.
5. If the main stack empties before the target is found, restore from `temp` and return "not found".

**Edit a specific item** — same as remove, but in step 3 the target is updated and pushed back, so it keeps its original position.

**Search / filter** — the stack is walked from top to bottom with `toArray()` (or by pop-to-temp and restore). Matches are returned in stack order. O(n).

**Recently viewed** — viewing a comic pushes its ID. If the ID is already in the stack, it is removed first (temp-stack algorithm) so it appears only once, on top. Limit: 10 items; the oldest is dropped when the limit is passed.

**Back / forward navigation** — visiting a page pushes the current page to `backStack` and clears `forwardStack`. Back: pop `backStack`, push current to `forwardStack`. Forward: the reverse.

**Reading list** — "Add to pile" pushes a comic. "Read next" pops the top comic and opens it. "Peek" shows the top without removing it.

**Deleting a genre or category in use** — blocked if any comic in `comicStack` uses it; the admin is shown how many comics use it.

## 4. Data model and persistence

The stacks are the working data structure; SQLite only saves them so nothing is lost on restart. On server start, each table is read ordered by `stack_position` ascending (bottom first) and pushed one by one, rebuilding the exact stack. After every change, the affected stack is written back.

**comics**

| Field          | Type                 | Notes                        |
| -------------- | -------------------- | ---------------------------- |
| id             | INT, PK, auto        |                              |
| title          | VARCHAR(150)         | Required                     |
| author         | VARCHAR(100)         | Required                     |
| publisher      | VARCHAR(100)         | Required                     |
| genre_id       | INT, FK → genres     | Required                     |
| category_id    | INT, FK → categories | Required                     |
| release_year   | SMALLINT             | 1900 to current year         |
| cover_image    | VARCHAR(255)         | File path; JPG/PNG, max 2 MB |
| description    | TEXT                 | Optional                     |
| stack_position | INT                  | 1 = bottom; highest = top    |
| created_at     | DATETIME             |                              |

**genres** and **categories** (same shape)

| Field          | Type          | Notes            |
| -------------- | ------------- | ---------------- |
| id             | INT, PK, auto |                  |
| name           | VARCHAR(50)   | Required, unique |
| stack_position | INT           |                  |

**admins**

| Field          | Type          | Notes            |
| -------------- | ------------- | ---------------- |
| id             | INT, PK, auto |                  |
| username       | VARCHAR(50)   | Required, unique |
| password_hash  | VARCHAR(255)  | bcrypt           |
| stack_position | INT           |                  |
| created_at     | DATETIME      |                  |

**Genre vs category** — genre is the story type (Action, Horror, Romance, Comedy). Category is the format or origin (Manga, Manhwa, American Comics, Graphic Novel, Webtoon).

## 5. User-side requirements

| ID   | Requirement                                                                                                    | Stack used                    |
| ---- | -------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| U-01 | Catalog page shows all comics as cards (cover, title, author, genre, category), ordered **top of stack first** | `comicStack`                  |
| U-02 | Each card shows its stack position (e.g. "#1 — Top") so the LIFO order is visible                              | `comicStack`                  |
| U-03 | Search by title or author (case-insensitive, partial match); results keep stack order                          | `comicStack`                  |
| U-04 | Filter by genre and/or category; filter dropdowns list genres/categories in their stack order                  | `genreStack`, `categoryStack` |
| U-05 | Comic details page shows all fields and a large cover                                                          | —                             |
| U-06 | Opening a comic pushes it to Recently Viewed; the panel shows the last 10, newest on top                       | `recentStack`                 |
| U-07 | "Clear recently viewed" pops all items                                                                         | `recentStack`                 |
| U-08 | In-app Back / Forward buttons move through pages visited; disabled when the stack is empty                     | `backStack`, `forwardStack`   |
| U-09 | "Add to reading pile" pushes a comic; a comic already in the pile can't be added twice                         | `readingStack`                |
| U-10 | Reading pile page shows the pile top-first, with "Read next" (pop + open) and "Peek" buttons                   | `readingStack`                |
| U-11 | Empty states: "No comics yet", "No matches", "Your pile is empty"                                              | all                           |

## 6. Admin-side requirements

| ID   | Requirement                                                                                                            | Stack operation                              |
| ---- | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| A-01 | Admin logs in with username + password; wrong credentials show an error; session expires after 30 min idle             | search `adminStack`                          |
| A-02 | Dashboard shows the size and current top item of each stack                                                            | `size()`, `peek()`                           |
| A-03 | Add comic (form with all fields + cover upload)                                                                        | `push` on `comicStack`                       |
| A-04 | Remove top comic (one click, with confirm)                                                                             | `pop` on `comicStack`                        |
| A-05 | Remove any comic from the list                                                                                         | temp-stack remove                            |
| A-06 | Edit any comic; it keeps its stack position                                                                            | temp-stack edit                              |
| A-07 | Add / remove / edit genres                                                                                             | `push`, `pop`, temp-stack on `genreStack`    |
| A-08 | Add / remove / edit categories                                                                                         | `push`, `pop`, temp-stack on `categoryStack` |
| A-09 | Block removing a genre or category that comics still use                                                               | search `comicStack`                          |
| A-10 | Add / remove admin accounts; an admin can't remove their own account or the last remaining admin                       | `push`, `pop`, temp-stack on `adminStack`    |
| A-11 | Every manage page lists items top-first with stack position, matching the user catalog                                 | `toArray()`                                  |
| A-12 | **Stack visualizer**: on a temp-stack remove or edit, show each pop/push step (main stack and temp stack side by side) | all                                          |
| A-13 | Duplicate names are rejected (genre, category, username); duplicate comic titles show a warning                        | search                                       |

A-12 is optional but strongly recommended for a DSA demo — it makes the LIFO behavior visible to your instructor.

## 7. Architecture and tech stack

A React single-page app talks to an Express REST API. The API runs every change through the in-memory stacks first, then saves to SQLite.

| Layer     | Choice                                                                              |
| --------- | ----------------------------------------------------------------------------------- |
| Front end | React 19 + Vite, React Router 7, Tailwind CSS v4 (light + dark via `dark:` classes) |
| Back end  | Node.js 22 LTS or newer, Express 5                                                  |
| Database  | SQLite via Node's built-in `node:sqlite` (one file: `server/cbis.db`)               |
| Auth      | `express-session` + `bcrypt`                                                        |
| Uploads   | Not in this version: covers are pastel blocks (see section 14)                      |
| Dev tools | `nodemon`, `dotenv`                                                                 |

**Folder structure**

```
cbis/
├─ server/                    # Node.js + Express
│  ├─ server.js               # starts Express, loads stacks from DB
│  ├─ .env                    # DB credentials, session secret, seed admin
│  ├─ ds/
│  │  ├─ ListNode.js           # linked-list node
│  │  └─ Stack.js              # push, pop, peek, isEmpty, size, toArray
│  ├─ services/
│  │  ├─ stackStore.js         # comicStack, genreStack, categoryStack, adminStack
│  │  ├─ stackOps.js           # removeById, updateById, findAll (temp-stack)
│  │  └─ persistence.js        # load from / save to SQLite
│  ├─ routes/  public.js  admin.js
│  ├─ middleware/requireAdmin.js
│  ├─ uploads/                # cover images
│  └─ db/schema.sql           # tables + seed data
└─ client/                    # React + Vite + Tailwind
   └─ src/
      ├─ ds/Stack.js           # same Stack class as the server
      ├─ hooks/
      │  ├─ useStack.js        # wraps a Stack so React re-renders on push/pop
      │  ├─ useRecentlyViewed.js
      │  ├─ useNavStack.js     # backStack + forwardStack
      │  ├─ useReadingPile.js
      │  └─ useTheme.js        # light/dark toggle
      ├─ context/StackContext.jsx  # shares client stacks across pages
      ├─ api/client.js         # API calls, sends session cookie
      ├─ components/           # ComicCard, StackBadge, FilterBar, RecentPanel,
      │                        # NavButtons, StackVisualizer, ConfirmDialog
      ├─ pages/
      │  ├─ user/              # Catalog, ComicDetails, ReadingPile
      │  └─ admin/             # Login, Dashboard, ManageComics, ComicForm,
      │                        # ManageGenres, ManageCategories, ManageAdmins
      ├─ routes/AdminRoute.jsx # redirects to login without a session
      └─ App.jsx               # React Router setup
```

**React notes**

- The client stacks reuse the same hand-built `Stack` class. `useStack` keeps the instance in a `useRef` and bumps a counter after each `push`/`pop`, since React can't see changes inside the stack itself.
- Client stacks are saved to `sessionStorage` (as an array, bottom to top) so they survive a page refresh.
- `useNavStack` drives the in-app Back/Forward buttons: it pushes the current route before each `navigate()` and pops to go back, instead of relying on the browser's own history.
- In development, Vite proxies `/api` and `/uploads` to Express, so the session cookie works without CORS setup. For production, `npm run build` and Express serves `client/dist`.

## 8. REST API

All responses are JSON. Lists are always returned top of stack first. Admin routes require a valid session (401 otherwise).

**Public**

| Method | Path                              | Purpose                         |
| ------ | --------------------------------- | ------------------------------- |
| GET    | `/api/comics?q=&genre=&category=` | Catalog, optional search/filter |
| GET    | `/api/comics/:id`                 | One comic                       |
| GET    | `/api/genres`                     | All genres                      |
| GET    | `/api/categories`                 | All categories                  |

**Admin**

| Method              | Path                                    | Stack operation                                        |
| ------------------- | --------------------------------------- | ------------------------------------------------------ |
| POST                | `/api/admin/login`                      | Search `adminStack`                                    |
| POST                | `/api/admin/logout`                     | —                                                      |
| GET                 | `/api/admin/stats`                      | `size()` + `peek()` of each stack                      |
| POST                | `/api/admin/comics`                     | `push`                                                 |
| DELETE              | `/api/admin/comics/top`                 | `pop`                                                  |
| DELETE              | `/api/admin/comics/:id`                 | Temp-stack remove                                      |
| PUT                 | `/api/admin/comics/:id`                 | Temp-stack edit                                        |
| POST / DELETE / PUT | `/api/admin/genres`, `/top`, `/:id`     | Same pattern for genres                                |
| POST / DELETE / PUT | `/api/admin/categories`, `/top`, `/:id` | Same pattern for categories                            |
| GET / POST / DELETE | `/api/admin/admins`, `/top`, `/:id`     | Same pattern for admins (no edit of others' passwords) |

Temp-stack remove and edit return a `steps` array (e.g. `["pop #12 → temp", "pop #11 → target removed", "push #12 ← temp"]`) for the stack visualizer (A-12).

## 9. Pages

| Page              | Side  | Main content                                                                                             |
| ----------------- | ----- | -------------------------------------------------------------------------------------------------------- |
| Home / Catalog    | User  | Search bar, genre + category filters, comic cards top-first, Recently Viewed panel, Back/Forward buttons |
| Comic details     | User  | Cover, all fields, "Add to reading pile" button                                                          |
| Reading pile      | User  | Pile top-first, "Read next", "Peek", "Clear"                                                             |
| Admin login       | Admin | Username, password                                                                                       |
| Dashboard         | Admin | Stack sizes and top items; links to each manager                                                         |
| Manage comics     | Admin | Table top-first, Add, Pop top, Edit, Remove, stack visualizer                                            |
| Comic form        | Admin | Add/edit fields, cover upload, genre + category dropdowns                                                |
| Manage genres     | Admin | List top-first, Add, Pop top, Edit, Remove                                                               |
| Manage categories | Admin | Same as genres                                                                                           |
| Manage admins     | Admin | List top-first, Add, Pop top, Remove                                                                     |

## 10. Design direction

The system uses the **Clean minimal** style: white space, soft-colored covers, one blue accent, and filters in a left column. See direction D in [Style Directions](https://claude.ai/artifact/GpUdQP6fKAPRVj83kKsfGd).

| Decision     | Choice                                                                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Styling      | Tailwind CSS v4; colors and fonts set as theme tokens with `@theme` in `client/src/index.css`                                             |
| Color mode   | Light + dark toggle (a `dark` class on `<html>`, set up with `@custom-variant dark`), saved in `localStorage`, defaults to the OS setting |
| Admin look   | Same colors and fonts as the user side, but calmer: plain tables, forms and cards, no decorative effects                                  |
| Visual style | Clean minimal (direction D)                                                                                                               |

**Theme tokens**

| Token     | Light   | Dark    | Used for                          |
| --------- | ------- | ------- | --------------------------------- |
| `bg`      | #FFFFFF | #111214 | Page background                   |
| `surface` | #F4F4F5 | #1B1C1F | Inputs, buttons, panels           |
| `border`  | #ECECEC | #2A2B2F | Dividers, card outlines           |
| `text`    | #1A1A1A | #EDEDED | Main text                         |
| `muted`   | #6B6B6B | #A1A1A6 | Secondary text, labels            |
| `accent`  | #2F5BEA | #7C9BFF | Links, selected filter, TOP badge |
| `danger`  | #C42B1C | #FF7B6E | Remove / pop actions              |

- **Font**: Manrope (Google Fonts), weights 400/500/700/800. Page title 34 px/800, card title 15 px/700, body 15 px, labels 12 px/700 uppercase.
- **Shape**: 10 px corner radius on cards, inputs and buttons; 6 px on badges.
- **Spacing**: 8 px scale; 40 px page margins on desktop, 16 px on phone.
- **Grid**: catalog 4 columns on desktop, 2 on tablet, 1 on phone; the filter column becomes a drawer on phone.
- **Covers**: real cover images when uploaded; a soft pastel block when missing.

**Stack visibility (all directions)**

- Every comic card carries a position badge (`#1 TOP`, `#2`, ...), so the LIFO order shows at a glance.
- Recently viewed and the reading pile always list the top item first and label it "Top".
- The admin stack visualizer (A-12) uses the same badge style for the main and temp stacks.

**Shared components**: `ComicCard`, `StackBadge`, `FilterBar`, `RecentPanel`, `ReadingPileCard`, `NavButtons`, `ThemeToggle`, `StackVisualizer`, `ConfirmDialog`.

**Accessibility**: text contrast at least 4.5:1 in both modes, touch targets at least 44 px, real buttons and labels, icon buttons with `aria-label`.

## 11. Non-functional requirements and validation

- **LIFO integrity**: no code outside `Stack.js` may read or change nodes directly; all access goes through `push`, `pop`, `peek`, `isEmpty`, `size`, `toArray`.
- **Underflow**: `pop()` or `peek()` on an empty stack throws `StackUnderflowError`; the API returns 400 "Stack is empty".
- **Consistency**: after any temp-stack operation, the main stack has the same order as before (minus the removed item). A failed save rolls the in-memory stack back.
- **Security**: passwords hashed with bcrypt; admin routes protected by middleware; inputs escaped to prevent XSS; parameterized SQL queries only.
- **Validation**: required fields checked on client and server; release year 1900 to current year; cover JPG/PNG, max 2 MB; names max lengths as in section 4.
- **Performance**: catalog loads in under 2 s with 500 comics.
- **Usability**: responsive layout (works on phone and desktop); confirm dialogs before any remove or pop.
- **Errors**: friendly messages on screen; details logged to the server console.

## 12. Test cases

| ID   | Steps                                                   | Expected result                                                                  |
| ---- | ------------------------------------------------------- | -------------------------------------------------------------------------------- |
| T-01 | Push A, B, C onto an empty stack; pop once              | Returns C; size 2; peek is B                                                     |
| T-02 | Pop an empty stack                                      | `StackUnderflowError`; API returns 400                                           |
| T-03 | Admin adds comic "X"                                    | X shows first in the user catalog with position #1                               |
| T-04 | Stack A, B, C, D (D on top); remove B                   | Order is D, C, A; visualizer shows pop D, pop C, pop B (removed), push C, push D |
| T-05 | Edit C's title in T-04's result                         | C keeps its position between D and A                                             |
| T-06 | Remove an ID that doesn't exist                         | "Not found"; stack unchanged                                                     |
| T-07 | Restart the server                                      | All four stacks reload in the same order                                         |
| T-08 | View comics 1, 2, 3, then 1 again                       | Recently viewed shows 1, 3, 2 (no duplicates)                                    |
| T-09 | View 11 comics                                          | Recently viewed holds the latest 10 only                                         |
| T-10 | Catalog → Details → Pile, then Back twice, Forward once | Lands on Catalog, then Details                                                   |
| T-11 | Add comics P, Q to pile; Read next                      | Opens Q; pile now holds P                                                        |
| T-12 | Remove a genre used by 3 comics                         | Blocked with "3 comics use this genre"                                           |
| T-13 | Admin tries to remove the last admin or themselves      | Blocked with an error                                                            |
| T-14 | Open `/admin` without logging in                        | Redirected to login                                                              |
| T-15 | Search "spi" with genre filter Action                   | Only Action comics whose title or author contains "spi", in stack order          |

The system is accepted when all 15 tests pass and the instructor can see stack order and LIFO steps on screen.

## 13. Open questions

- [ ] **Removing a non-top item**: is the temp-stack method (pop to a temp stack, remove, push back) allowed, or may admins only ever pop the top item?
- [ ] **Database**: SQLite (decided).
- [ ] **Stack implementation**: linked list assumed. Does your instructor require an array with a `top` index instead?
- [ ] **Capacity limit**: should stacks have a max size (overflow handling)?
- [ ] **Front end**: React + Vite + Tailwind (decided).
- [ ] **Recently viewed limit**: is 10 items right?
- [ ] **Time budget**: 3–4 hours (decided; see section 14).

## 14. Build plan (3–4 hours)

The remaining build is time-boxed to about 4 hours with SQLite. It keeps every stack feature and cuts the extras, so the graded part (LIFO stacks working and visible on screen) is never at risk.

| #   | Milestone                                          | Tier                                     | Time box             | Status |
| --- | -------------------------------------------------- | ---------------------------------------- | -------------------- | ------ |
| M0  | Setup                                              | Checklist                                | —                    | Done   |
| M1  | Stack core                                         | Full                                     | —                    | Done   |
| M2  | SQLite persistence + seed data                     | Full                                     | 40 min               | Next   |
| M3  | Public API + catalog                               | Light                                    | 50 min               |        |
| M4  | Recently viewed, reading pile, Back/Forward        | Light                                    | 40 min               |        |
| M5  | Admin: login + one manage page for all four stacks | Full (auth, admin guards), Light (pages) | 70 min               |        |
| M6  | Visualizer step list                               | Light                                    | 15 min               |        |
| M7  | Check + demo                                       | Checklist                                | 20 min               |        |
|     | **Total**                                          |                                          | **about 3 h 55 min** |        |

### M2 — SQLite persistence · Full · 40 min

- [ ] `db/database.js`: open `server/cbis.db` with Node's built-in `node:sqlite`, run `db/schema.sql` on start
- [ ] `services/persistence.js`: load each table `ORDER BY stack_position` and push in order; save a stack in one transaction (bottom = 1, top = size)
- [ ] `services/stackStore.js`: the four stacks; seed 8–10 comics, 7 genres, 5 categories and the `.env` admin when empty
- [ ] Restore the in-memory stack from a snapshot if a save fails

Done when: T-07 passes (restart keeps the same order).

### M3 — Public API and catalog · Light · 50 min

- [ ] `GET /api/comics?q=&genre=&category=`, `/api/comics/:id`, `/api/genres`, `/api/categories`
- [ ] Catalog page like mockup D: header, genre list, category select, search, grid with `#1 TOP` badges
- [ ] Comic details page; empty states

Done when: T-15 passes.

### M4 — Client stacks · Light · 40 min

- [ ] Copy `Stack.js` + `ListNode.js` to the client; `useStack` saves to `sessionStorage`
- [ ] Recently viewed panel (limit 10, no duplicates, Clear)
- [ ] Reading pile page (Read next, Peek, Clear) and Back/Forward buttons

Done when: T-08 to T-11 pass.

### M5 — Admin · Full for auth and admin guards, Light for pages · 70 min

- [ ] Login/logout with `express-session` + `bcrypt`; `requireAdmin`; `AdminRoute`
- [ ] One `ManageList` page reused for comics, genres, categories and admins: table top-first, Push, Pop top, Edit, Remove
- [ ] Comic form with text fields and genre/category selects (no image upload)
- [ ] Block removing yourself or the last admin

Done when: T-03, T-13, T-14 pass.

### M6 — Visualizer step list · Light · 15 min

- [ ] After a mid-stack remove or edit, show the returned `steps` as a numbered list beside the table

Done when: removing #4 of 8 lists 7 steps.

### M7 — Check and demo · Checklist · 20 min

- [ ] Run the kept test cases; check light and dark mode
- [ ] Practice a 5-minute demo: push, pop, mid-stack remove, recently viewed, Back/Forward, reading pile

### Cut to fit 3–4 hours

| Cut                                          | Affects          | Add back later                                           |
| -------------------------------------------- | ---------------- | -------------------------------------------------------- |
| MySQL → SQLite                               | §4, §7           | SQL and tables stay the same, so switching back is small |
| Cover image uploads                          | A-03, §7 Uploads | Pastel blocks instead; about 1 h                         |
| Dashboard                                    | A-02             | About 30 min                                             |
| Animated visualizer (Prev / Next / Play)     | A-12             | Plain step list instead; about 1 h                       |
| Genre/category in-use check, duplicate names | A-09, A-13, T-12 | About 30 min                                             |
| Phone filter drawer                          | §10 Grid         | Filters stack above the grid instead                     |

## 15. Development workflow (lightweight spec-driven)

This document says what the whole system does. Each milestone gets a short spec file in `specs/` that says what "done" means. How much spec a milestone gets depends on how costly a bug there would be.

| Tier      | Used for                                    | Milestone spec holds                       | Tests                                            |
| --------- | ------------------------------------------- | ------------------------------------------ | ------------------------------------------------ |
| Full      | Stack core, persistence, auth and guards    | Goal, rules, edge cases, acceptance checks | Written before the code                          |
| Light     | Screens and routes built from working parts | Goal, 3–6 checks, links to this spec       | Only the T-xx cases, by hand or a quick API test |
| Checklist | Setup and polish                            | Boxes to tick                              | None                                             |

**Loop per milestone**: spec → plan (files to touch, 10 lines max) → build (Full: tests first) → check "Done when" → tick boxes and commit `M<n>: …`.

**Repo files that drive it**

- `CLAUDE.md` — project rules for Claude: the LIFO rule, the tech stack, and a do-not-add list (no TypeScript, ORM, Redux, component library, Docker, extra layers, extra dependencies, or features outside this spec; no UI snapshot tests).
- `specs/README.md` — tiers, milestone table and the loop.
- `specs/M0-setup.md` … `specs/M7-polish.md` — one file per milestone, each with a Skip list for what not to build.
- `docs/SPEC.md` — this document, exported as Markdown, so Claude can read it in the repo.

A change to behavior (a new field, rule or page) gets a one-line note in the milestone file and an edit here. Anything smaller just gets built.
