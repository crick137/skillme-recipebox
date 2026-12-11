import IngredientList from './IngredientList.jsx'

export default function RecipeCard({ recipe }) {
  const { name, category, time, image, ingredients } = recipe
  return (
    <article className="card">
      <img className="card-image" src={image} alt={name} loading="lazy" />
      <div className="card-body">
        <div className="card-meta">
          <span className="badge">{category}</span>
          <span className="time">⏱ {time} min</span>
        </div>
        <h2 className="card-title">{name}</h2>
        <IngredientList ingredients={ingredients} />
      </div>
    </article>
  )
}
