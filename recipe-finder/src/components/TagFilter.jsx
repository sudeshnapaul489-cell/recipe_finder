import React from 'react';
import './TagFilter.css';

export default function TagFilter({ tags, activeTag, onSelect }) {
  return (
    <div className="tag-filter">
      <button
        className={`filter-tag ${!activeTag ? 'active' : ''}`}
        onClick={() => onSelect(null)}
      >
        All
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          className={`filter-tag ${activeTag === tag ? 'active' : ''}`}
          onClick={() => onSelect(activeTag === tag ? null : tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
