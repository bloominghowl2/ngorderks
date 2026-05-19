import { useState, useEffect, useCallback } from "react";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import RestaurantDetailScreen from "./screens/RestaurantDetailScreen";
import SearchScreen from "./screens/SearchScreen";
import OrdersScreen from "./screens/OrdersScreen";
import ProfileScreen from "./screens/ProfileScreen";
import TrackingScreen from "./screens/TrackingScreen";
import CartSheet from "./components/CartSheet";
import BottomNav from "./components/BottomNav";
import OrderSuccess from "./components/OrderSuccess";
import { COLORS } from "./constants/colors";
import { categories, restaurants, locations } from "./data/mockData";

export default function App() {
  // Auth
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");

  // Navigation
  const [screen, setScreen] = useState("home");
  const [previousScreen, setPreviousScreen] = useState("home");

  // Data state
  const [selectedLocation, setSelectedLocation] = useState("tokyo");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  // Cart state
  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);

  // Order state
  const [orders, setOrders] = useState([
    {
      id: 1001,
      restaurant: "Tonkotsu Master",
      items: [
        { id: 101, name: "Rich Tonkotsu Ramen", qty: 2, price: 12.99 },
        { id: 105, name: "Gyoza", qty: 1, price: 6.99 }
      ],
      total: 32.97,
      status: "delivered",
      date: "2024-05-18",
      time: "7:30 PM",
      deliveryTime: 35,
      rating: 5
    },
    {
      id: 1002,
      restaurant: "Miso Fusion",
      items: [
        { id: 201, name: "Spicy Miso Ramen", qty: 1, price: 13.49 },
        { id: 203, name: "Edamame", qty: 1, price: 5.99 }
      ],
      total: 19.48,
      status: "delivered",
      date: "2024-05-17",
      time: "6:15 PM",
      deliveryTime: 32,
      rating: 4
    }
  ]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [orderProgress, setOrderProgress] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // UI state
  const [mounted, setMounted] = useState(false);
  const [userSettings, setUserSettings] = useState({
    notifications: true,
    darkMode: false,
    autoReorder: false,
    rewards: true
  });

  useEffect(() => setMounted(true), []);

  // Auth handlers
  const handleLogin = (email, name) => {
    setUserEmail(email);
    setUserName(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    setUserName("");
    setScreen("home");
    setCart({});
  };

  // Navigation handlers
  const goToScreen = (screenName) => {
    setPreviousScreen(screen);
    setScreen(screenName);
  };

  const goBack = () => {
    setScreen(previousScreen);
  };

  // Cart handlers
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

  const updateCartQty = useCallback((itemId, qty) => {
    if (qty <= 0) {
      removeFromCart(itemId);
    } else {
      setCart((prev) => ({
        ...prev,
        [itemId]: { ...prev[itemId], qty }
      }));
    }
  }, [removeFromCart]);

  const clearCart = () => setCart({});

  // Computed values
  const cartItems = Object.values(cart);
  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  const currentLocationName =
    locations.find((l) => l.id === selectedLocation)?.name || "Tokyo";

  const filteredRestaurants = restaurants.filter((r) => {
    const locMatch = r.location === selectedLocation;
    const catMatch = selectedCategory === "all" || r.category === selectedCategory;
    const searchMatch =
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisines.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return locMatch && catMatch && searchMatch;
  });

  // Order handlers
  const placeOrder = () => {
    const restaurantId = cartItems[0]?.restaurantId;
    const restaurant = restaurants.find((r) => r.id === restaurantId);

    const newOrder = {
      id: Math.floor(Math.random() * 900000) + 100000,
      restaurant: restaurant?.name || "Restaurant",
      items: cartItems.map(({ restaurant, restaurantId, ...item }) => item),
      total: cartTotal,
      status: "confirmed",
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      }),
      deliveryTime: Math.floor(Math.random() * 20) + 25,
      estimatedDelivery: new Date(Date.now() + (Math.floor(Math.random() * 20) + 25) * 60000),
      rating: null
    };

    setCurrentOrder(newOrder);
    setOrders([newOrder, ...orders]);
    setOrderProgress(0);
    setOrderPlaced(true);
    setShowCart(false);
    clearCart();

    const progressInterval = setInterval(() => {
      setOrderProgress((p) => {
        if (p >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return p + Math.random() * 30;
      });
    }, 1200);

    setTimeout(() => {
      setOrderPlaced(false);
      goToScreen("tracking");
    }, 2500);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div style={styles.app}>
      <style>{GLOBAL_STYLES}</style>

      {/* Home Screen */}
      {screen === "home" && (
        <HomeScreen
          mounted={mounted}
          locationName={currentLocationName}
          onLocationClick={() => setShowLocationPicker(!showLocationPicker)}
          showLocationPicker={showLocationPicker}
          locations={locations}
          selectedLocation={selectedLocation}
          onLocationSelect={(locId) => {
            setSelectedLocation(locId);
            setShowLocationPicker(false);
          }}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          restaurants={filteredRestaurants}
          onRestaurantClick={(r) => {
            setSelectedRestaurant(r);
            goToScreen("restaurant");
          }}
          cartCount={cartCount}
          onSearchClick={() => goToScreen("search")}
          userName={userName}
          onProfileClick={() => goToScreen("profile")}
          onLogout={handleLogout}
        />
      )}

      {/* Restaurant Detail Screen */}
      {screen === "restaurant" && selectedRestaurant && (
        <RestaurantDetailScreen
          restaurant={selectedRestaurant}
          onBack={() => goToScreen("home")}
          cart={cart}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onUpdateQty={updateCartQty}
          cartCount={cartCount}
        />
      )}

      {/* Search Screen */}
      {screen === "search" && (
        <SearchScreen
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          restaurants={filteredRestaurants}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          onRestaurantClick={(r) => {
            setSelectedRestaurant(r);
            goToScreen("restaurant");
          }}
          onBack={() => goToScreen("home")}
          cartCount={cartCount}
        />
      )}

      {/* Orders Screen */}
      {screen === "orders" && (
        <OrdersScreen
          orders={orders}
          onOrderClick={(order) => {
            if (order.status !== "delivered") {
              setCurrentOrder(order);
              goToScreen("tracking");
            }
          }}
          onBack={() => goToScreen("home")}
          cartCount={cartCount}
        />
      )}

      {/* Profile Screen */}
      {screen === "profile" && (
        <ProfileScreen
          userName={userName}
          userEmail={userEmail}
          orders={orders}
          userSettings={userSettings}
          onSettingsChange={setUserSettings}
          onLogout={handleLogout}
          cartCount={cartCount}
        />
      )}

      {/* Tracking Screen */}
      {screen === "tracking" && currentOrder && (
        <TrackingScreen
          order={currentOrder}
          orderProgress={orderProgress}
          onBack={() => goToScreen("home")}
        />
      )}

      {/* Floating Cart Bar */}
      {cartCount > 0 &&
        !showCart &&
        !orderPlaced &&
        screen !== "tracking" && (
          <div
            className="scale-in"
            style={styles.cartBar}
            onClick={() => setShowCart(true)}
          >
            <div style={styles.cartBarContent}>
              <div style={styles.cartBadge}>{cartCount}</div>
              <span style={styles.cartBarText}>View Cart</span>
            </div>
            <span style={styles.cartBarPrice}>${cartTotal.toFixed(2)}</span>
          </div>
        )}

      {/* Cart Modal */}
      {showCart && (
        <CartSheet
          items={cartItems}
          total={cartTotal}
          onClose={() => setShowCart(false)}
          onRemove={removeFromCart}
          onUpdateQty={updateCartQty}
          onCheckout={placeOrder}
        />
      )}

      {/* Order Success Modal */}
      {orderPlaced && <OrderSuccess order={currentOrder} />}

      {/* Bottom Navigation */}
      {!orderPlaced && !showCart && screen !== "tracking" && (
        <BottomNav
          currentScreen={screen}
          onScreenChange={goToScreen}
          cartCount={cartCount}
        />
      )}
    </div>
  );
}

