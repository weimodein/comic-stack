# M3 — Public API + catalog

**Tier:** Light · **Time box:** 50 min · **Spec:** SPEC §5 (U-01 – U-05, U-11), §8 Public, §10, mockup D

## Build
- [ ] `GET /api/comics?q=&genre=&category=`, `GET /api/comics/:id`, `GET /api/genres`, `GET /api/categories` (use `findAll`)
- [ ] Catalog page: header (logo, search, theme toggle, reading pile link), genre list, category select, 4-column grid
- [ ] `ComicCard` + `StackBadge` (`#1 TOP`, `#2`, …), pastel block as the cover
- [ ] Comic details page
- [ ] Empty states: "No comics yet", "No matches"

## Done when
- [ ] T-15: search "spi" + genre Action → only matching Action comics, in stack order
- [ ] Looks like mockup D; dark mode readable; 1 column on a phone (filters stack above the grid)

## Skip
No pagination, no sort options (order is always the stack), no skeleton loaders, no image uploads, no filter drawer.
