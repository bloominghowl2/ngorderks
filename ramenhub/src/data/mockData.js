export const categories = [
  { id: "all", name: "All", icon: "🍜" },
  { id: "ramen", name: "Ramen", icon: "🍜" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
  { id: "udon", name: "Udon", icon: "🍲" },
  { id: "donburi", name: "Donburi", icon: "🍚" },
  { id: "appetizers", name: "Appetizers", icon: "🥢" },
  { id: "drinks", name: "Drinks", icon: "🥤" }
];

export const locations = [
  { id: "tokyo", name: "Tokyo", address: "Tokyo, Japan" },
  { id: "osaka", name: "Osaka", address: "Osaka, Japan" },
  { id: "kyoto", name: "Kyoto", address: "Kyoto, Japan" },
  { id: "yokohama", name: "Yokohama", address: "Yokohama, Japan" }
];

export const restaurants = [
  {
    id: 1,
    name: "Tonkotsu Master",
    category: "ramen",
    rating: 4.9,
    reviews: 2543,
    location: "tokyo",
    deliveryTime: "25-35",
    deliveryFee: "Free",
    distance: "1.2 km",
    cuisines: ["Ramen", "Japanese", "Tonkotsu"],
    image: "🍜",
    badge: "Popular",
    description: "Authentic Fukuoka-style tonkotsu ramen with 18-hour broth",
    promo: "20% OFF on orders over $25",
    hours: "11:00 AM - 10:00 PM",
    phone: "+81-3-1234-5678",
    address: "1-2-3 Shibuya, Tokyo",
    menu: [
      {
        id: 101,
        name: "Rich Tonkotsu Ramen",
        price: 12.99,
        desc: "Creamy pork bone broth, tender chashu pork, soft boiled egg, bamboo shoots",
        category: "ramen",
        image: "🍜",
        popular: true,
        rating: 4.8
      },
      {
        id: 102,
        name: "Spicy Tonkotsu",
        price: 13.49,
        desc: "Rich tonkotsu broth with chili oil, red miso, and spicy kick",
        category: "ramen",
        image: "🌶️",
        popular: false,
        rating: 4.7
      },
      {
        id: 103,
        name: "Tonkotsu Miso Ramen",
        price: 13.99,
        desc: "Creamy tonkotsu mixed with miso, corn, butter, and garlic chips",
        category: "ramen",
        image: "🍜",
        popular: false,
        rating: 4.8
      },
      {
        id: 104,
        name: "Chashu Don",
        price: 11.49,
        desc: "Perfectly marinated pork belly over hot rice with sauce",
        category: "donburi",
        image: "🍚",
        popular: false,
        rating: 4.7
      },
      {
        id: 105,
        name: "Gyoza (6 pieces)",
        price: 6.99,
        desc: "Pan-fried dumplings with pork and vegetable filling",
        category: "appetizers",
        image: "🥟",
        popular: true,
        rating: 4.9
      },
      {
        id: 106,
        name: "Edamame",
        price: 5.99,
        desc: "Steamed soybeans with sea salt",
        category: "appetizers",
        image: "🌱",
        popular: false,
        rating: 4.6
      },
      {
        id: 107,
        name: "Soft Drink",
        price: 2.99,
        desc: "Coke, Sprite, Fanta, or local beverages",
        category: "drinks",
        image: "🥤",
        popular: false,
        rating: 4.5
      }
    ]
  },
  {
    id: 2,
    name: "Miso Fusion",
    category: "ramen",
    rating: 4.8,
    reviews: 1876,
    location: "tokyo",
    deliveryTime: "20-30",
    deliveryFee: "$1.99",
    distance: "2.1 km",
    cuisines: ["Miso Ramen", "Modern Japanese", "Fusion"],
    image: "🍜",
    badge: "New",
    description: "Contemporary miso ramen with modern twist and farm-fresh ingredients",
    promo: null,
    hours: "12:00 PM - 11:00 PM",
    phone: "+81-3-2345-6789",
    address: "2-3-4 Harajuku, Tokyo",
    menu: [
      {
        id: 201,
        name: "Classic Miso Ramen",
        price: 13.49,
        desc: "Fermented miso broth with corn, mushrooms, and spring onion",
        category: "ramen",
        image: "🍜",
        popular: true,
        rating: 4.8
      },
      {
        id: 202,
        name: "Spicy Miso Ramen",
        price: 13.99,
        desc: "Red miso with chili paste, roasted garlic, and sesame oil",
        category: "ramen",
        image: "🌶️",
        popular: true,
        rating: 4.8
      },
      {
        id: 203,
        name: "Miso Butter Corn Ramen",
        price: 14.49,
        desc: "Sweet corn, butter, and miso creating umami harmony",
        category: "ramen",
        image: "🌽",
        popular: false,
        rating: 4.7
      },
      {
        id: 204,
        name: "Karaage (5 pieces)",
        price: 8.99,
        desc: "Japanese fried chicken with crispy outside and juicy inside",
        category: "appetizers",
        image: "🍗",
        popular: true,
        rating: 4.9
      },
      {
        id: 205,
        name: "Miso Soup",
        price: 4.99,
        desc: "Traditional tofu and seaweed miso soup",
        category: "appetizers",
        image: "🍲",
        popular: false,
        rating: 4.6
      },
      {
        id: 206,
        name: "Sake",
        price: 12.99,
        desc: "Premium Japanese rice wine",
        category: "drinks",
        image: "🍶",
        popular: false,
        rating: 4.7
      }
    ]
  },
  {
    id: 3,
    name: "Sushi Paradise",
    category: "sushi",
    rating: 4.9,
    reviews: 3214,
    location: "osaka",
    deliveryTime: "30-40",
    deliveryFee: "Free",
    distance: "3.5 km",
    cuisines: ["Sushi", "Seafood", "Premium"],
    image: "🍣",
    badge: "Highly Rated",
    description: "Premium fresh sushi crafted by certified sushi chefs",
    promo: "Buy 2 sets, get 1 appetizer free",
    hours: "10:30 AM - 10:30 PM",
    phone: "+81-6-3456-7890",
    address: "3-4-5 Dotonbori, Osaka",
    menu: [
      {
        id: 301,
        name: "Salmon Sushi Sampler (8 pieces)",
        price: 16.99,
        desc: "Fresh Atlantic salmon nigiri and rolls",
        category: "sushi",
        image: "🍣",
        popular: true,
        rating: 4.9
      },
      {
        id: 302,
        name: "Rainbow Roll",
        price: 18.99,
        desc: "Assorted sashimi on California roll",
        category: "sushi",
        image: "🌈",
        popular: true,
        rating: 4.9
      },
      {
        id: 303,
        name: "Toro Nigiri Set (5 pieces)",
        price: 22.99,
        desc: "Premium fatty tuna pieces",
        category: "sushi",
        image: "🍣",
        popular: false,
        rating: 4.8
      },
      {
        id: 304,
        name: "Seaweed Salad",
        price: 7.99,
        desc: "Marinated sea vegetables with sesame",
        category: "appetizers",
        image: "🌿",
        popular: false,
        rating: 4.7
      },
      {
        id: 305,
        name: "Maki Roll Combo",
        price: 13.99,
        desc: "Cucumber, avocado, and tuna rolls",
        category: "sushi",
        image: "🍣",
        popular: true,
        rating: 4.8
      },
      {
        id: 306,
        name: "Matcha Latte",
        price: 6.99,
        desc: "Traditional green tea beverage",
        category: "drinks",
        image: "🍵",
        popular: false,
        rating: 4.6
      }
    ]
  },
  {
    id: 4,
    name: "Udon House",
    category: "udon",
    rating: 4.7,
    reviews: 1432,
    location: "kyoto",
    deliveryTime: "25-35",
    deliveryFee: "$0.99",
    distance: "1.8 km",
    cuisines: ["Udon", "Noodles", "Traditional"],
    image: "🍲",
    badge: null,
    description: "Handmade udon noodles with traditional broths",
    promo: null,
    hours: "10:00 AM - 9:00 PM",
    phone: "+81-75-4567-8901",
    address: "4-5-6 Gion, Kyoto",
    menu: [
      {
        id: 401,
        name: "Kake Udon",
        price: 10.99,
        desc: "Simple hot udon in light broth",
        category: "udon",
        image: "🍲",
        popular: true,
        rating: 4.7
      },
      {
        id: 402,
        name: "Tempura Udon",
        price: 14.99,
        desc: "Hot udon with shrimp and vegetable tempura",
        category: "udon",
        image: "🍲",
        popular: true,
        rating: 4.8
      },
      {
        id: 403,
        name: "Curry Udon",
        price: 13.99,
        desc: "Thick curry broth with tender udon noodles",
        category: "udon",
        image: "🍛",
        popular: false,
        rating: 4.6
      },
      {
        id: 404,
        name: "Sukiyaki Udon",
        price: 15.99,
        desc: "Beef and vegetable sukiyaki with udon noodles",
        category: "udon",
        image: "🍲",
        popular: false,
        rating: 4.7
      },
      {
        id: 405,
        name: "Vegetable Tempura",
        price: 8.99,
        desc: "Seasonal vegetables in crispy batter",
        category: "appetizers",
        image: "🥒",
        popular: false,
        rating: 4.6
      },
      {
        id: 406,
        name: "Yuzu Tea",
        price: 4.99,
        desc: "Citrus herbal tea",
        category: "drinks",
        image: "🍋",
        popular: false,
        rating: 4.5
      }
    ]
  },
  {
    id: 5,
    name: "Katsudon King",
    category: "donburi",
    rating: 4.8,
    reviews: 2105,
    location: "yokohama",
    deliveryTime: "20-30",
    deliveryFee: "Free",
    distance: "2.3 km",
    cuisines: ["Donburi", "Fried", "Japanese"],
    image: "🍚",
    badge: "Best Seller",
    description: "Crispy katsu and tender donburi bowls",
    promo: "Free miso soup with orders over $20",
    hours: "11:00 AM - 10:00 PM",
    phone: "+81-45-5678-9012",
    address: "5-6-7 Nishi-Ku, Yokohama",
    menu: [
      {
        id: 501,
        name: "Chicken Katsudon",
        price: 12.99,
        desc: "Breaded fried chicken cutlet over rice with egg",
        category: "donburi",
        image: "🍚",
        popular: true,
        rating: 4.9
      },
      {
        id: 502,
        name: "Pork Katsudon",
        price: 13.49,
        desc: "Premium pork cutlet with golden crust",
        category: "donburi",
        image: "🍚",
        popular: true,
        rating: 4.9
      },
      {
        id: 503,
        name: "Seafood Don",
        price: 16.99,
        desc: "Assorted fresh seafood over sushi rice",
        category: "donburi",
        image: "🍚",
        popular: false,
        rating: 4.8
      },
      {
        id: 504,
        name: "Beef Donburi",
        price: 14.99,
        desc: "Tender beef with caramelized onions",
        category: "donburi",
        image: "🍚",
        popular: false,
        rating: 4.7
      },
      {
        id: 505,
        name: "Tempura Shrimp",
        price: 7.99,
        desc: "Golden fried shrimp tempura",
        category: "appetizers",
        image: "🍤",
        popular: true,
        rating: 4.8
      },
      {
        id: 506,
        name: "Ramune Soda",
        price: 3.99,
        desc: "Traditional Japanese marble soda",
        category: "drinks",
        image: "🥤",
        popular: false,
        rating: 4.6
      }
    ]
  },
  {
    id: 6,
    name: "Ramen Alley",
    category: "ramen",
    rating: 4.6,
    reviews: 987,
    location: "osaka",
    deliveryTime: "30-40",
    deliveryFee: "$2.99",
    distance: "4.2 km",
    cuisines: ["Ramen", "Shoyu", "Casual"],
    image: "🍜",
    badge: null,
    description: "Authentic local ramen shop with traditional recipes",
    promo: null,
    hours: "12:00 PM - 10:30 PM",
    phone: "+81-6-6789-0123",
    address: "6-7-8 Shinchi, Osaka",
    menu: [
      {
        id: 601,
        name: "Shoyu Ramen",
        price: 11.99,
        desc: "Traditional soy sauce broth with pork",
        category: "ramen",
        image: "🍜",
        popular: true,
        rating: 4.6
      },
      {
        id: 602,
        name: "Tonkotsu Lite",
        price: 12.49,
        desc: "Lighter version of tonkotsu for health conscious",
        category: "ramen",
        image: "🍜",
        popular: false,
        rating: 4.5
      },
      {
        id: 603,
        name: "Seafood Ramen",
        price: 14.99,
        desc: "Shrimp, squid, and white fish based broth",
        category: "ramen",
        image: "🦐",
        popular: true,
        rating: 4.7
      },
      {
        id: 604,
        name: "Yakitori Skewers (5)",
        price: 9.99,
        desc: "Grilled chicken skewers with teriyaki sauce",
        category: "appetizers",
        image: "🍗",
        popular: true,
        rating: 4.7
      },
      {
        id: 605,
        name: "Green Tea Ice Cream",
        price: 5.99,
        desc: "Creamy matcha flavored ice cream",
        category: "drinks",
        image: "🍵",
        popular: false,
        rating: 4.6
      }
    ]
  }
];

export const promoImages = {
  popular: "🔥",
  new: "✨",
  bestSeller: "⭐"
};
