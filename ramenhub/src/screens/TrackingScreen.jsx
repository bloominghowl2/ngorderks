import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function TrackingScreen({ order, orderProgress, onBack }) {
  const getTimeLeft = () => {
    const now = new Date();
    const delivery = new Date(order.estimatedDelivery);
    const diff = delivery - now;
    const minutes = Math.ceil(diff / 60000);
    return minutes > 0 ? minutes : 0;
  };

  return (
    <div style={styles.screen}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 style={styles.title}>Order #{order.id}</h1>
        <div style={{ width: 44 }} />
      </div>

      {/* Order Status */}
      <div style={styles.statusSection}>
        <div style={styles.statusCard}>
          <div style={styles.statusLabel}>
            {order.status === "delivered" ? "✅ Delivered" : "🚗 On the way"}
          </div>
          <div style={styles.timeLeft}>
            {order.status === "delivered" ? "Completed" : `${getTimeLeft()} min left`}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={styles.progressSection}>
        <div style={styles.progressBar}>
          <div
            style={{
              ...styles.progressFill,
              width: `${Math.min(orderProgress, 100)}%`
            }}
          />
        </div>
        <div style={styles.progressSteps}>
          <div
            style={{
              ...styles.step,
              color: orderProgress >= 25 ? COLORS.success : COLORS.textSecondary
            }}
          >
            <div style={styles.stepIcon}>📦</div>
            <div style={styles.stepName}>Confirming</div>
          </div>
          <div
            style={{
              ...styles.step,
              color: orderProgress >= 50 ? COLORS.success : COLORS.textSecondary
            }}
          >
            <div style={styles.stepIcon}>👨‍🍳</div>
            <div style={styles.stepName}>Preparing</div>
          </div>
          <div
            style={{
              ...styles.step,
              color: orderProgress >= 75 ? COLORS.success : COLORS.textSecondary
            }}
          >
            <div style={styles.stepIcon}>🛵</div>
            <div style={styles.stepName}>On Way</div>
          </div>
          <div
            style={{
              ...styles.step,
              color: orderProgress >= 100 ? COLORS.success : COLORS.textSecondary
            }}
          >
            <div style={styles.stepIcon}>🏠</div>
            <div style={styles.stepName}>Arrived</div>
          </div>
        </div>
      </div>

      {/* Order Details */}
      <div style={styles.detailsSection}>
        <h3 style={styles.sectionTitle}>Order Details</h3>
        
        {/* Restaurant Info */}
        <div style={styles.infoCard}>
          <div style={styles.infoTitle}>Restaurant</div>
          <div style={styles.infoValue}>{order.restaurant}</div>
        </div>

        {/* Items */}
        <div style={styles.infoCard}>
          <div style={styles.infoTitle}>Items ({order.items.length})</div>
          {order.items.map((item) => (
            <div key={item.id} style={styles.itemRow}>
              <span>{item.qty}x {item.name}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* Cost Breakdown */}
        <div style={styles.infoCard}>
          <div style={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
          <div style={styles.summaryRow}>
            <span>Delivery</span>
            <span style={{ color: COLORS.success }}>Free</span>
          </div>
          <div style={{ ...styles.summaryRow, fontWeight: 700, fontSize: 14, paddingTop: SPACING.md, borderTop: `1px solid ${COLORS.border}`, marginTop: SPACING.md }}>
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={styles.actionButtons}>
          <button style={styles.actionBtn}>
            💬 Message
          </button>
          <button style={styles.actionBtn}>
            📞 Call
          </button>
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
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.lg,
    background: COLORS.card,
    borderBottom: `1px solid ${COLORS.border}`
  },
  backBtn: {
    background: "none",
    border: "none",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
    padding: SPACING.md,
    borderRadius: 8
  },
  title: {
    fontSize: 15,
    fontWeight: 700,
    flex: 1,
    textAlign: "center"
  },
  statusSection: {
    padding: SPACING.xl,
    background: COLORS.card
  },
  statusCard: {
    background: COLORS.gradient.primary,
    color: "#fff",
    padding: SPACING.xl,
    borderRadius: 16,
    textAlign: "center"
  },
  statusLabel: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: SPACING.md
  },
  timeLeft: {
    fontFamily: "'Merriweather', serif",
    fontSize: 28,
    fontWeight: 700
  },
  progressSection: {
    padding: SPACING.xl
  },
  progressBar: {
    width: "100%",
    height: 6,
    background: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: SPACING.xl
  },
  progressFill: {
    height: "100%",
    background: COLORS.gradient.primary,
    transition: "width 0.3s ease"
  },
  progressSteps: {
    display: "flex",
    justifyContent: "space-between"
  },
  step: {
    textAlign: "center",
    flex: 1,
    transition: "color 0.3s ease"
  },
  stepIcon: {
    fontSize: 24,
    marginBottom: 4
  },
  stepName: {
    fontSize: 11,
    fontWeight: 600
  },
  detailsSection: {
    padding: SPACING.xl
  },
  sectionTitle: {
    fontFamily: "'Merriweather', serif",
    fontSize: 16,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: SPACING.lg
  },
  infoCard: {
    background: COLORS.card,
    padding: SPACING.lg,
    borderRadius: 12,
    marginBottom: SPACING.lg,
    boxShadow: SHADOWS.sm
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md
  },
  infoValue: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text
  },
  itemRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    padding: "6px 0",
    borderBottom: `1px solid ${COLORS.border}`
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    marginBottom: SPACING.md,
    color: COLORS.textSecondary
  },
  actionButtons: {
    display: "flex",
    gap: SPACING.lg
  },
  actionBtn: {
    flex: 1,
    padding: SPACING.lg,
    background: COLORS.card,
    color: COLORS.text,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s ease"
  }
};
