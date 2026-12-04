# My Time at Sandrock: Dish & Recipe Finder

Static page. A single filterable, sortable, searchable table of every dish: type (Buff/Health/Stamina), effect, cooking station, method, ingredients, and how to get the recipe. Filter by type, station, method, or a specific ingredient to find every dish that uses it, or search by name.

## Data

Parsed from `../source_bloxodes.html` (page 1, 76 dishes: Buff + Health) and `../source_bloxodes_page2.html` (page 2, 29 dishes: Stamina) — both bloxodes.com, "All 105 Dishes and How to Cook Them in My Time at Sandrock", https://bloxodes.com/wiki/my-time-at-sandrock/dishes, fetched 2026-12-04; page itself says "Updated on November 12, 2026" — via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

105 dishes total: 48 Buff, 28 Health, 29 Stamina. Zero parse anomalies; the counts match the source's own per-section totals exactly. Two source gaps preserved as-is rather than guessed: Barbecue Scallop and Sand Roll are purchased as prepared dishes, with "-" for cooking station, method, and ingredients in the source — stored as `null`, not fabricated. Several "How to Get the Recipe" entries were truncated behind a "Read more" button in the source HTML; the parser strips that button's markup and keeps the full underlying text (e.g. Elsie's Love Cake) rather than the truncated snippet.

## Files

- `index.html` — the page
- `data.js` — the 105 dishes' data (also usable from Node via `module.exports`)
- `test.js` — known-answer tests, run with `node test.js`

## Caveat

Single source. Verify in game.
