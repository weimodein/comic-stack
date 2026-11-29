# M5 — Admin

**Tier:** Full for auth + guards · Light for the pages · **Spec:** SPEC §6, §8 Admin, §11

## Full: auth and guards (tests first)
- [ ] `POST /api/admin/login`: find username in `adminStack` (`findAll`), `bcrypt.compare`; 401 on failure
- [ ] `express-session`, httpOnly cookie, 30-minute idle timeout; `requireAdmin` → 401
- [ ] Genre/category in use by any comic → 409 "N comics use this genre" (T-12)
- [ ] Can't remove yourself or the last admin → 409 (T-13)
- [ ] Duplicate genre/category name or username → 409; duplicate comic title → allowed, with a warning
- [ ] Every remove/pop asks the client to confirm first (UI) and returns 400 "Stack is empty" on underflow

## Light: pages
- [ ] Login page; `AdminRoute` redirects to login (T-14)
- [ ] Manage comics: table top-first, Push comic, Pop top, Edit, Remove (matches the admin mockup)
- [ ] Comic form: all fields, genre + category selects, cover upload (`multer`, JPG/PNG ≤ 2 MB)
- [ ] ONE `ManageList` page component reused for Genres, Categories and Admins
- [ ] Admin nav: Dashboard, Comics, Genres, Categories, Admins, Log out

## Done when
- [ ] T-03 add comic X → shows first in the user catalog as #1
- [ ] T-12, T-13, T-14 pass

## Skip
No roles or permissions beyond "is admin", no password reset, no audit log.
