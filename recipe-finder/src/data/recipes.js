export const recipes = [
  {
    id: 1,
    name: "Spaghetti Aglio e Olio",
    emoji: "🍝",
    time: "20 min",
    type: "veg",
    tags: ["Italian", "Quick", "Pasta"],
    ingredients: ["Spaghetti", "Garlic", "Olive oil", "Chili flakes", "Parsley", "Parmesan"],
    steps: [
      "Boil spaghetti in salted water until al dente.",
      "Thinly slice garlic and sauté in olive oil over low heat until golden.",
      "Add chili flakes, then toss the drained pasta in the pan.",
      "Finish with fresh parsley and grated parmesan."
    ]
  },
  {
    id: 2,
    name: "Chicken Tikka Masala",
    emoji: "🍛",
    time: "45 min",
    type: "meat",
    tags: ["Indian", "Spicy", "Chicken"],
    ingredients: ["Chicken", "Yogurt", "Tomato", "Cream", "Garlic", "Ginger", "Spices"],
    steps: [
      "Marinate chicken in yogurt and spices for at least 30 minutes.",
      "Grill or pan-fry chicken pieces until charred.",
      "Make tomato-cream sauce with garlic and ginger.",
      "Simmer chicken in sauce for 10 minutes and serve."
    ]
  },
  {
    id: 3,
    name: "Avocado Toast",
    emoji: "🥑",
    time: "10 min",
    type: "veg",
    tags: ["Breakfast", "Quick", "Healthy"],
    ingredients: ["Sourdough bread", "Avocado", "Lemon", "Salt", "Chili flakes", "Eggs"],
    steps: [
      "Toast sourdough slices until golden and crisp.",
      "Mash avocado with lemon juice and a pinch of salt.",
      "Spread generously on toast and sprinkle chili flakes.",
      "Top with a fried or poached egg for extra protein."
    ]
  },
  {
    id: 4,
    name: "Salmon Teriyaki",
    emoji: "🐟",
    time: "25 min",
    type: "fish",
    tags: ["Japanese", "Healthy", "Fish"],
    ingredients: ["Salmon", "Soy sauce", "Mirin", "Sugar", "Sesame seeds", "Rice"],
    steps: [
      "Mix soy sauce, mirin, and sugar to make the teriyaki glaze.",
      "Pan-sear salmon skin-side down for 4 minutes.",
      "Flip, brush glaze, and cook for 3 more minutes.",
      "Serve over steamed rice and garnish with sesame seeds."
    ]
  },
  {
    id: 5,
    name: "Mushroom Risotto",
    emoji: "🍄",
    time: "35 min",
    type: "veg",
    tags: ["Italian", "Comfort", "Mushroom"],
    ingredients: ["Arborio rice", "Mushrooms", "Onion", "White wine", "Parmesan", "Stock"],
    steps: [
      "Sauté onion and mushrooms in butter until soft.",
      "Add arborio rice and toast for 2 minutes.",
      "Deglaze with white wine and stir until absorbed.",
      "Add warm stock ladle by ladle, stirring constantly until creamy."
    ]
  },
  {
    id: 6,
    name: "Beef Tacos",
    emoji: "🌮",
    time: "30 min",
    type: "meat",
    tags: ["Mexican", "Spicy", "Beef"],
    ingredients: ["Ground beef", "Taco shells", "Tomato", "Lettuce", "Cheddar", "Cumin", "Paprika"],
    steps: [
      "Brown ground beef in a skillet over medium-high heat.",
      "Season with cumin, paprika, salt, and pepper.",
      "Warm taco shells in the oven for 5 minutes.",
      "Assemble tacos with beef, tomato, lettuce, and cheddar."
    ]
  },
  {
    id: 7,
    name: "Mango Smoothie Bowl",
    emoji: "🥭",
    time: "10 min",
    type: "veg",
    tags: ["Breakfast", "Healthy", "Quick"],
    ingredients: ["Frozen mango", "Banana", "Coconut milk", "Granola", "Berries", "Honey"],
    steps: [
      "Blend frozen mango, banana, and coconut milk until thick and smooth.",
      "Pour into a wide bowl.",
      "Top with granola, fresh berries, and a drizzle of honey."
    ]
  },
  {
    id: 8,
    name: "Prawn Stir-Fry",
    emoji: "🍤",
    time: "20 min",
    type: "fish",
    tags: ["Asian", "Quick", "Fish"],
    ingredients: ["Prawns", "Bell peppers", "Broccoli", "Soy sauce", "Garlic", "Ginger", "Sesame oil"],
    steps: [
      "Heat oil in a wok and fry garlic and ginger until fragrant.",
      "Add prawns and cook 2 minutes per side until pink.",
      "Toss in vegetables and stir-fry for 3 minutes.",
      "Finish with soy sauce and a drizzle of sesame oil."
    ]
  }
];

export const allTags = [...new Set(recipes.flatMap(r => r.tags))];
