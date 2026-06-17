import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import CategoryList from './components/CategoryList';
import FilterBar from './components/FilterBar';
import RestaurantCard from './components/RestaurantCard';
import RestaurantDetail from './components/RestaurantDetail';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import { categories, restaurants } from './data/mockData';

export default function App() {
  // Navigation & Page State
  const [activeRestaurantId, setActiveRestaurantId] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  
  // Header and Search States
  const [selectedLocation, setSelectedLocation] = useState("Connaught Place, New Delhi");
  const [searchQuery, setSearchQuery] = useState('');
  
  // Home Page Filtering and Sorting
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState({
    vegOnly: false,
    topRated: false,
    fastDelivery: false,
    freeDelivery: false
  });

  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Derive active restaurant details
  const activeRestaurant = useMemo(() => {
    return restaurants.find(r => r.id === activeRestaurantId) || null;
  }, [activeRestaurantId]);

  // Navigate back to homepage
  const handleGoHome = () => {
    setActiveRestaurantId(null);
    setActiveOrder(null);
    setSearchQuery('');
    setSelectedCategory(null);
  };

  // Add Item to Cart (Handles multi-restaurant verification)
  const handleAddToCart = (item, restaurantId) => {
    // Check if the item belongs to a different restaurant than what is already in cart
    const existingDifferentRestaurant = cart.find(i => i.restaurantId !== restaurantId);
    
    if (existingDifferentRestaurant) {
      const confirmClear = window.confirm(
        "Your cart contains items from a different restaurant. Would you like to discard those items and add items from this restaurant instead?"
      );
      if (confirmClear) {
        setCart([{ ...item, quantity: 1, restaurantId }]);
      }
      return;
    }

    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id);
      if (existingItem) {
        return prevCart.map(i => 
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1, restaurantId }];
    });
  };

  // Remove Item from Cart
  const handleRemoveFromCart = (itemId) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === itemId);
      if (!existingItem) return prevCart;
      
      if (existingItem.quantity === 1) {
        return prevCart.filter(i => i.id !== itemId);
      }
      
      return prevCart.map(i => 
        i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  // Handle Order Placement (Triggers Order Tracker page)
  const handlePlaceOrder = (orderDetails) => {
    const restaurantForOrder = restaurants.find(r => r.id === cart[0]?.restaurantId);
    setActiveOrder({
      ...orderDetails,
      restaurant: restaurantForOrder
    });
    setCart([]);
    setIsCartOpen(false);
  };

  // Toggle Filters
  const handleToggleFilter = (key) => {
    setFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Helper matching categories to restaurant cuisines
  const categoryMatches = (restaurant, catId) => {
    if (!catId) return true;
    const cuisinesLower = restaurant.cuisines.map(c => c.toLowerCase());
    
    switch (catId) {
      case 'pizza':
        return cuisinesLower.includes('pizza') || cuisinesLower.includes('italian');
      case 'biryani':
        return cuisinesLower.includes('biryani');
      case 'burgers':
        return cuisinesLower.includes('burgers') || cuisinesLower.includes('fast food');
      case 'rolls':
        return cuisinesLower.includes('rolls') || cuisinesLower.includes('wraps');
      case 'chinese':
        return cuisinesLower.includes('chinese') || cuisinesLower.includes('momos') || cuisinesLower.includes('momo') || cuisinesLower.includes('tibetan');
      case 'south-indian':
        return cuisinesLower.includes('south indian');
      case 'healthy':
        return cuisinesLower.includes('salads') || cuisinesLower.includes('healthy food') || cuisinesLower.includes('sandwiches');
      case 'desserts':
        return cuisinesLower.includes('desserts') || cuisinesLower.includes('waffles');
      default:
        return false;
    }
  };

  // Filter and Sort Restaurants for Home Grid
  const processedRestaurants = useMemo(() => {
    let result = [...restaurants];

    // Filter by Category
    if (selectedCategory) {
      result = result.filter(r => categoryMatches(r, selectedCategory));
    }

    // Filter by Search Query (Name, Cuisines, or menu dishes)
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(r => {
        const matchesName = r.name.toLowerCase().includes(q);
        const matchesCuisines = r.cuisines.some(c => c.toLowerCase().includes(q));
        const matchesMenu = r.menu.some(item => 
          item.name.toLowerCase().includes(q) || 
          item.description.toLowerCase().includes(q)
        );
        return matchesName || matchesCuisines || matchesMenu;
      });
    }

    // Filter Toggles
    if (filters.vegOnly) {
      // Checked if restaurant has veg dishes (all have veg options in our mock)
      result = result.filter(r => r.tags.includes("Pure Veg") || r.tags.includes("Pure Veg Option"));
    }
    if (filters.topRated) {
      result = result.filter(r => r.rating >= 4.4);
    }
    if (filters.fastDelivery) {
      result = result.filter(r => r.deliveryTime <= 22);
    }
    if (filters.freeDelivery) {
      result = result.filter(r => r.offers.toLowerCase().includes('free') || r.offers.toLowerCase().includes('buy 1 get 1'));
    }

    // Sorting
    switch (sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'deliveryTime':
        result.sort((a, b) => a.deliveryTime - b.deliveryTime);
        break;
      case 'costLow':
        result.sort((a, b) => a.costForTwo - b.costForTwo);
        break;
      case 'costHigh':
        result.sort((a, b) => b.costForTwo - a.costForTwo);
        break;
      default:
        // Relevance (no sorting)
        break;
    }

    return result;
  }, [selectedCategory, searchQuery, filters, sortBy]);

  // Total cart items count
  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  return (
    <div className="app-container">
      {/* Shared Header */}
      <Header
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        goHome={handleGoHome}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      {/* Main Body Layout */}
      <main className="main-content">
        {activeOrder ? (
          /* Order Tracking Page */
          <OrderTracker
            orderDetails={activeOrder}
            restaurant={activeOrder.restaurant}
            onBackToHome={handleGoHome}
          />
        ) : activeRestaurant ? (
          /* Restaurant Details Page */
          <RestaurantDetail
            restaurant={activeRestaurant}
            onBack={() => setActiveRestaurantId(null)}
            cart={cart}
            addToCart={handleAddToCart}
            removeFromCart={handleRemoveFromCart}
          />
        ) : (
          /* Standard Home Directory Dashboard */
          <>
            {/* Horizontal Food Slider */}
            <CategoryList
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />

            {/* Grid Filters */}
            <FilterBar
              sortBy={sortBy}
              setSortBy={setSortBy}
              filters={filters}
              toggleFilter={handleToggleFilter}
              resultsCount={processedRestaurants.length}
            />

            {/* Restaurant Cards Grid */}
            {processedRestaurants.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                <h2>No restaurants found matching your selection.</h2>
                <p style={{ marginTop: '8px' }}>Try clearing some filters or searching for another dish!</p>
              </div>
            ) : (
              <div className="restaurant-grid">
                {processedRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onClick={() => setActiveRestaurantId(restaurant.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Side Slide Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        addToCart={handleAddToCart}
        removeFromCart={handleRemoveFromCart}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
