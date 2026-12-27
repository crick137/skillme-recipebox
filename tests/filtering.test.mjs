import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recipes, categories } from '../src/data/recipes.js';
import { filterRecipes, toggleFavourite, parseStoredFavourites } from '../src/filtering.js';

test('dataset has at least 6 recipes and All + at least 3 categories', () => {
  assert.ok(recipes.length >= 6, `expected >=6 recipes, got ${recipes.length}`);
  assert.equal(categories[0], 'All');
  assert.ok(categories.length >= 4, `expected All + >=3 categories, got ${categories}`);
  for (const r of recipes) {
    assert.ok(r.title && r.category && r.timeMinutes && r.difficulty && r.ingredients.length >= 2);
  }
});

test('no filters shows everything', () => {
  assert.equal(filterRecipes(recipes, {}).length, recipes.length);
});

test('search live-filters by title, case-insensitive, trims space', () => {
  assert.deepEqual(filterRecipes(recipes, { query: 'pasta' }).map((r) => r.id), ['tomato-pasta']);
  assert.deepEqual(filterRecipes(recipes, { query: '  CHOCOLATE CAKE ' }).map((r) => r.id), ['chocolate-cake']);
  assert.equal(filterRecipes(recipes, { query: 'zzz-no-match' }).length, 0);
});

test('category filter', () => {
  const mains = filterRecipes(recipes, { category: 'Mains' });
  assert.ok(mains.length >= 2 && mains.every((r) => r.category === 'Mains'));
  assert.equal(filterRecipes(recipes, { category: 'All' }).length, recipes.length);
});

test('search and category combine (AND)', () => {
  assert.deepEqual(
    filterRecipes(recipes, { query: 'chicken', category: 'Mains' }).map((r) => r.id),
    ['chicken-curry'],
  );
  // Same search in the wrong category yields the empty state.
  assert.equal(filterRecipes(recipes, { query: 'chicken', category: 'Desserts' }).length, 0);
});

test('favourites-only filter + toggle round-trip', () => {
  let favs = [];
  favs = toggleFavourite(favs, 'tomato-pasta');
  favs = toggleFavourite(favs, 'matcha-latte');
  assert.deepEqual(
    filterRecipes(recipes, { favouritesOnly: true, favouriteIds: favs }).map((r) => r.id).sort(),
    ['matcha-latte', 'tomato-pasta'],
  );
  favs = toggleFavourite(favs, 'tomato-pasta'); // toggle off
  assert.deepEqual(favs, ['matcha-latte']);
  assert.equal(filterRecipes(recipes, { favouritesOnly: true, favouriteIds: [] }).length, 0);
});

test('all three filters combine', () => {
  const favs = ['tomato-pasta', 'chicken-curry', 'matcha-latte'];
  assert.deepEqual(
    filterRecipes(recipes, { query: 'c', category: 'Mains', favouritesOnly: true, favouriteIds: favs })
      .map((r) => r.id)
      .sort(),
    ['chicken-curry', 'tomato-pasta'],
  );
});

test('localStorage parse: round-trip, corrupt and stale ids tolerated', () => {
  const valid = recipes.map((r) => r.id);
  assert.deepEqual(parseStoredFavourites(JSON.stringify(['tomato-pasta']), valid), ['tomato-pasta']);
  assert.deepEqual(parseStoredFavourites(null, valid), []);
  assert.deepEqual(parseStoredFavourites('not-json{', valid), []);
  assert.deepEqual(parseStoredFavourites('{"a":1}', valid), []);
  assert.deepEqual(parseStoredFavourites(JSON.stringify(['tomato-pasta', 'deleted-recipe', 42]), valid), ['tomato-pasta']);
});

test('clear-all state (empty query, All, favourites off) restores full list', () => {
  const cleared = filterRecipes(recipes, { query: '', category: 'All', favouritesOnly: false, favouriteIds: ['x'] });
  assert.equal(cleared.length, recipes.length);
});
