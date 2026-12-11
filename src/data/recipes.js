// Local recipe data for RecipeBox.
// Each recipe has: id, name, category, time (minutes), image, ingredients[].
// This file is the single source of truth for the cards — the UI never edits it.
export const recipes = [
  {
    id: 1,
    name: 'Rainbow Buddha Bowl',
    category: 'Healthy',
    time: 25,
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    ingredients: ['quinoa', 'chickpeas', 'avocado', 'sweet potato', 'tahini', 'lime'],
  },
  {
    id: 2,
    name: 'Fluffy Buttermilk Pancakes',
    category: 'Breakfast',
    time: 20,
    image:
      'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
    ingredients: ['flour', 'buttermilk', 'eggs', 'baking powder', 'maple syrup', 'butter'],
  },
  {
    id: 3,
    name: 'Garden Veggie Pasta',
    category: 'Vegetarian',
    time: 30,
    image:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
    ingredients: ['penne', 'cherry tomatoes', 'zucchini', 'garlic', 'basil', 'parmesan'],
  },
  {
    id: 4,
    name: 'Classic Margherita Pizza',
    category: 'Italian',
    time: 40,
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    ingredients: ['pizza dough', 'tomato sauce', 'mozzarella', 'basil', 'olive oil'],
  },
  {
    id: 5,
    name: 'Tomato Basil Soup',
    category: 'Soup',
    time: 35,
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
    ingredients: ['tomatoes', 'onion', 'garlic', 'vegetable stock', 'basil', 'cream'],
  },
  {
    id: 6,
    name: 'Smash Burger with Fries',
    category: 'Fast Food',
    time: 25,
    image:
      'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80',
    ingredients: ['beef patties', 'brioche buns', 'cheddar', 'lettuce', 'pickles', 'potatoes'],
  },
  {
    id: 7,
    name: 'Strawberry Cream Dessert',
    category: 'Dessert',
    time: 15,
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    ingredients: ['strawberries', 'cream', 'sugar', 'vanilla', 'sponge cake'],
  },
  {
    id: 8,
    name: 'Pan-Seared Salmon',
    category: 'Seafood',
    time: 30,
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    ingredients: ['salmon fillets', 'lemon', 'garlic', 'dill', 'olive oil', 'asparagus'],
  },
]
