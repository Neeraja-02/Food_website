import React, { useState, useMemo } from 'react';
import { ArrowLeft, Star, Clock, Heart, Search, Check } from 'lucide-react';

export default function RestaurantDetail({
  restaurant,
  onBack,
  cart,
  addToCart,
  removeFromCart
}) {
  const [menuSearchQuery, setMenuSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedSidebarCategory, setSelectedSidebarCategory] = useState(null);

  // Group items by category for menu layout
  const categoriesInMenu = useMemo(() => {
    const cats = new Set();
    restaurant.menu.forEach(item => {
      cats.add(item.category);
    });
    return Array.from(cats);
  }, [restaurant]);

  // Set first category as active sidebar default if not selected
  const activeSidebarCat = selectedSidebarCategory || categoriesInMenu[0];

  // Filter menu items based on veg-only toggle and search query
  const filteredMenuByCategories = useMemo(() => {
    const grouped = {};
    
    categoriesInMenu.forEach(cat => {
      const items = restaurant.menu.filter(item => {
        if (item.category !== cat) return false;
        if (vegOnly && !item.isVeg) return false;
        if (
          menuSearchQuery && 
          !item.name.toLowerCase().includes(menuSearchQuery.toLowerCase()) &&
          !item.description.toLowerCase().includes(menuSearchQuery.toLowerCase())
        ) {
          return false;
        }
        return true;
      });
      
      if (items.length > 0) {
        grouped[cat] = items;
      }
    });
    
    return grouped;
  }, [restaurant, categoriesInMenu, vegOnly, menuSearchQuery]);

  const handleSidebarClick = (category) => {
    setSelectedSidebarCategory(category);
    const element = document.getElementById(`category-sec-${category.replace(/\s+/g, '-').toLowerCase()}`);
    if (element) {
      // scroll with an offset for sticky header
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Helper to find item quantity in the cart
  const getItemQuantity = (itemId) => {
    const cartItem = cart.find(i => i.id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  return (
    <div>
      {/* Back Button */}
      <button className="back-btn" onClick={onBack}>
        <ArrowLeft size={16} />
        Back to Restaurants
      </button>

      {/* Hero Header */}
      <div className="restaurant-hero">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="restaurant-hero-img" 
        />
        <div className="restaurant-hero-overlay">
          <h2 className="hero-restaurant-name">{restaurant.name}</h2>
          <p style={{ opacity: 0.9, marginBottom: '12px', fontSize: '14px' }}>
            {restaurant.cuisines.join(', ')}
          </p>
          <div className="hero-meta">
            <span>
              <Star size={16} fill="var(--yellow)" stroke="var(--yellow)" />
              {restaurant.rating} ({restaurant.ratingCount} Ratings)
            </span>
            <span>•</span>
            <span>
              <Clock size={16} />
              {restaurant.deliveryTime} mins delivery
            </span>
            <span>•</span>
            <span>₹{restaurant.costForTwo} for two</span>
          </div>
        </div>
      </div>

      {/* Menu Filters and Controls */}
      <div className="menu-controls">
        <div className="menu-veg-toggle">
          <span>Veg Only</span>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={vegOnly} 
              onChange={() => setVegOnly(!vegOnly)} 
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="menu-search-wrapper">
          <input
            type="text"
            className="menu-search-input"
            placeholder="Search in menu..."
            value={menuSearchQuery}
            onChange={(e) => setMenuSearchQuery(e.target.value)}
          />
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        </div>
      </div>

      {/* Layout: Sidebar + Menu Content */}
      <div className="detail-layout">
        {/* Sticky Sidebar Navigation */}
        <aside className="menu-sidebar">
          <h3 className="sidebar-title">Categories</h3>
          <ul className="sidebar-menu-list">
            {categoriesInMenu.map((cat) => {
              // Only render category in sidebar if it has matching filtered items
              if (!filteredMenuByCategories[cat]) return null;
              return (
                <li
                  key={cat}
                  className={`sidebar-menu-item ${activeSidebarCat === cat ? 'active' : ''}`}
                  onClick={() => handleSidebarClick(cat)}
                >
                  {cat}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Menu Items Content */}
        <main className="menu-content">
          {Object.keys(filteredMenuByCategories).length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
              <h3>No items found matching your filters.</h3>
              <p style={{ marginTop: '8px' }}>Try adjusting your search query or toggles.</p>
            </div>
          ) : (
            Object.entries(filteredMenuByCategories).map(([category, items]) => (
              <section 
                key={category} 
                id={`category-sec-${category.replace(/\s+/g, '-').toLowerCase()}`}
                className="menu-section"
              >
                <h3 className="menu-section-title">{category} ({items.length})</h3>
                <div className="menu-item-list">
                  {items.map((item) => {
                    const qty = getItemQuantity(item.id);
                    return (
                      <div key={item.id} className="menu-item-card">
                        <div className="menu-item-info">
                          {/* Veg/Non-Veg Badge */}
                          <div className={`veg-indicator ${!item.isVeg ? 'non-veg' : ''}`} />
                          
                          <h4 className="menu-item-name">{item.name}</h4>
                          <div className="menu-item-price">₹{item.price}</div>
                          <p className="menu-item-desc">{item.description}</p>
                        </div>
                        
                        {/* Food Image and Add Controller */}
                        <div className="menu-item-img-container">
                          {item.image && (
                            <img src={item.image} alt={item.name} loading="lazy" />
                          )}
                          <div className="add-btn-wrapper">
                            {qty === 0 ? (
                              <button 
                                className="add-btn" 
                                onClick={() => addToCart(item, restaurant.id)}
                              >
                                Add
                              </button>
                            ) : (
                              <div className="quantity-controller">
                                <button 
                                  className="qty-btn" 
                                  onClick={() => removeFromCart(item.id)}
                                >
                                  -
                                </button>
                                <span className="qty-val">{qty}</span>
                                <button 
                                  className="qty-btn" 
                                  onClick={() => addToCart(item, restaurant.id)}
                                >
                                  +
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </main>
      </div>
    </div>
  );
}
