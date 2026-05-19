import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function CartSheet({
  items,
  total,
  onClose,
  onRemove,
  onUpdateQty,
  onCheckout
}) {
  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={(e) => e.stopPropagation()}>
        <div style={styles.handle} />
        
        <div style={styles.header}>
          <h2 style={styles.title}>Your Cart</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {/* Items */}
        <div style={styles.itemsList}>
          {items.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>🛒</div>
              <div style={styles.emptyText}>Cart is empty</div>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <div style={styles.itemInfo}>
                  <h4 style={styles.itemName}>{item.name}</h4>
                  <p style={styles.itemRest}>{item.restaurant}</p>
                  <div style={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</div>
                </div>
                <div style={styles.qtyControl}>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => onUpdateQty(item.id, item.qty - 1)}
                  >
                    −
                  </button>
                  <span style={styles.qtyNum}>{item.qty}</span>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {items.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.summaryRow}>
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div style={styles.summaryRow}>
              <span>Delivery</span>
              <span style={{ color: COLORS.success }}>Free</span>
            </div>
            <div style={{...styles.summaryRow, fontWeight: 700, fontSize: 15, paddingTop: SPACING.lg, borderTop: `1px solid ${COLORS.border}`}}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button style={styles.checkoutBtn} onClick={onCheckout}>
              Place Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: COLORS.overlay,
    zIndex: 100,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    animation: "slideUp 0.3s ease"
  },
  sheet: {
    width: "100%",
    maxWidth: 480,
    maxHeight: "85vh",
    background: COLORS.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    display: "flex",
    flexDirection: "column",
    boxShadow: SHADOWS.xl
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    background: COLORS.border,
    margin: "10px auto 10px"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: `0 ${SPACING.xl} ${SPACING.lg}`,
    borderBottom: `1px solid ${COLORS.border}`
  },
  title: {
    fontFamily: "'Merriweather', serif",
    fontSize: 18,
    fontWeight: 700,
    color: COLORS.text
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: COLORS.bg,
    border: "none",
    fontSize: 16,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  itemsList: {
    overflowY: "auto",
    flex: 1,
    padding: SPACING.xl
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: SPACING.lg,
    borderBottom: `1px solid ${COLORS.border}`,
    marginBottom: SPACING.lg
  },
  itemInfo: {
    flex: 1
  },
  itemName: {
    fontSize: 13,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 2
  },
  itemRest: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 6
  },
  itemPrice: {
    fontSize: 13,
    fontWeight: 700,
    color: COLORS.accent
  },
  qtyControl: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: COLORS.bg,
    borderRadius: 8,
    padding: "4px 6px"
  },
  qtyBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    border: `1px solid ${COLORS.border}`,
    background: COLORS.card,
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.3s ease"
  },
  qtyNum: {
    fontSize: 12,
    fontWeight: 700,
    minWidth: 16,
    textAlign: "center"
  },
  empty: {
    textAlign: "center",
    padding: "40px 20px"
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: SPACING.lg
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: 500
  },
  footer: {
    padding: SPACING.xl,
    borderTop: `1px solid ${COLORS.border}`,
    background: COLORS.bg
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    marginBottom: SPACING.md,
    color: COLORS.textSecondary
  },
  checkoutBtn: {
    width: "100%",
    padding: SPACING.lg,
    background: COLORS.gradient.primary,
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    marginTop: SPACING.lg,
    transition: "all 0.3s ease"
  }
};
