import React, { useState, useMemo } from 'react';
import { recipes, allTags } from './data/recipes';
import RecipeCard from './components/RecipeCard';
import RecipeModal from './components/RecipeModal';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';
import './App.css';

export default function App() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState(null);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return recipes.filter((r) => {
      const matchSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.ingredients.some((i) => i.toLowerCase().includes(q)) ||
        r.tags.some((t) => t.toLowerCase().includes(q));
      const matchTag = !activeTag || r.tags.includes(activeTag);
      return matchSearch && matchTag;
    });
  }, [search, activeTag]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">🍽️</div>
          <div>
            <h1 className="app-title">Recipe Finder</h1>
            <p className="app-subtitle">Discover your next favourite dish</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="controls">
          <SearchBar value={search} onChange={setSearch} />
          <TagFilter tags={allTags} activeTag={activeTag} onSelect={setActiveTag} />
        </div>

        {filtered.length > 0 ? (
          <>
            <p className="result-count">{filtered.length} recipe{filtered.length !== 1 ? 's' : ''}</p>
            <div className="recipe-grid">
              {filtered.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelected} />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <span className="empty-emoji">🥲</span>
            <p>No recipes match your search.</p>
            <button className="empty-btn" onClick={() => { setSearch(''); setActiveTag(null); }}>
              Clear filters
            </button>
          </div>
        )}
      </main>

      <RecipeModal recipe={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
