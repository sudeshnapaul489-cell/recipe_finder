# 🍽️ Recipe Finder

A clean, responsive React app to browse and search recipes.

## Features
- Search by recipe name or ingredient
- Filter by tags (Italian, Quick, Healthy, etc.)
- Recipe detail modal with ingredients & steps
- Fully responsive

## Project Structure

```
src/
├── data/
│   └── recipes.js          # Recipe data
├── components/
│   ├── RecipeCard.jsx/css   # Individual recipe card
│   ├── RecipeModal.jsx/css  # Detail modal
│   ├── SearchBar.jsx/css    # Search input
│   └── TagFilter.jsx/css    # Tag filter buttons
├── App.jsx / App.css        # Root component
└── index.js                 # Entry point
```

## Getting Started

```bash
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Adding Recipes

Edit `src/data/recipes.js` and add a new object to the `recipes` array:

```js
{
  id: 9,
  name: "Your Recipe",
  emoji: "🥗",
  time: "15 min",
  type: "veg",          // "veg" | "meat" | "fish"
  tags: ["Healthy", "Quick"],
  ingredients: ["..."],
  steps: ["..."]
}
```
