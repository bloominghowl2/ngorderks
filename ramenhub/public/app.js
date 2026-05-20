const { useState, useEffect, useCallback } = React;

const COLORS = {
  primary: "#1A1A1A",
  accent: "#E63946",
  accentLight: "#FFE5E8",
  bg: "#FAFAFA",
  card: "#FFFFFF",
  text: "#1A1A1A",
  textSecondary: "#666666",
  border: "#E8E8E8",
  success: "#2ECC71",
  warning: "#F39C12",
  danger: "#E74C3C",
  info: "#3498DB",
};

const restaurants = [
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
    menu: [
      { id: 101, name: "Rich Tonkotsu Ramen", price: 12.99, desc: "Creamy pork bone broth, tender chashu pork, soft boiled egg", category: "ramen", image: "🍜", popular: true, rating: 4.8 },
      { id: 102, name: "Spicy Tonkotsu", price: 13.49, desc: "Rich tonkotsu broth with chili oil, red miso, and spicy kick", category: "ramen", image: "🌶️", popular: false, rating: 4.7 },
      { id: 103, name: "Tonkotsu Miso Ramen", price: 13.99, desc: "Creamy tonkotsu mixed with miso, corn, butter, and garlic chips", category: "ramen", image: "🍜", popular: false, rating: 4.8 },
      { id: 104, name: "Chashu Don", price: 11.49, desc: "Perfectly marinated pork belly over hot rice with sauce", category: "donburi", image: "🍚", popular: false, rating: 4.7 },
      { id: 105, name: "Gyoza (6 pieces)", price: 6.99, desc: "Pan-fried dumplings with pork and vegetable filling", category: "appetizers", image: "🥟", popular: true, rating: 4.9 },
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
    cuisines: ["Miso Ramen", "Modern Japanese"],
    image: "🍜",
    badge: "New",
    description: "Contemporary miso ramen with modern twist and farm-fresh ingredients",
    promo: null,
    menu: [
      { id: 201, name: "Classic Miso Ramen", price: 13.49, desc: "Fermented miso broth with corn, mushrooms, and spring onion", category: "ramen", image: "🍜", popular: true, rating: 4.8 },
      { id: 202, name: "Spicy Miso Ramen", price: 13.99, desc: "Red miso with chili paste, roasted garlic, and sesame oil", category: "ramen", image: "🌶️", popular: true, rating: 4.8 },
      { id: 204, name: "Karaage (5 pieces)", price: 8.99, desc: "Japanese fried chicken with crispy outside and juicy inside", category: "appetizers", image: "🍗", popular: true, rating: 4.9 },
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
    cuisines: ["Sushi", "Seafood"],
    image: "🍣",
    badge: "Highly Rated",
    description: "Premium fresh sushi crafted by certified sushi chefs",
    promo: "Buy 2 sets, get 1 appetizer free",
    menu: [
      { id: 301, name: "Salmon Sushi Sampler (8 pieces)", price: 16.99, desc: "Fresh Atlantic salmon nigiri and rolls", category: "sushi", image: "🍣", popular: true, rating: 4.9 },
      { id: 302, name: "Rainbow Roll", price: 18.99, desc: "Assorted sashimi on California roll", category: "sushi", image: "🌈", popular: true, rating: 4.9 },
    ]
  },
];

const categories = [
  { id: "all", name: "All", icon: "🍜" },
  { id: "ramen", name: "Ramen", icon: "🍜" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
];

const locations = [
  { id: "tokyo", name: "Tokyo", address: "Tokyo, Japan" },
  { id: "osaka", name: "Osaka", address: "Osaka, Japan" },
];

// Login Screen
function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleAuth = () => {
    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }
    onLogin(email, name);
  };

  return (
    <div style={{ background: `linear-gradient(135deg, ${COLORS.accent} 0%, #FF6B5B 100%)`, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ width: "100%", maxWidth: 380, background: COLORS.card, borderRadius: 20, padding: 32, boxShadow: "0 20px 60px rgba(255, 75, 62, 0.3)", textAlign: "center" }} className="scale-in">
        <div style={{ fontSize: 56, marginBottom: 16 }}>🍜</div>
        <h1 style={{ fontFamily: "'Merriweather', serif", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>RamenHub</h1>
        <p style={{ fontSize: 14, color: COLORS.textSecondary, marginBottom: 28 }}>Authentic Japanese Ramen Delivered</p>

        <div style={{ marginBottom: 18, textAlign: "left" }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6 }}>Full Name</label>
          <input style={{ width: "100%", padding: "12px 14px", border: `1px solid ${COLORS.border}`, borderRadius: 10, fontSize: 14 }} type="text" placeholder="John Tanaka" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div style={{ marginBottom: 18, textAlign: "left" }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6 }}>Email</label>
          <input style={{ width: "100%", padding: "12px 14px", border: `1px solid ${COLORS.border}`, borderRadius: 10, fontSize: 14 }} type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div style={{ marginBottom: 18, textAlign: "left" }}>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textSecondary, marginBottom: 6 }}>Password</label>
          <input style={{ width: "100%", padding: "12px 14px", border: `1px solid ${COLORS.border}`, borderRadius: 10, fontSize: 14 }} type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        {error && <div style={{ background: "#FFE5E5", color: COLORS.danger, padding: 12, borderRadius: 10, fontSize: 13, marginBottom: 16 }}>{error}</div>}

        <button onClick={handleAuth} style={{ width: "100%", padding: 14, background: COLORS.accent, color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 16 }}>Sign In</button>

        <button onClick={() => { setEmail("demo@ramenhub.com"); setName("Demo User"); setPassword("demo123"); }} style={{ width: "100%", padding: 12, background: COLORS.bg, color: COLORS.accent, border: `2px solid ${COLORS.accent}`, borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", marginBottom: 16 }}>Demo Login</button>

        <div style={{ background: "#FFF8F8", padding: 12, borderRadius: 10, borderLeft: `4px solid ${COLORS.accent}` }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.primary, marginBottom: 6 }}>🔑 Demo Credentials</div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: "monospace" }}>Email: demo@ramenhub.com</div>
          <div style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: "monospace" }}>Password: demo123</div>
        </div>
      </div>
    </div>
  );
}

