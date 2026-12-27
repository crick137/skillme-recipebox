export default function IngredientList({ ingredients }) {
  return (
    <ul className="ingredients" aria-label="Ingredients">
      {ingredients.map((ingredient) => (
        <li key={ingredient}>{ingredient}</li>
      ))}
    </ul>
  );
}
