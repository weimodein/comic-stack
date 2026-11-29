# M5 — Admin

**Tier:** Full for auth + admin guards · Light for the pages · **Time box:** 70 min · **Spec:** SPEC §6, §8 Admin, §11

## Full: auth and guards (tests first)
- [x] `POST /api/admin/login`: find the username in the admins stack (`findAll`), `bcrypt.compare`; 401 on failure
- [x] `express-session`, httpOnly cookie, 30-minute idle timeout; `requireAdmin` → 401
- [x] Never send `password_hash` to the client
- [x] Removing yourself or the last admin → 409 (T-13)
- [x] Pop on an empty stack → 400 "Stack is empty"

## Light: pages
- [x] Login page; `AdminRoute` redirects to login (T-14)
- [x] ONE `ManageList` page for comics, genres, categories and admins (by route param): table top-first with badges, Push, Pop top, Edit, Remove, confirm before remove/pop
- [x] Forms: comic (text fields + genre/category selects), genre/category (name), admin (username + password)
- [x] Admin nav: Comics, Genres, Categories, Admins, Log out

## Done when
- [x] T-03 add comic X → shows first in the user catalog as #1
- [x] T-13 and T-14 pass

## Skip
Dashboard, image upload, genre/category in-use check, duplicate-name checks, roles, password reset, audit log.
(Duplicate names still fail safely: the database's UNIQUE rule rejects them → show "Already exists".)

## Notes
- Duplicate comic title: the push still goes through and the response has a `warning` that the page shows (asked for by the user, A-13).
- Admin routes are generic: `/api/admin/:kind` for comics, genres, categories and admins. Admins have no PUT, and `GET /api/admin/me` lets `AdminRoute` check the session.
- A session whose admin has been removed is treated as logged out.
- Remove and edit return `steps` as `{ op, text }`, so M6 can highlight the `remove`/`update` step.
- Admin pages have their own header (`AdminHeader`): brand + ADMIN tag, Comics/Genres/Categories/Admins, username, theme, View site, Log out. The user header is hidden on /admin/*.
