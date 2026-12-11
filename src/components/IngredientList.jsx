export default function IngredientList({ ingredients }) {
  return (
    <ul className="ingredients">
      {ingredients.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
