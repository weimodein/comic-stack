# M3 — Public API + catalog

**Tier:** Light · **Spec:** SPEC §5 (U-01 – U-05, U-11), §8 Public, §10, mockup D

## Build
- [ ] `GET /api/comics?q=&genre=&category=`, `GET /api/comics/:id`, `GET /api/genres`, `GET /api/categories` (use `findAll`)
- [ ] Catalog page: header (logo, search, theme toggle, reading pile link), genre list, category select, 4-column grid
- [ ] `ComicCard` + `StackBadge` (`#1 TOP`, `#2`, …), soft pastel block when there's no cover
- [ ] Comic details page
- [ ] Empty states: "No comics yet", "No matches"

## Done when
- [ ] T-15: search "spi" + genre Action → only matching Action comics, in stack order
- [ ] Catalog looks like mockup D in light mode and has readable dark mode
- [ ] Works at phone width (1 column)

## Skip
No pagination, no sorting options (order is always the stack), no skeleton loaders.
