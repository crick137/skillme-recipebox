export default function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="recipe-search">Search recipes</label>
      <input
        id="recipe-search"
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by title… e.g. pasta"
        autoComplete="off"
      />
      {query && (
        <button type="button" className="search-clear" onClick={() => onQueryChange('')} aria-label="Clear search">
          ×
        </button>
      )}
    </div>
  );
}
