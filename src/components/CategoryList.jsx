import React from 'react';

export default function CategoryList({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div className="category-section">
      <div className="section-title">
        <h2>What's on your mind?</h2>
      </div>
      <div className="category-list">
        {/* "All" Category Option */}
        <div 
          className={`category-card ${!selectedCategory ? 'active' : ''}`}
          onClick={() => setSelectedCategory(null)}
        >
          <div className="category-image-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-input)' }}>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--primary)' }}>ALL</span>
          </div>
          <span className="category-name">Explore All</span>
        </div>

        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className={`category-card ${selectedCategory === cat.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat.id)}
          >
            <div className="category-image-wrapper">
              <img src={cat.image} alt={cat.name} loading="lazy" />
            </div>
            <span className="category-name">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
