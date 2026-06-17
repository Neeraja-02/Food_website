import React from 'react';
import { Star, Clock } from 'lucide-react';

export default function RestaurantCard({ restaurant, onClick }) {
  const {
    name,
    cuisines,
    rating,
    deliveryTime,
    distance,
    costForTwo,
    image,
    offers,
    featured
  } = restaurant;

  // Determine rating badge category
  const isExcellent = rating >= 4.4;

  return (
    <div className="restaurant-card" onClick={onClick}>
      {/* Restaurant Banner Image */}
      <div className="card-image-container">
        <img src={image} alt={name} loading="lazy" />
        <div className="card-overlay">
          {featured && <span className="featured-badge">Featured</span>}
          {offers && <span className="offer-tag">{offers}</span>}
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="card-details">
        <div className="card-header-row">
          <h3 className="restaurant-name">{name}</h3>
          <div className={`rating-badge ${!isExcellent ? 'poor' : ''}`}>
            <span>{rating}</span>
            <Star size={11} fill="white" />
          </div>
        </div>

        {/* Cuisines */}
        <div className="cuisines-row">
          {cuisines.join(', ')}
        </div>

        {/* Meta Info */}
        <div className="meta-row">
          <div className="meta-item">
            <Clock size={14} />
            <span>{deliveryTime} mins</span>
          </div>
          <div>•</div>
          <div>{distance}</div>
          <div>•</div>
          <div>₹{costForTwo} for two</div>
        </div>
      </div>
    </div>
  );
}
