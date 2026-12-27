import IngredientList from './IngredientList.jsx';

export default function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  return (
    <article className="card">
      <div
        className="card-banner"
        style={{ background: `linear-gradient(135deg, hsl(${recipe.hue} 80% 88%), hsl(${recipe.hue} 75% 74%))` }}
        aria-hidden="true"
      >
        <span className="card-emoji">{recipe.emoji}</span>
        <span className="card-category">{recipe.category}</span>
      </div>

      <button
        type="button"
        className={isFavourite ? 'fav-button fav-button-active' : 'fav-button'}
        aria-pressed={isFavourite}
        aria-label={isFavourite ? `Remove ${recipe.title} from favourites` : `Add ${recipe.title} to favourites`}
        title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
        onClick={() => onToggleFavourite(recipe.id)}
      >
        {isFavourite ? '♥' : '♡'}
      </button>

      <div className="card-body">
        <h2>{recipe.title}</h2>
        <p className="card-meta">
          <span>⏱ {recipe.timeMinutes} min</span>
          <span>· {recipe.difficulty}</span>
          <span>· Serves {recipe.servings}</span>
        </p>
        <p className="card-description">{recipe.description}</p>
        <IngredientList ingredients={recipe.ingredients} />
      </div>
    </article>
  );
}
