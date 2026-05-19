import { COLORS, SPACING } from "../constants/colors";

export default function OrderSuccess({ order }) {
  return (
    <div style={styles.overlay}>
      <div className="scale-in" style={styles.card}>
        <div style={styles.icon}>✅</div>
        <h2 style={styles.title}>Order Confirmed!</h2>
        <p style={styles.subtitle}>Your delicious ramen is being prepared</p>
        
        <div style={styles.orderInfo}>
          <div style={styles.infoRow}>
            <span style={styles.label}>Order ID</span>
            <span style={styles.value}>#{order.id}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.label}>Estimated Time</span>
            <span style={styles.value}>{order.deliveryTime} min</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: COLORS.bg,
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    animation: "fadeIn 0.5s ease"
  },
  card: {
    textAlign: "center",
    padding: "40px 20px"
  },
  icon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
    display: "inline-block",
    animation: "pulse 0.6s ease-in-out"
  },
  title: {
    fontFamily: "'Merriweather', serif",
    fontSize: 28,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: SPACING.md
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl
  },
  orderInfo: {
    background: COLORS.card,
    padding: SPACING.lg,
    borderRadius: 12,
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)"
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    padding: "8px 0"
  },
  label: {
    color: COLORS.textSecondary,
    fontWeight: 500
  },
  value: {
    color: COLORS.accent,
    fontWeight: 700
  }
};