// Home Screen
function HomeScreen({ restaurants, onRestaurantClick, userName, cartCount }) {
  return (
    <div style={{ paddingBottom: 80, overflowY: "auto", height: "100vh", background: COLORS.bg }} className="fade-in">
      <div style={{ padding: "20px 16px", background: COLORS.card, borderBottom: `1px solid ${COLORS.border}`, position: "sticky", top: 0, zIndex: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 6 }}>Hello, <strong>{userName?.split(" ")[0]}</strong> 👋</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>📍 Tokyo</div>
          </div>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", fontSize: 20 }}>
            👤
            {cartCount > 0 && <div style={{ position: "absolute", top: -6, right: -6, width: 22, height: 22, borderRadius: 11, background: COLORS.accent, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{cartCount}</div>}
          </div>
        </div>
      </div>

      <div style={{ padding: "16px" }}>
        <div style={{ display: "flex", alignItems: "center", padding: "12px 14px", background: COLORS.card, borderRadius: 14, boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)", marginBottom: 16 }}>
          <span style={{ fontSize: 18, marginRight: 12, color: COLORS.textSecondary }}>🔍</span>
          <span style={{ color: COLORS.textSecondary, fontSize: 14 }}>Search restaurants...</span>
        </div>

        <div style={{ background: `linear-gradient(135deg, ${COLORS.accent} 0%, #FF6B5B 100%)`, padding: 20, borderRadius: 16, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", color: "#fff", boxShadow: "0 4px 16px rgba(230, 57, 70, 0.3)" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.5px", marginBottom: 4 }}>🎉 LIMITED OFFER</div>
            <div style={{ fontFamily: "'Merriweather', serif", fontSize: 20, fontWeight: 700, marginBottom: 2 }}>30% OFF First Order</div>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Use code RAMEN30</div>
          </div>
          <div style={{ fontSize: 40 }}>🍜</div>
        </div>

        <div>
          <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Recommended For You</h2>
          {restaurants.map((restaurant, idx) => (
            <div key={restaurant.id} onClick={() => onRestaurantClick(restaurant)} style={{ background: COLORS.card, borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 16px rgba(0, 0, 0, 0.12)", marginBottom: 16, cursor: "pointer", transition: "all 0.3s ease" }} className="fade-up">
              <div style={{ position: "relative", width: "100%", height: 160, background: COLORS.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 60 }}>
                {restaurant.image}
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: COLORS.text }}>{restaurant.name}</h3>
                  <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.warning }}>⭐ {restaurant.rating}</div>
                </div>
                <p style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.5, marginBottom: 12 }}>{restaurant.description}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: `1px solid ${COLORS.border}` }}>
                  <div>
                    <div style={{ fontSize: 12, color: COLORS.textSecondary, marginBottom: 4 }}>{restaurant.deliveryFee === "Free" ? "Free Delivery" : restaurant.deliveryFee}</div>
                    <div style={{ fontSize: 11, color: COLORS.textSecondary }}>{restaurant.distance} away</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.accent }}>Order →</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Restaurant Detail Screen
function RestaurantDetailScreen({ restaurant, onBack, onAddToCart, cart, onRemoveFromCart }) {
  return (
    <div style={{ paddingBottom: 80, overflowY: "auto", height: "100vh", background: COLORS.bg }} className="fade-in">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 16, background: COLORS.card, borderBottom: `1px solid ${COLORS.border}`, position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer", padding: 8, borderRadius: 8 }}>← Back</button>
        <h1 style={{ fontSize: 15, fontWeight: 700, flex: 1, textAlign: "center" }}>{restaurant.name}</h1>
        <div style={{ width: 44 }} />
      </div>

      <div style={{ padding: 16, background: COLORS.card, borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ fontSize: 80, textAlign: "center", marginBottom: 16 }}>{restaurant.image}</div>
        <h2 style={{ fontFamily: "'Merriweather', serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{restaurant.name}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 }}>
          <span style={{ fontWeight: 700, color: COLORS.warning }}>⭐ {restaurant.rating}</span>
          <span>•</span>
          <span>{restaurant.reviews} reviews</span>
          <span>•</span>
          <span>{restaurant.distance}</span>
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.6, color: COLORS.textSecondary, marginBottom: 12 }}>{restaurant.description}</p>
      </div>

      <div style={{ padding: 16 }}>
        <h3 style={{ fontFamily: "'Merriweather', serif", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Menu</h3>
        
        {restaurant.menu.map((item, idx) => {
          const inCart = cart[item.id];
          return (
            <div key={item.id} style={{ background: COLORS.card, borderRadius: 12, padding: 16, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)" }} className="fade-up">
              <div style={{ display: "flex", gap: 12, flex: 1 }}>
                <div style={{ fontSize: 48, minWidth: 60, textAlign: "center" }}>{item.image}</div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <h4 style={{ fontSize: 14, fontWeight: 700, color: COLORS.text }}>{item.name}</h4>
                    {item.popular && <span style={{ fontSize: 10, padding: "2px 8px", background: COLORS.accentLight, color: COLORS.accent, borderRadius: 4, fontWeight: 700 }}>Popular</span>}
                  </div>
                  <p style={{ fontSize: 12, color: COLORS.textSecondary, lineHeight: 1.4, marginBottom: 8 }}>{item.desc}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: COLORS.accent }}>${item.price.toFixed(2)}</span>
                    <span style={{ fontSize: 11, color: COLORS.warning }}>⭐ {item.rating}</span>
                  </div>
                </div>
              </div>

              <div style={{ flexShrink: 0 }}>
                {inCart ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, background: COLORS.bg, borderRadius: 8, padding: "4px 8px" }}>
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: `1px solid ${COLORS.border}`, background: COLORS.card, cursor: "pointer", fontSize: 14, fontWeight: 700 }} onClick={() => onRemoveFromCart(item.id)}>−</button>
                    <span style={{ fontSize: 13, fontWeight: 700, minWidth: 20, textAlign: "center" }}>{inCart.qty}</span>
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: `1px solid ${COLORS.border}`, background: COLORS.card, cursor: "pointer", fontSize: 14, fontWeight: 700 }} onClick={() => onAddToCart(item, restaurant)}>+</button>
                  </div>
                ) : (
                  <button style={{ padding: "8px 16px", background: COLORS.primary, color: "#fff", border: "none", borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: "pointer" }} onClick={() => onAddToCart(item, restaurant)}>Add</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Main App
function App() {
  const [screen, setScreen] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState({});

  const handleLogin = (email, name) => {
    setUserEmail(email);
    setUserName(name);
    setIsLoggedIn(true);
    setScreen("home");
  };

  const addToCart = useCallback((item, restaurant) => {
    setCart((prev) => {
      const key = item.id;
      const existing = prev[key];
      return {
        ...prev,
        [key]: {
          ...item,
          qty: (existing?.qty || 0) + 1,
          restaurant: restaurant.name,
          restaurantId: restaurant.id
        }
      };
    });
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setCart((prev) => {
      const existing = prev[itemId];
      if (!existing || existing.qty <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: { ...existing, qty: existing.qty - 1 } };
    });
  }, []);

  const cartCount = Object.values(cart).reduce((s, i) => s + i.qty, 0);

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", minHeight: "100vh", background: COLORS.card, position: "relative" }}>
      {screen === "home" && (
        <HomeScreen 
          restaurants={restaurants} 
          onRestaurantClick={(r) => { setSelectedRestaurant(r); setScreen("restaurant"); }}
          userName={userName}
          cartCount={cartCount}
        />
      )}

      {screen === "restaurant" && selectedRestaurant && (
        <RestaurantDetailScreen 
          restaurant={selectedRestaurant}
          onBack={() => setScreen("home")}
          onAddToCart={addToCart}
          cart={cart}
          onRemoveFromCart={removeFromCart}
        />
      )}

      {cartCount > 0 && screen !== "restaurant" && (
        <div style={{ position: "fixed", bottom: 20, left: "50%", transform: "translateX(-50%)", width: "calc(100% - 40px)", maxWidth: 440, padding: "12px 16px", borderRadius: 16, background: COLORS.primary, color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 10px 35px rgba(26, 26, 26, 0.3)", zIndex: 20, cursor: "pointer" }} className="scale-in">
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{cartCount}</div>
            <span style={{ fontSize: 14, fontWeight: 600 }}>View Cart</span>
          </div>
          <span style={{ fontSize: 16, fontWeight: 700 }}>Tap to view</span>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);