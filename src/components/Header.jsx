export default function Header({ total, favouriteCount }) {
  return (
    <header className="app-header">
      <h1>🍳 RecipeBox</h1>
      <p>
        {total} recipes · {favouriteCount} favourite{favouriteCount === 1 ? '' : 's'} saved on this device
      </p>
    </header>
  );
}
