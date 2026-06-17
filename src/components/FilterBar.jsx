import React from 'react';
import { Star, Clock, Truck, ShieldCheck } from 'lucide-react';

export default function FilterBar({ 
  sortBy, 
  setSortBy, 
  filters, 
  toggleFilter, 
  resultsCount 
}) {
  return (
    <div className="filter-bar">
      {/* Active Results Count */}
      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>
        {resultsCount} {resultsCount === 1 ? 'restaurant' : 'restaurants'} near you
      </div>

      {/* Filter Toggles */}
      <div className="filters-group">
        <button 
          className={`filter-btn ${filters.vegOnly ? 'active' : ''}`}
          onClick={() => toggleFilter('vegOnly')}
        >
          <div style={{
            display: 'inline-block',
            width: '10px',
            height: '10px',
            border: '1.5px solid var(--green)',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '2px'
          }}>
            <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--green)' }} />
          </div>
          Veg Only
        </button>

        <button 
          className={`filter-btn ${filters.topRated ? 'active' : ''}`}
          onClick={() => toggleFilter('topRated')}
        >
          <Star size={13} fill={filters.topRated ? "currentColor" : "none"} />
          Ratings 4.2+
        </button>

        <button 
          className={`filter-btn ${filters.fastDelivery ? 'active' : ''}`}
          onClick={() => toggleFilter('fastDelivery')}
        >
          <Clock size={13} />
          Fast Delivery (&lt; 25 mins)
        </button>

        <button 
          className={`filter-btn ${filters.freeDelivery ? 'active' : ''}`}
          onClick={() => toggleFilter('freeDelivery')}
        >
          <Truck size={13} />
          Free Delivery
        </button>
      </div>

      {/* Sorting Dropdown */}
      <div>
        <select 
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort restaurants by"
        >
          <option value="relevance">Sort by: Relevance</option>
          <option value="rating">Rating: High to Low</option>
          <option value="deliveryTime">Delivery Time: Fast First</option>
          <option value="costLow">Cost: Low to High</option>
          <option value="costHigh">Cost: High to Low</option>
        </select>
      </div>
    </div>
  );
}
