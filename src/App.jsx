import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterBar from './components/FilterBar.jsx';
import RecipeCard from './components/RecipeCard.jsx';
import { recipes, categories } from './data/recipes.js';
import {
  FAVOURITES_STORAGE_KEY,
  filterRecipes,
  parseStoredFavourites,
  toggleFavourite,
} from './filtering.js';

function loadFavourites() {
  try {
    return parseStoredFavourites(
      window.localStorage.getItem(FAVOURITES_STORAGE_KEY),
      recipes.map((r) => r.id),
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [favouritesOnly, setFavouritesOnly] = useState(false);
  // Lazy initializer: read persisted favourites once on first render.
  const [favouriteIds, setFavouriteIds] = useState(loadFavourites);

  // Persist favourites across refreshes.
  useEffect(() => {
    try {
      window.localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favouriteIds));
    } catch {
      // Storage unavailable (private mode etc.) — favourites just won't persist.
    }
  }, [favouriteIds]);

  const visible = useMemo(
    () => filterRecipes(recipes, { query, category, favouritesOnly, favouriteIds }),
    [query, category, favouritesOnly, favouriteIds],
  );

  const isFiltered = query.trim() !== '' || category !== 'All' || favouritesOnly;

  function clearAll() {
    setQuery('');
    setCategory('All');
    setFavouritesOnly(false);
  }

  return (
    <div className="app">
      <Header total={recipes.length} favouriteCount={favouriteIds.length} />

      <main>
        <SearchBar query={query} onQueryChange={setQuery} />
        <FilterBar
          categories={categories}
          activeCategory={category}
          onCategoryChange={setCategory}
          favouritesOnly={favouritesOnly}
          onFavouritesOnlyChange={setFavouritesOnly}
          favouriteCount={favouriteIds.length}
          onClearAll={clearAll}
          isFiltered={isFiltered}
        />

        <p className="result-count" role="status" aria-live="polite">
          Showing {visible.length} of {recipes.length} recipes
          {category !== 'All' && <> in {category}</>}
          {query.trim() && <> matching “{query.trim()}”</>}
          {favouritesOnly && <> · favourites only</>}
        </p>

        {visible.length > 0 ? (
          <section className="grid" aria-label="Recipes">
            {visible.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isFavourite={favouriteIds.includes(recipe.id)}
                onToggleFavourite={(id) => setFavouriteIds((ids) => toggleFavourite(ids, id))}
              />
            ))}
          </section>
        ) : (
          <section className="empty-state" aria-label="No recipes found">
            <p className="empty-emoji" aria-hidden="true">🍽️</p>
            <h2>No recipes found</h2>
            <p>
              {favouritesOnly && favouriteIds.length === 0
                ? 'You have no favourites yet — tap the heart on a recipe to save it here.'
                : 'Nothing matches that combination. Try a different search or category.'}
            </p>
            <button type="button" className="clear-all" onClick={clearAll}>
              Clear all filters
            </button>
          </section>
        )}
      </main>

      <footer className="app-footer">
        RecipeBox · SkillMe Frontend Week 2 — Search, Filters &amp; Favourites with State
      </footer>
    </div>
  );
}