const styles = {
  app: {
    fontFamily: "'DM Sans', sans-serif",
    background: COLORS.bg,
    color: COLORS.text,
    maxWidth: 480,
    margin: "0 auto",
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden"
  },
  cartBar: {
    position: "fixed",
    bottom: 75,
    left: "50%",
    transform: "translateX(-50%)",
    width: "calc(100% - 40px)",
    maxWidth: 440,
    padding: "12px 16px",
    borderRadius: 16,
    background: COLORS.primary,
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    cursor: "pointer",
    boxShadow: "0 10px 35px rgba(26, 26, 26, 0.3)",
    zIndex: 20,
    transition: "all 0.3s ease"
  },
  cartBarContent: { display: "flex", alignItems: "center", gap: 12 },
  cartBadge: {
    width: 28,
    height: 28,
    borderRadius: 8,
    background: COLORS.accent,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 700
  },
  cartBarText: { fontSize: 14, fontWeight: 600 },
  cartBarPrice: { fontSize: 16, fontWeight: 700 }
};

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Merriweather:wght@400;700&display=swap');
  
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-tap-highlight-color: transparent;
  }
  
  ::-webkit-scrollbar { display: none; }
  
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
  @keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
  @keyframes slideDown { from { transform: translateY(-100%); } to { transform: translateY(0); } }
  @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.1); } }
  @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
  @keyframes shimmer { 0% { background-position: -1000px 0; } 100% { background-position: 1000px 0; } }
  
  .fade-in { animation: fadeIn 0.5s ease; }
  .fade-up { animation: fadeUp 0.5s ease forwards; }
  .scale-in { animation: scaleIn 0.35s ease forwards; }
  .slide-up { animation: slideUp 0.3s ease; }
  .slide-down { animation: slideDown 0.3s ease; }
  
  .btn-active { transform: scale(0.98) !important; }
  
  input, button {
    font-family: 'DM Sans', sans-serif;
    -webkit-appearance: none;
    appearance: none;
  }
  
  input:focus {
    outline: none;
  }
`;
