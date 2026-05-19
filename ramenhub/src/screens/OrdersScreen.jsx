import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function OrdersScreen({ orders, onOrderClick, onBack, cartCount }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return COLORS.success;
      case "confirmed":
      case "preparing":
        return COLORS.warning;
      case "on_the_way":
        return COLORS.info;
      default:
        return COLORS.textSecondary;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "delivered":
        return "✅";
      case "preparing":
        return "👨‍🍳";
      case "on_the_way":
        return "🚗";
      case "confirmed":
        return "📦";
      default:
        return "⏳";
    }
  };

  return (
    <div style={styles.screen}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 style={styles.title}>Orders</h1>
        <div style={{ width: 44 }} />
      </div>

      {/* Orders List */}
      <div style={styles.content}>
        {orders.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📋</div>
            <div style={styles.emptyTitle}>No orders yet</div>
            <div style={styles.emptyDesc}>Start ordering delicious ramen!</div>
          </div>
        ) : (
          <>
            <div style={styles.ordersCount}>{orders.length} orders</div>
            {orders.map((order) => (
              <div
                key={order.id}
                style={styles.orderCard}
                onClick={() => order.status !== "delivered" && onOrderClick(order)}
              >
                {/* Left Section */}
                <div style={styles.orderLeft}>
                  <h3 style={styles.restaurantName}>{order.restaurant}</h3>
                  <div style={styles.orderDate}>{order.date} at {order.time}</div>
                  <div style={styles.itemCount}>{order.items.length} items</div>
                </div>

                {/* Middle Section */}
                <div style={styles.orderMiddle}>
                  <div style={{ ...styles.statusBadge, color: getStatusColor(order.status) }}>
                    {getStatusIcon(order.status)}
                  </div>
                </div>

                {/* Right Section */}
                <div style={styles.orderRight}>
                  <div style={styles.totalPrice}>${order.total.toFixed(2)}</div>
                  <div style={{ ...styles.status, color: getStatusColor(order.status) }}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace(/_/g, " ")}
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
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
  content: {
    padding: SPACING.xl
  },
  ordersCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
    fontWeight: 600
  },
  orderCard: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: COLORS.card,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    boxShadow: SHADOWS.sm,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  orderLeft: {
    flex: 1
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 4
  },
  orderDate: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 4
  },
  itemCount: {
    fontSize: 11,
    color: COLORS.textSecondary
  },
  orderMiddle: {
    padding: "0 SPACING.lg"
  },
  statusBadge: {
    fontSize: 24
  },
  orderRight: {
    textAlign: "right"
  },
  totalPrice: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 4
  },
  status: {
    fontSize: 11,
    fontWeight: 600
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
