export default function FilterBar({
  categories,
  activeCategory,
  onCategoryChange,
  favouritesOnly,
  onFavouritesOnlyChange,
  favouriteCount,
  onClearAll,
  isFiltered,
}) {
  return (
    <div className="filter-bar">
      <div className="category-group" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={category === activeCategory ? 'chip chip-active' : 'chip'}
            aria-pressed={category === activeCategory}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <label className="fav-switch">
        <input
          type="checkbox"
          role="switch"
          checked={favouritesOnly}
          onChange={(event) => onFavouritesOnlyChange(event.target.checked)}
        />
        <span aria-hidden="true">♥</span> Favourites only ({favouriteCount})
      </label>

      <button type="button" className="clear-all" onClick={onClearAll} disabled={!isFiltered}>
        Clear all
      </button>
    </div>
  );
}
