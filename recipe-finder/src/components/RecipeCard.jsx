import React from 'react';
import './RecipeCard.css';

const TYPE_LABELS = { veg: 'Vegetarian', meat: 'Meat', fish: 'Seafood' };

export default function RecipeCard({ recipe, onClick }) {
  return (
    <div className="recipe-card" onClick={() => onClick(recipe)}>
      <div className={`recipe-thumb thumb-${recipe.type}`}>
        <span>{recipe.emoji}</span>
      </div>
      <div className="recipe-body">
        <h3 className="recipe-title">{recipe.name}</h3>
        <div className="recipe-meta">
          <span className="time">⏱ {recipe.time}</span>
          <span className={`badge badge-${recipe.type}`}>{TYPE_LABELS[recipe.type]}</span>
        </div>
        <div className="recipe-tags">
          {recipe.tags.map(tag => (
            <span key={tag} className="tag-chip">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
