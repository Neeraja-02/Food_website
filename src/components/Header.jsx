import React, { useState, useEffect } from 'react';
import { MapPin, Search, ShoppingBag, Sun, Moon, ChevronDown, Check } from 'lucide-react';

const LOCATIONS = [
  "Connaught Place, New Delhi",
  "Indiranagar, Bengaluru",
  "Andheri West, Mumbai",
  "Salt Lake, Kolkata",
  "Hitech City, Hyderabad"
];

export default function Header({
  cartCount,
  onCartClick,
  searchQuery,
  setSearchQuery,
  goHome,
  selectedLocation,
  setSelectedLocation
}) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);

  // Initialize theme from local storage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.body.classList.add('dark-mode');
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleLocationSelect = (loc) => {
    setSelectedLocation(loc);
    setShowLocationModal(false);
  };

  return (
    <header className="header glass">
      <div className="header-inner">
        {/* Logo Section */}
        <div className="logo-section" onClick={goHome}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="36" height="36" rx="8" fill="url(#logoGrad)" />
            <path d="M10 20C10 13.5 13.5 10 18 10C22.5 10 26 13.5 26 20C26 24 22 26.5 18 26.5C14 26.5 10 24 10 20Z" fill="white" />
            <circle cx="18" cy="18" r="4" fill="#ff4757" />
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop stopColor="#ff4757" />
                <stop offset="1" stopColor="#fc8019" />
              </linearGradient>
            </defs>
          </svg>
          <h1>BiteDash</h1>
        </div>

        {/* Location Picker */}
        <div className="location-picker-wrapper" style={{ position: 'relative' }}>
          <div className="location-picker" onClick={() => setShowLocationModal(!showLocationModal)}>
            <MapPin size={16} className="text-primary" style={{ color: 'var(--primary)' }} />
            <span style={{ fontWeight: 600 }}>{selectedLocation.split(',')[0]}</span>
            <ChevronDown size={14} />
          </div>

          {/* Location Dropdown Modal */}
          {showLocationModal && (
            <>
              <div 
                style={{
                  position: 'fixed',
                  inset: 0,
                  zIndex: 99
                }} 
                onClick={() => setShowLocationModal(false)}
              />
              <div 
                style={{
                  position: 'absolute',
                  top: '40px',
                  left: '0',
                  width: '240px',
                  backgroundColor: 'var(--bg-card)',
                  borderRadius: '12px',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border-color)',
                  zIndex: 100,
                  overflow: 'hidden',
                  padding: '8px 0',
                  animation: 'fadeIn 0.2s ease'
                }}
              >
                <div style={{ padding: '8px 16px', fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Select Delivery Location
                </div>
                {LOCATIONS.map((loc) => (
                  <div
                    key={loc}
                    onClick={() => handleLocationSelect(loc)}
                    style={{
                      padding: '10px 16px',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      backgroundColor: selectedLocation === loc ? 'var(--bg-active)' : 'transparent',
                      color: selectedLocation === loc ? 'var(--primary)' : 'var(--text-main)',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (selectedLocation !== loc) e.currentTarget.style.backgroundColor = 'var(--bg-input)';
                    }}
                    onMouseLeave={(e) => {
                      if (selectedLocation !== loc) e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <span>{loc}</span>
                    {selectedLocation === loc && <Check size={14} />}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Global Search Bar */}
        <div className="search-bar-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search restaurants, cuisines or dishes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search size={18} className="search-icon" />
        </div>

        {/* Action Controls */}
        <div className="header-actions">
          {/* Dark Mode Toggle */}
          <button className="icon-btn" onClick={toggleTheme} title="Toggle Theme">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart Icon */}
          <button className="icon-btn" onClick={onCartClick} title="View Cart">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
