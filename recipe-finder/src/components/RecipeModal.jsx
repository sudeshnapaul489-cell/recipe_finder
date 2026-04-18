import React, { useEffect } from 'react';
import './RecipeModal.css';

const TYPE_LABELS = { veg: 'Vegetarian', meat: 'Meat', fish: 'Seafood' };

export default function RecipeModal({ recipe, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!recipe) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        <div className={`modal-hero hero-${recipe.type}`}>
          <span className="modal-emoji">{recipe.emoji}</span>
        </div>

        <div className="modal-content">
          <div className="modal-header">
            <h2 className="modal-title">{recipe.name}</h2>
            <div className="modal-meta">
              <span className="modal-time">⏱ {recipe.time}</span>
              <span className={`badge badge-${recipe.type}`}>{TYPE_LABELS[recipe.type]}</span>
            </div>
          </div>

          <section>
            <h4 className="section-label">Ingredients</h4>
            <div className="ingredients-grid">
              {recipe.ingredients.map((ing) => (
                <span key={ing} className="ingredient-pill">{ing}</span>
              ))}
            </div>
          </section>

          <section>
            <h4 className="section-label">Steps</h4>
            <ol className="steps-list">
              {recipe.steps.map((step, i) => (
                <li key={i} className="step-item">
                  <span className="step-num">{i + 1}</span>
                  <p className="step-text">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
