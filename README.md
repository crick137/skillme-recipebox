# RecipeBox 🍳

SkillMe Frontend Engineer Internship — Week 1: Recipe Cards with Components & Props.

A React + Vite app that renders 8 recipe cards from a local data file. Each card
shows a photo, category, cooking time and an ingredient list.

## How to run

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # production build into dist/
```

## What I learned

- Splitting a UI into reusable components (`Header`, `RecipeCard`,
  `IngredientList`) and passing data down with props.
- Keeping data in one place: all recipes live in `src/data/recipes.js` and the
  UI only reads from it — the data file is never mutated by the app.
- Responsive layout with CSS Grid (`repeat(auto-fill, minmax(280px, 1fr))`)
  so the cards reflow from 1 column on phones to 3 on desktop.
- Verifying the production build (`npm run build`) and checking the preview
  server actually serves the page.
