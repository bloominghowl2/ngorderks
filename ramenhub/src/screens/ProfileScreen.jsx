import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function ProfileScreen({
  userName,
  userEmail,
  orders,
  userSettings,
  onSettingsChange,
  onLogout,
  cartCount
}) {
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;
  const totalSpent = orders
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div style={styles.screen}>
      {/* Header */}
      <div style={styles.headerBg}>
        <div style={styles.profileHeader}>
          <div style={styles.avatar}>👤</div>
          <h1 style={styles.name}>{userName}</h1>
          <p style={styles.email}>{userEmail}</p>
        </div>
      </div>

      {/* Stats */}
      <div style={styles.statsSection}>
        <div style={styles.stat}>
          <div style={styles.statValue}>{deliveredCount}</div>
          <div style={styles.statLabel}>Orders</div>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.stat}>
          <div style={styles.statValue}>${totalSpent.toFixed(2)}</div>
          <div style={styles.statLabel}>Total Spent</div>
        </div>
        <div style={styles.statDivider} />
        <div style={styles.stat}>
          <div style={styles.statValue}>{Math.floor(totalSpent / 10)}</div>
          <div style={styles.statLabel}>Points</div>
        </div>
      </div>

      {/* Sections */}
      <div style={styles.content}>
        {/* Account */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Account</h3>
          <div style={styles.settingRow}>
            <div>
              <div style={styles.settingLabel}>Email</div>
              <div style={styles.settingValue}>{userEmail}</div>
            </div>
          </div>
          <div style={styles.settingRow}>
            <div>
              <div style={styles.settingLabel}>Phone</div>
              <div style={styles.settingValue}>+81-90-1234-5678</div>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Preferences</h3>
          
          <div style={styles.toggleRow}>
            <div>
              <div style={styles.settingLabel}>Notifications</div>
              <div style={styles.settingDesc}>Order updates & promotions</div>
            </div>
            <div
              style={{
                ...styles.toggle,
                background: userSettings.notifications ? COLORS.success : COLORS.border
              }}
              onClick={() =>
                onSettingsChange({
                  ...userSettings,
                  notifications: !userSettings.notifications
                })
              }
            >
              <div
                style={{
                  ...styles.toggleDot,
                  transform: userSettings.notifications
                    ? "translateX(22px)"
                    : "translateX(0)"
                }}
              />
            </div>
          </div>

          <div style={styles.toggleRow}>
            <div>
              <div style={styles.settingLabel}>Rewards</div>
              <div style={styles.settingDesc}>Earn points on purchases</div>
            </div>
            <div
              style={{
                ...styles.toggle,
                background: userSettings.rewards ? COLORS.success : COLORS.border
              }}
              onClick={() =>
                onSettingsChange({
                  ...userSettings,
                  rewards: !userSettings.rewards
                })
              }
            >
              <div
                style={{
                  ...styles.toggleDot,
                  transform: userSettings.rewards
                    ? "translateX(22px)"
                    : "translateX(0)"
                }}
              />
            </div>
          </div>

          <div style={styles.toggleRow}>
            <div>
              <div style={styles.settingLabel}>Auto-Reorder</div>
              <div style={styles.settingDesc}>Quick reorder favorites</div>
            </div>
            <div
              style={{
                ...styles.toggle,
                background: userSettings.autoReorder ? COLORS.success : COLORS.border
              }}
              onClick={() =>
                onSettingsChange({
                  ...userSettings,
                  autoReorder: !userSettings.autoReorder
                })
              }
            >
              <div
                style={{
                  ...styles.toggleDot,
                  transform: userSettings.autoReorder
                    ? "translateX(22px)"
                    : "translateX(0)"
                }}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={styles.section}>
          <button style={styles.secondaryBtn}>
            💬 Help & Support
          </button>
          <button style={styles.secondaryBtn}>
            ⭐ Rate App
          </button>
        </div>

        {/* Logout */}
        <div style={styles.section}>
          <button style={styles.dangerBtn} onClick={onLogout}>
            🚪 Sign Out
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
  headerBg: {
    background: COLORS.gradient.primary,
    color: "#fff",
    padding: "40px 20px 20px"
  },
  profileHeader: {
    textAlign: "center"
  },
  avatar: {
    fontSize: 56,
    marginBottom: SPACING.lg,
    display: "inline-block",
    background: "rgba(255, 255, 255, 0.2)",
    width: 100,
    height: 100,
    borderRadius: 50,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.lg
  },
  name: {
    fontFamily: "'Merriweather', serif",
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 4
  },
  email: {
    fontSize: 13,
    opacity: 0.8
  },
  statsSection: {
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    padding: SPACING.lg,
    background: COLORS.card,
    borderBottom: `1px solid ${COLORS.border}`,
    margin: "-20px 0 0 0"
  },
  stat: {
    textAlign: "center",
    flex: 1
  },
  statValue: {
    fontSize: 18,
    fontWeight: 700,
    color: COLORS.accent,
    marginBottom: 4
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: 600
  },
  statDivider: {
    width: 1,
    height: 30,
    background: COLORS.border
  },
  content: {
    padding: SPACING.xl
  },
  section: {
    marginBottom: SPACING.lg
  },
  sectionTitle: {
    fontFamily: "'Merriweather', serif",
    fontSize: 16,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderBottom: `1px solid ${COLORS.border}`
  },
  settingRow: {
    background: COLORS.card,
    padding: SPACING.lg,
    borderRadius: 10,
    marginBottom: SPACING.md,
    boxShadow: SHADOWS.sm
  },
  toggleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: COLORS.card,
    padding: SPACING.lg,
    borderRadius: 10,
    marginBottom: SPACING.md,
    boxShadow: SHADOWS.sm
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 4
  },
  settingValue: {
    fontSize: 12,
    color: COLORS.textSecondary
  },
  settingDesc: {
    fontSize: 11,
    color: COLORS.textSecondary
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    position: "relative",
    cursor: "pointer",
    transition: "background 0.3s ease"
  },
  toggleDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    background: "#fff",
    position: "absolute",
    top: 2,
    left: 2,
    transition: "transform 0.3s ease",
    boxShadow: SHADOWS.sm
  },
  secondaryBtn: {
    width: "100%",
    padding: SPACING.lg,
    background: COLORS.card,
    color: COLORS.text,
    border: `1px solid ${COLORS.border}`,
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    marginBottom: SPACING.md,
    transition: "all 0.3s ease"
  },
  dangerBtn: {
    width: "100%",
    padding: SPACING.lg,
    background: COLORS.danger,
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s ease"
  }
};
