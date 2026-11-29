# M3 — Public API + catalog

**Tier:** Light · **Status:** Done · **Time box:** 50 min · **Spec:** SPEC §5 (U-01 – U-05, U-11), §8 Public, §10, mockup D

## Build
- [x] `GET /api/comics?q=&genre=&category=`, `GET /api/comics/:id`, `GET /api/genres`, `GET /api/categories` (use `findAll`)
- [x] Catalog page: header (logo, search, theme toggle, reading pile link), genre list, category select, 4-column grid
- [x] `ComicCard` + `StackBadge` (`#1 TOP`, `#2`, …), pastel block as the cover
- [x] Comic details page
- [x] Empty states: "No comics yet", "No matches"

## Done when
- [x] T-15: search "spi" + genre Action → only matching Action comics, in stack order
- [x] Looks like mockup D; dark mode readable; 1 column on a phone (filters stack above the grid)

## Skip
No pagination, no sort options (order is always the stack), no skeleton loaders, no image uploads, no filter drawer.

## Notes
- Seed: Bone → Ultimate Spider-Man (Action) and Uzumaki → The Spirit (Drama), so T-15 shows the genre filter at work. Delete `server/cbis.db` to reseed.
- Filters live in the URL (`?q=&genre=&category=`); the header search writes `?q=` from any page.
- Each comic in the API carries `position` (its real stack position, also in filtered results) plus `genre` and `category` names.
- Badge reads `#1 TOP` (CLAUDE.md), not the mockup's `01 · TOP`. Per-genre counts from the mockup left out (not in the spec).
- `/pile` is a placeholder page until M4.
