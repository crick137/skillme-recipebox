// Pure filtering logic, kept separate from components so it can be unit-tested
// with plain Node (see tests/filtering.test.mjs).

export const FAVOURITES_STORAGE_KEY = 'recipebox:favourites:v1';

/**
 * Combine search + category + favourites-only filters.
 * @param {Array} recipes
 * @param {{query?: string, category?: string, favouritesOnly?: boolean, favouriteIds?: Iterable<string>}} filters
 */
export function filterRecipes(recipes, { query = '', category = 'All', favouritesOnly = false, favouriteIds = [] } = {}) {
  const q = query.trim().toLowerCase();
  const favs = new Set(favouriteIds);
  return recipes.filter((recipe) => {
    if (category !== 'All' && recipe.category !== category) return false;
    if (favouritesOnly && !favs.has(recipe.id)) return false;
    if (q && !recipe.title.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function toggleFavourite(favouriteIds, id) {
  const favs = new Set(favouriteIds);
  if (favs.has(id)) favs.delete(id);
  else favs.add(id);
  return [...favs];
}

/** Parse favourites from localStorage, tolerating missing/corrupt values. */
export function parseStoredFavourites(raw, validIds) {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = validIds ? new Set(validIds) : null;
    return parsed.filter((id) => typeof id === 'string' && (!valid || valid.has(id)));
  } catch {
    return [];
  }
}
