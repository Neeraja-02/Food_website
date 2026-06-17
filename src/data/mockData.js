export const categories = [
  {
    id: "biryani",
    name: "Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "pizza",
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "burgers",
    name: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "rolls",
    name: "Rolls & Wraps",
    image: "https://up.yimg.com/ib/th/id/OIP.wYYFr49yPXFKqjjbVO9uQgHaE7?pid=Api&rs=1&c=1&qlt=95&w=177&h=117"
  },
  {
    id: "chinese",
    name: "Chinese",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "south-indian",
    name: "South Indian",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "healthy",
    name: "Salads & Healthy",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "desserts",
    name: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80"
  }
];

export const restaurants = [
  {
    id: "r1",
    name: "Behrouz Biryani",
    cuisines: ["Biryani", "North Indian", "Kebabs", "Mughlai"],
    rating: 4.5,
    ratingCount: "5K+",
    deliveryTime: 35,
    distance: "2.4 km",
    costForTwo: 500,
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    offers: "₹100 OFF with BITE100",
    tags: ["Top Brand", "Pure Veg Option"],
    featured: true,
    menu: [
      {
        id: "r1-m1",
        name: "Dum Gosht Biryani (Mutton)",
        price: 499,
        description: "Succulent mutton pieces layered with long-grain basmati rice, flavored with secret spices and cooked on dum.",
        isVeg: false,
        category: "Biryani",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r1-m2",
        name: "Subz-e-Falafel Biryani (Veg)",
        price: 349,
        description: "Golden fried falafel nuggets layered with spiced basmati rice and aromatic herbs.",
        isVeg: true,
        category: "Biryani",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r1-m3",
        name: "Murgh Tikka Kebab",
        price: 399,
        description: "Tender chicken pieces marinated in yogurt and spices, grilled to perfection in a tandoor.",
        isVeg: false,
        category: "Kebabs & Starters",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r1-m4",
        name: "Hara Bhara Kebab",
        price: 299,
        description: "Healthy and delicious spiced patties made with spinach, peas, and potatoes.",
        isVeg: true,
        category: "Kebabs & Starters",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r1-m5",
        name: "Zafrani Phirni",
        price: 129,
        description: "Classic creamy sweet pudding made of ground rice, milk, saffron, and cardamoms.",
        isVeg: true,
        category: "Desserts",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80" // fallback
      }
    ]
  },
  {
    id: "r2",
    name: "La Pino'z Pizza",
    cuisines: ["Pizza", "Italian", "Fast Food", "Beverages"],
    rating: 4.3,
    ratingCount: "10K+",
    deliveryTime: 22,
    distance: "1.8 km",
    costForTwo: 400,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    offers: "50% OFF up to ₹120",
    tags: ["Fast Delivery", "Pure Veg Option"],
    featured: true,
    menu: [
      {
        id: "r2-m1",
        name: "Cheelicious Margherita Pizza",
        price: 249,
        description: "Classic cheese loaded pizza with fresh tomato sauce and mozzarella cheese.",
        isVeg: true,
        category: "Pizzas",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r2-m2",
        name: "Chicken Tikka Lababdar Pizza",
        price: 389,
        description: "Topped with spicy chicken tikka, onions, capsicum, and premium melted mozzarella cheese.",
        isVeg: false,
        category: "Pizzas",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r2-m3",
        name: "Garlic Bread Sticks",
        price: 139,
        description: "Freshly baked garlic bread, brushed with butter, garlic, and herbs. Served with cheesy dip.",
        isVeg: true,
        category: "Sides",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1544982503-9f984c14501a?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r2-m4",
        name: "Choco Lava Cake",
        price: 99,
        description: "Chocolate cake shell filled with warm, rich liquid chocolate inside.",
        isVeg: true,
        category: "Desserts",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: "r3",
    name: "Burger King",
    cuisines: ["Burgers", "Fast Food", "Fries", "Beverages"],
    rating: 4.2,
    ratingCount: "8K+",
    deliveryTime: 18,
    distance: "1.2 km",
    costForTwo: 300,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    offers: "60% OFF up to ₹100",
    tags: ["Fast Delivery", "Kids Friendly"],
    featured: false,
    menu: [
      {
        id: "r3-m1",
        name: "Crispy Veg Burger",
        price: 79,
        description: "Our signature crispy veg patty, lettuce, and creamy mayonnaise served in a soft toasted bun.",
        isVeg: true,
        category: "Burgers",
        rating: 4.1,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r3-m2",
        name: "Whopper Chicken Burger",
        price: 189,
        description: "Flame-grilled chicken patty, juicy tomatoes, fresh lettuce, pickles, and sliced onions on a sesame seed bun.",
        isVeg: false,
        category: "Burgers",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r3-m3",
        name: "Peri Peri Fries (Medium)",
        price: 119,
        description: "Crispy golden French fries tossed in a spicy, tangy Peri Peri seasoning.",
        isVeg: true,
        category: "Sides",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r3-m4",
        name: "Cold Coffee",
        price: 89,
        description: "A rich and creamy blend of espresso, chilled milk, and sweet vanilla ice cream.",
        isVeg: true,
        category: "Beverages",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: "r4",
    name: "Subway",
    cuisines: ["Salads", "Healthy Food", "Sandwiches", "Wraps"],
    rating: 4.4,
    ratingCount: "3K+",
    deliveryTime: 25,
    distance: "3.1 km",
    costForTwo: 350,
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=800&q=80",
    offers: "Flat ₹50 OFF",
    tags: ["Pure Veg Option", "Healthy Choice"],
    featured: false,
    menu: [
      {
        id: "r4-m1",
        name: "Paneer Tikka Sub (6 inch)",
        price: 219,
        description: "Soft paneer tikka slices served with fresh veggies and custom choice of sauces on freshly baked bread.",
        isVeg: true,
        category: "Subs",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=400&q=80" // fallback
      },
      {
        id: "r4-m2",
        name: "Tandoori Chicken Sub (6 inch)",
        price: 249,
        description: "Tender tandoori chicken chunks served with crunchy vegetables and spicy tandoori mayo sauce.",
        isVeg: false,
        category: "Subs",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r4-m3",
        name: "Veggie Delite Salad",
        price: 189,
        description: "A fresh combination of lettuce, tomatoes, cucumbers, capsicum, olives, and jalapenos with customizable dressing.",
        isVeg: true,
        category: "Salads",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: "r5",
    name: "The Belgian Waffle Co.",
    cuisines: ["Waffles", "Desserts", "Beverages"],
    rating: 4.6,
    ratingCount: "7K+",
    deliveryTime: 20,
    distance: "0.8 km",
    costForTwo: 200,
    image: "https://tse4.mm.bing.net/th/id/OIP.w8F1RkNZrMgyLlJHArR5TAHaE8?pid=Api&P=0&h=180",
    offers: "Buy 1 Get 1 FREE",
    tags: ["Pure Veg", "Top Brand"],
    featured: true,
    menu: [
      {
        id: "r5-m1",
        name: "Triple Chocolate Waffle",
        price: 159,
        description: "Signature dark, milk and white chocolate melted inside a warm, freshly baked bubble waffle.",
        isVeg: true,
        category: "Waffles",
        rating: 4.9,
        image: "https://tse4.mm.bing.net/th/id/OIP.4GEryPjTvbk4eel2qyywYQHaHr?pid=Api&P=0&h=180"
      },
      {
        id: "r5-m2",
        name: "Red Velvet Waffle",
        price: 149,
        description: "Red velvet waffle with white chocolate filling and cream cheese spread. Absolutely delightful.",
        isVeg: true,
        category: "Waffles",
        rating: 4.7,
        image: "https://tse2.mm.bing.net/th/id/OIP.GpGrjM5t7dMIZ7duJodgyQHaHa?pid=Api&P=0&h=180" // fallback
      },
      {
        id: "r5-m3",
        name: "Kiki & Oreo Shake",
        price: 139,
        description: "Rich chocolate shake blended with crunchy Oreo cookies and ice cream.",
        isVeg: true,
        category: "Shakes",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },
  {
    id: "r6",
    name: "Wow! Momo",
    cuisines: ["Momos", "Chinese", "Tibetan", "Fast Food"],
    rating: 4.1,
    ratingCount: "4K+",
    deliveryTime: 26,
    distance: "2.1 km",
    costForTwo: 250,
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    offers: "₹50 OFF on orders above ₹249",
    tags: ["Veg & Non-Veg", "Fast Delivery"],
    featured: false,
    menu: [
      {
        id: "r6-m1",
        name: "Steamed Veg Momo (8 Pcs)",
        price: 129,
        description: "Classic momos filled with fresh chopped mixed vegetables, served with authentic red garlic chutney.",
        isVeg: true,
        category: "Momos",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "r6-m2",
        name: "Pan Fried Chicken Momo in Schezwan Sauce",
        price: 179,
        description: "Eight pieces of fried chicken momos tossed in fiery, aromatic Schezwan sauce.",
        isVeg: false,
        category: "Momos",
        rating: 4.5,
        image: "https://tse2.mm.bing.net/th/id/OIP.OZAp0ToV7izM2In9u5CpgQHaE8?pid=Api&P=0&h=180" // fallback
      },
      {
        id: "r6-m3",
        name: "Veg Hakka Noodles",
        price: 169,
        description: "Wok-tossed noodles with colorful peppers, cabbage, onion, and soy sauce.",
        isVeg: true,
        category: "Chinese Mains",
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80"
      }
    ]
  }
];

export const coupons = [
  {
    code: "BITE50",
    discountType: "percentage",
    discountValue: 50,
    maxDiscount: 120,
    minOrder: 199,
    description: "50% OFF up to ₹120 on orders above ₹199"
  },
  {
    code: "FREEPASS",
    discountType: "delivery",
    discountValue: 0, // indicates free delivery
    minOrder: 149,
    description: "FREE Delivery on orders above ₹149"
  },
  {
    code: "WELCOME100",
    discountType: "flat",
    discountValue: 100,
    minOrder: 399,
    description: "Flat ₹100 OFF on orders above ₹399"
  }
];
