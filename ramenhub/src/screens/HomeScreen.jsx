import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function HomeScreen({
  mounted,
  locationName,
  onLocationClick,
  showLocationPicker,
  locations,
  selectedLocation,
  onLocationSelect,
  categories,
  selectedCategory,
  onCategorySelect,
  restaurants,
  onRestaurantClick,
  cartCount,
  onSearchClick,
  userName,
  onProfileClick,
  onLogout
}) {
  return (
    <div style={styles.screen}>
      {/* Header */}
      <div
        style={{
          ...styles.header,
          opacity: mounted ? 1 : 0,
          transition: "opacity 0.4s ease"
        }}
      >
        <div style={styles.headerTop}>
          <div>
            <div style={styles.greeting}>
              Hello, <strong>{userName?.split(" ")[0]}</strong> 👋
            </div>
            <div
              style={styles.locationBtn}
              onClick={onLocationClick}
            >
              📍 {locationName}
            </div>
          </div>
          <div style={styles.profileBtn} onClick={onProfileClick}>
            <div style={styles.profileIcon}>👤</div>
            {cartCount > 0 && <div style={styles.cartBadge}>{cartCount}</div>}
          </div>
        </div>

        {/* Location Picker */}
        {showLocationPicker && (
          <div className="slide-down" style={styles.locationPicker}>
            {locations.map((loc) => (
              <div
                key={loc.id}
                style={{
                  ...styles.locationItem,
                  background: selectedLocation === loc.id ? COLORS.accent : "transparent",
                  color: selectedLocation === loc.id ? "#fff" : COLORS.text
                }}
                onClick={() => onLocationSelect(loc.id)}
              >
                <div style={styles.locName}>{loc.name}</div>
                <div style={styles.locAddr}>{loc.address}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div style={styles.searchSection}>
        <div style={styles.searchBar} onClick={onSearchClick}>
          <span style={styles.searchIcon}>🔍</span>
          <span style={styles.searchPlaceholder}>Search restaurants...</span>
        </div>
      </div>

      {/* Promotional Banner */}
      <div style={styles.promoBanner}>
        <div style={styles.promoContent}>
          <div style={styles.promoLabel}>🎉 LIMITED OFFER</div>
          <div style={styles.promoTitle}>30% OFF First Order</div>
          <div style={styles.promoDesc}>Use code RAMEN30</div>
        </div>
        <div style={styles.promoEmoji}>🍜</div>
      </div>

      {/* Categories */}
      <div style={styles.categorySection}>
        <div style={styles.categoryScroll}>
          {categories.map((cat) => (
            <div
              key={cat.id}
              style={{
                ...styles.categoryPill,
                background: selectedCategory === cat.id ? COLORS.primary : COLORS.card,
                color: selectedCategory === cat.id ? "#fff" : COLORS.text,
                boxShadow: selectedCategory === cat.id ? SHADOWS.md : SHADOWS.sm
              }}
              onClick={() => onCategorySelect(cat.id)}
            >
              <span style={styles.catIcon}>{cat.icon}</span>
              <span style={styles.catName}>{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Restaurants List */}
      <div style={styles.restaurantsSection}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Recommended For You</h2>
          <span style={styles.restaurantCount}>{restaurants.length} available</span>
        </div>

        <div style={styles.restaurantsList}>
          {restaurants.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>🍜</div>
              <div style={styles.emptyTitle}>No restaurants found</div>
              <div style={styles.emptyDesc}>Try another category or location</div>
            </div>
          ) : (
            restaurants.map((restaurant, idx) => (
              <div
                key={restaurant.id}
                className="fade-up"
                style={{
                  ...styles.restaurantCard,
                  animationDelay: `${0.05 * idx}s`
                }}
                onClick={() => onRestaurantClick(restaurant)}
              >
                {/* Image Section */}
                <div style={styles.cardImage}>
                  <div style={styles.imagePlaceholder}>{restaurant.image}</div>
                  {restaurant.badge && (
                    <div style={styles.badgeLabel}>{restaurant.badge}</div>
                  )}
                  <div style={styles.deliveryTime}>⏱️ {restaurant.deliveryTime}</div>
                </div>

                {/* Info Section */}
                <div style={styles.cardInfo}>
                  <div style={styles.cardTop}>
                    <h3 style={styles.restaurantName}>{restaurant.name}</h3>
                    <div style={styles.ratingBadge}>
                      ⭐ {restaurant.rating}
                      <span style={styles.reviewCount}>({restaurant.reviews})</span>
                    </div>
                  </div>

                  <p style={styles.description}>{restaurant.description}</p>

                  <div style={styles.cuisinesTags}>
                    {restaurant.cuisines.slice(0, 2).map((cuisine) => (
                      <span key={cuisine} style={styles.cuisineTag}>
                        {cuisine}
                      </span>
                    ))}
                  </div>

                  <div style={styles.cardBottom}>
                    <div>
                      <div style={styles.deliveryFee}>
                        {restaurant.deliveryFee === "Free" ? (
                          <span style={styles.freeDelivery}>Free Delivery</span>
                        ) : (
                          `${restaurant.deliveryFee} delivery`
                        )}
                      </div>
                      <div style={styles.distance}>{restaurant.distance} away</div>
                    </div>
                    <div style={styles.orderNowBtn}>Order →</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div style={{ height: SPACING.xl }} />
    </div>
  );
}

const styles = {
  screen: {
    paddingBottom: 80,
    overflowY: "auto",
    height: "100vh",
    background: COLORS.bg
  },
  header: {
    padding: `${SPACING.lg} ${SPACING.xl}`,
    background: COLORS.card,
    borderBottom: `1px solid ${COLORS.border}`,
    position: "sticky",
    top: 0,
    zIndex: 20
  },
  headerTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  greeting: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: 6,
    fontWeight: 500
  },
  locationBtn: {
    fontSize: 16,
    fontWeight: 700,
    color: COLORS.text,
    cursor: "pointer",
    padding: "6px 10px",
    borderRadius: 8,
    transition: "all 0.3s ease",
    backgroundColor: COLORS.bg
  },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: COLORS.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    position: "relative",
    transition: "all 0.3s ease"
  },
  profileIcon: {
    fontSize: 20
  },
  cartBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 22,
    height: 22,
    borderRadius: 11,
    background: COLORS.accent,
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  locationPicker: {
    marginTop: 12,
    background: COLORS.bg,
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: SHADOWS.md
  },
  locationItem: {
    padding: 12,
    cursor: "pointer",
    borderBottom: `1px solid ${COLORS.border}`,
    transition: "all 0.3s ease"
  },
  locName: {
    fontWeight: 600,
    fontSize: 14,
    marginBottom: 4
  },
  locAddr: {
    fontSize: 12,
    opacity: 0.7
  },
  searchSection: {
    padding: `${SPACING.lg} ${SPACING.xl}`
  },
  searchBar: {
    display: "flex",
    alignItems: "center",
    padding: `${SPACING.md} ${SPACING.lg}`,
    background: COLORS.card,
    borderRadius: 14,
    boxShadow: SHADOWS.sm,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  searchIcon: {
    fontSize: 18,
    marginRight: SPACING.md,
    color: COLORS.textSecondary
  },
  searchPlaceholder: {
    color: COLORS.textSecondary,
    fontSize: 14
  },
  promoBanner: {
    margin: `0 ${SPACING.xl} ${SPACING.xl}`,
    padding: 20,
    background: COLORS.gradient.primary,
    borderRadius: 16,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#fff",
    boxShadow: SHADOWS.md
  },
  promoContent: {},
  promoLabel: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: "0.5px",
    opacity: 0.9,
    marginBottom: 4
  },
  promoTitle: {
    fontFamily: "'Merriweather', serif",
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 2
  },
  promoDesc: {
    fontSize: 12,
    opacity: 0.8
  },
  promoEmoji: {
    fontSize: 40
  },
  categorySection: {
    padding: `0 ${SPACING.xl} ${SPACING.lg}`,
    borderBottom: `1px solid ${COLORS.border}`
  },
  categoryScroll: {
    display: "flex",
    gap: SPACING.md,
    overflowX: "auto",
    paddingBottom: SPACING.md,
    scrollBehavior: "smooth"
  },
  categoryPill: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    padding: `${SPACING.md} ${SPACING.lg}`,
    borderRadius: 12,
    whiteSpace: "nowrap",
    flexShrink: 0,
    transition: "all 0.3s ease",
    cursor: "pointer"
  },
  catIcon: {
    fontSize: 20
  },
  catName: {
    fontSize: 12,
    fontWeight: 600
  },
  restaurantsSection: {
    padding: `${SPACING.lg} ${SPACING.xl}`
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg
  },
  sectionTitle: {
    fontFamily: "'Merriweather', serif",
    fontSize: 20,
    fontWeight: 700,
    color: COLORS.text
  },
  restaurantCount: {
    fontSize: 12,
    color: COLORS.textSecondary
  },
  restaurantsList: {
    display: "flex",
    flexDirection: "column",
    gap: SPACING.lg
  },
  restaurantCard: {
    background: COLORS.card,
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: SHADOWS.md,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  cardImage: {
    position: "relative",
    width: "100%",
    height: 160,
    background: COLORS.bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  imagePlaceholder: {
    fontSize: 60
  },
  badgeLabel: {
    position: "absolute",
    top: 10,
    left: 10,
    background: COLORS.accent,
    color: "#fff",
    padding: "4px 10px",
    borderRadius: 20,
    fontSize: 11,
    fontWeight: 700
  },
  deliveryTime: {
    position: "absolute",
    bottom: 10,
    right: 10,
    background: "rgba(255, 255, 255, 0.95)",
    padding: "4px 10px",
    borderRadius: 8,
    fontSize: 11,
    fontWeight: 600
  },
  cardInfo: {
    padding: SPACING.lg
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.md
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 4,
    flex: 1
  },
  ratingBadge: {
    fontSize: 12,
    fontWeight: 600,
    color: COLORS.warning,
    whiteSpace: "nowrap",
    marginLeft: SPACING.md
  },
  reviewCount: {
    color: COLORS.textSecondary,
    fontSize: 11,
    marginLeft: 4
  },
  description: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 1.5,
    marginBottom: SPACING.md
  },
  cuisinesTags: {
    display: "flex",
    gap: 6,
    marginBottom: SPACING.md,
    flexWrap: "wrap"
  },
  cuisineTag: {
    fontSize: 11,
    padding: "3px 10px",
    background: COLORS.bg,
    color: COLORS.textSecondary,
    borderRadius: 6,
    fontWeight: 500
  },
  cardBottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: SPACING.md,
    borderTop: `1px solid ${COLORS.border}`
  },
  deliveryFee: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4
  },
  freeDelivery: {
    color: COLORS.success,
    fontWeight: 600
  },
  distance: {
    fontSize: 11,
    color: COLORS.textSecondary
  },
  orderNowBtn: {
    fontSize: 13,
    fontWeight: 700,
    color: COLORS.accent
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px"
  },
  emptyIcon: {
    fontSize: 56,
    marginBottom: SPACING.lg
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: SPACING.sm
  },
  emptyDesc: {
    fontSize: 13,
    color: COLORS.textSecondary
  }
};
