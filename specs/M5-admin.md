# M5 — Admin

**Tier:** Full for auth + admin guards · Light for the pages · **Time box:** 70 min · **Spec:** SPEC §6, §8 Admin, §11

## Full: auth and guards (tests first)
- [ ] `POST /api/admin/login`: find the username in the admins stack (`findAll`), `bcrypt.compare`; 401 on failure
- [ ] `express-session`, httpOnly cookie, 30-minute idle timeout; `requireAdmin` → 401
- [ ] Never send `password_hash` to the client
- [ ] Removing yourself or the last admin → 409 (T-13)
- [ ] Pop on an empty stack → 400 "Stack is empty"

## Light: pages
- [ ] Login page; `AdminRoute` redirects to login (T-14)
- [ ] ONE `ManageList` page for comics, genres, categories and admins (by route param): table top-first with badges, Push, Pop top, Edit, Remove, confirm before remove/pop
- [ ] Forms: comic (text fields + genre/category selects), genre/category (name), admin (username + password)
- [ ] Admin nav: Comics, Genres, Categories, Admins, Log out

## Done when
- [ ] T-03 add comic X → shows first in the user catalog as #1
- [ ] T-13 and T-14 pass

## Skip
Dashboard, image upload, genre/category in-use check, duplicate-name checks, roles, password reset, audit log.
(Duplicate names still fail safely: the database's UNIQUE rule rejects them → show "Already exists".)
