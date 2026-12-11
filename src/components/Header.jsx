export default function Header({ count }) {
  return (
    <header className="header">
      <h1>🍳 RecipeBox</h1>
      <p className="subtitle">
        {count} {count === 1 ? 'recipe' : 'recipes'} to cook, all in one box.
      </p>
    </header>
  )
}
