import { COLORS, SPACING } from "../constants/colors";

export default function BottomNav({ currentScreen, onScreenChange, cartCount }) {
  const tabs = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "search", icon: "🔍", label: "Search" },
    { id: "orders", icon: "📋", label: "Orders" },
    { id: "profile", icon: "👤", label: "Profile" }
  ];

  return (
    <div style={styles.nav}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          style={{
            ...styles.tab,
            color: currentScreen === tab.id ? COLORS.accent : COLORS.textSecondary
          }}
          onClick={() => onScreenChange(tab.id)}
        >
          <div style={styles.iconContainer}>
            <span style={styles.icon}>{tab.icon}</span>
            {tab.id === "home" && cartCount > 0 && (
              <div style={styles.cartBadge}>{cartCount}</div>
            )}
          </div>
          <span style={styles.label}>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}

const styles = {
  nav: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    background: COLORS.card,
    borderTop: `1px solid ${COLORS.border}`,
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    zIndex: 50
  },
  tab: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    background: "none",
    border: "none",
    cursor: "pointer",
    flex: 1,
    padding: SPACING.md,
    transition: "all 0.3s ease",
    color: COLORS.textSecondary,
    fontFamily: "'DM Sans', sans-serif"
  },
  iconContainer: {
    position: "relative",
    fontSize: 20
  },
  icon: {},
  cartBadge: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    background: COLORS.accent,
    color: "#fff",
    fontSize: 10,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  label: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: "0.3px"
  }
};
