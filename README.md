# RecipeBox — Search, Filters & Favourites

SkillMe Frontend Engineer internship, **Week 2: Search, Filters & Favourites with State**.
Built with React + Vite, continuing the Week 1 RecipeBox app.

- **Live demo:** https://crick137.github.io/skillme-recipebox/
- **Repository:** https://github.com/crick137/skillme-recipebox (this work is on the `week2` branch)

![RecipeBox desktop](screenshots/desktop.png)

![RecipeBox mobile](screenshots/mobile.png)

## Features

- **8 recipes** across 4 categories (Breakfast, Mains, Desserts, Drinks); each card shows
  title, category, cooking time, difficulty, servings, description and ingredient chips.
- **Live search** — a controlled search box filters by title as you type, with a friendly
  empty state ("No recipes found") and a one-click reset when nothing matches.
- **Category filter buttons** — All + Breakfast / Mains / Desserts / Drinks; they combine
  with the search text (AND logic).
- **Favourites** — heart toggle on every card plus a "Favourites only" switch.
  Favourites persist in `localStorage` (`useState` lazy init + `useEffect` write),
  so they survive a page refresh.
- **Clear all** resets search, category and favourites-only in one click (favourites
  themselves are kept).
- **Live result count** — "Showing X of 8 recipes …" updates with every filter change
  (`aria-live` for screen readers).
- Responsive CSS Grid (4 columns on desktop → 1 column on mobile), semantic markup,
  labelled controls, `aria-pressed` toggles and visible focus rings.

## Week 1 → Week 2

- **Week 1:** static recipe cards with components & props (`Header`, `RecipeCard`,
  `IngredientList`) rendered from a local data file in a responsive grid.
- **Week 2:** added state — controlled search (`SearchBar`), category + favourites
  filtering (`FilterBar`), favourite toggling with `localStorage` persistence,
  result count, empty state and clear-all. Filtering logic lives in
  `src/filtering.js` as pure functions so it can be unit-tested.

## Project structure

```
src/
  App.jsx                  state: query, category, favouritesOnly, favouriteIds
  filtering.js             pure filter/toggle/storage-parsing logic
  data/recipes.js          8 recipes + category list
  components/
    Header.jsx
    SearchBar.jsx          controlled search input
    FilterBar.jsx          category chips, favourites switch, clear all
    RecipeCard.jsx         card + heart toggle
    IngredientList.jsx
tests/filtering.test.mjs   Node unit tests for the filtering logic
scripts/verify.mjs         headless-Chromium end-to-end check + screenshots
```

## Run locally

```bash
npm install
npm run dev        # dev server
npm test           # 9 unit tests (filtering logic)
npm run build      # production build to dist/
npm run preview    # preview the production build
```

Optional end-to-end verification of the built app (needs a Chromium binary;
set `CHROMIUM_PATH` if it isn't in the Playwright cache):

```bash
npm run build && node scripts/verify.mjs
```

This checks search, category filtering, combined filters, the empty state,
clear-all, and that favourites persist in `localStorage` across a reload,
then refreshes the screenshots above.

## What I learned

- Controlled inputs and lifting filter state up to `App`
- Combining multiple filters with `useMemo`
- Persisting state with `useEffect` + `localStorage`, including tolerating
  corrupt/stale stored values
- Designing empty states and live result counts
