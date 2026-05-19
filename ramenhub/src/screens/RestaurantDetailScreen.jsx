import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function RestaurantDetailScreen({
  restaurant,
  onBack,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onUpdateQty,
  cartCount
}) {
  return (
    <div style={styles.screen}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 style={styles.title}>{restaurant.name}</h1>
        <div style={{ width: 44 }} />
      </div>

      {/* Restaurant Hero */}
      <div style={styles.hero}>
        <div style={styles.heroImage}>{restaurant.image}</div>
        <div style={styles.heroInfo}>
          <h2 style={styles.heroName}>{restaurant.name}</h2>
          <div style={styles.heroMeta}>
            <span style={styles.rating}>⭐ {restaurant.rating}</span>
            <span style={styles.divider}>•</span>
            <span style={styles.reviews}>{restaurant.reviews} reviews</span>
            <span style={styles.divider}>•</span>
            <span style={styles.distance}>{restaurant.distance}</span>
          </div>
          <p style={styles.desc}>{restaurant.description}</p>
          <div style={styles.heroTags}>
            {restaurant.cuisines.map((c) => (
              <span key={c} style={styles.tag}>{c}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div style={styles.menuSection}>
        <h3 style={styles.menuTitle}>Menu</h3>
        
        {restaurant.menu.map((item, idx) => {
          const inCart = cart[item.id];
          return (
            <div
              key={item.id}
              className="fade-up"
              style={{ ...styles.menuItem, animationDelay: `${0.03 * idx}s` }}
            >
              <div style={styles.itemMain}>
                <div style={styles.itemImage}>{item.image}</div>
                <div style={styles.itemInfo}>
                  <div style={styles.itemHead}>
                    <h4 style={styles.itemName}>{item.name}</h4>
                    {item.popular && <span style={styles.popularBadge}>Popular</span>}
                  </div>
                  <p style={styles.itemDesc}>{item.desc}</p>
                  <div style={styles.itemFooter}>
                    <span style={styles.itemPrice}>${item.price.toFixed(2)}</span>
                    <span style={styles.itemRating}>⭐ {item.rating}</span>
                  </div>
                </div>
              </div>

              {/* Add/Remove Controls */}
              <div style={styles.controls}>
                {inCart ? (
                  <div style={styles.qtyControl}>
                    <button style={styles.qtyBtn} onClick={() => onRemoveFromCart(item.id)}>−</button>
                    <span style={styles.qtyNum}>{inCart.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => onAddToCart(item, restaurant)}>+</button>
                  </div>
                ) : (
                  <button style={styles.addBtn} onClick={() => onAddToCart(item, restaurant)}>Add</button>
                )}
              </div>
            </div>
          );
        })}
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
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.lg,
    background: COLORS.card,
    borderBottom: `1px solid ${COLORS.border}`,
    position: "sticky",
    top: 0,
    zIndex: 10
  },
  backBtn: {
    background: "none",
    border: "none",
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text,
    cursor: "pointer",
    padding: SPACING.md,
    borderRadius: 8,
    transition: "all 0.3s ease"
  },
  title: {
    fontSize: 15,
    fontWeight: 700,
    color: COLORS.text,
    flex: 1,
    textAlign: "center"
  },
  hero: {
    padding: SPACING.xl,
    background: COLORS.card,
    borderBottom: `1px solid ${COLORS.border}`
  },
  heroImage: {
    fontSize: 80,
    textAlign: "center",
    marginBottom: SPACING.lg
  },
  heroInfo: {},
  heroName: {
    fontFamily: "'Merriweather', serif",
    fontSize: 24,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: SPACING.md
  },
  heroMeta: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md
  },
  rating: {
    fontWeight: 700,
    color: COLORS.warning
  },
  divider: {
    color: COLORS.border
  },
  reviews: {},
  distance: {},
  desc: {
    fontSize: 13,
    lineHeight: 1.6,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md
  },
  heroTags: {
    display: "flex",
    gap: SPACING.sm,
    flexWrap: "wrap"
  },
  tag: {
    fontSize: 11,
    padding: "4px 10px",
    background: COLORS.bg,
    color: COLORS.text,
    borderRadius: 6,
    fontWeight: 600
  },
  menuSection: {
    padding: SPACING.xl
  },
  menuTitle: {
    fontFamily: "'Merriweather', serif",
    fontSize: 20,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: SPACING.lg
  },
  menuItem: {
    background: COLORS.card,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: SHADOWS.sm,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  itemMain: {
    display: "flex",
    gap: SPACING.lg,
    flex: 1
  },
  itemImage: {
    fontSize: 48,
    minWidth: 60,
    textAlign: "center"
  },
  itemInfo: {
    flex: 1
  },
  itemHead: {
    display: "flex",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: 4
  },
  itemName: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text
  },
  popularBadge: {
    fontSize: 10,
    padding: "2px 8px",
    background: COLORS.accentLight,
    color: COLORS.accent,
    borderRadius: 4,
    fontWeight: 700
  },
  itemDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 1.4,
    marginBottom: SPACING.sm
  },
  itemFooter: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.accent
  },
  itemRating: {
    fontSize: 11,
    color: COLORS.warning
  },
  controls: {
    flexShrink: 0
  },
  addBtn: {
    padding: "8px 16px",
    background: COLORS.primary,
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  qtyControl: {
    display: "flex",
    alignItems: "center",
    gap: SPACING.sm,
    background: COLORS.bg,
    borderRadius: 8,
    padding: "4px 8px"
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    border: `1px solid ${COLORS.border}`,
    background: COLORS.card,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
    transition: "all 0.3s ease"
  },
  qtyNum: {
    fontSize: 13,
    fontWeight: 700,
    minWidth: 20,
    textAlign: "center"
  }
};
