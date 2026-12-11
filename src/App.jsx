import Header from './components/Header.jsx'
import RecipeCard from './components/RecipeCard.jsx'
import { recipes } from './data/recipes.js'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header count={recipes.length} />
      <main className="grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </main>
      <footer className="footer">
        Built with React + Vite · Data from src/data/recipes.js
      </footer>
    </div>
  )
}

export default App
