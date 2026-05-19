import { COLORS, SHADOWS, SPACING } from "../constants/colors";

export default function SearchScreen({
  searchQuery,
  onSearchChange,
  restaurants,
  categories,
  selectedCategory,
  onCategorySelect,
  onRestaurantClick,
  onBack,
  cartCount
}) {
  return (
    <div style={styles.screen}>
      {/* Header */}
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <h1 style={styles.title}>Search</h1>
        <div style={{ width: 44 }} />
      </div>

      {/* Search Input */}
      <div style={styles.searchSection}>
        <div style={styles.searchWrapper}>
          <span style={styles.icon}>🔍</span>
          <input
            style={styles.input}
            type="text"
            placeholder="Search restaurants, dishes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            autoFocus
          />
          {searchQuery && (
            <button style={styles.clearBtn} onClick={() => onSearchChange("")}>✕</button>
          )}
        </div>
      </div>

      {/* Categories Filter */}
      <div style={styles.categoriesSection}>
        <div style={styles.categoryScroll}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              style={{
                ...styles.categoryBtn,
                background: selectedCategory === cat.id ? COLORS.primary : COLORS.card,
                color: selectedCategory === cat.id ? "#fff" : COLORS.text
              }}
              onClick={() => onCategorySelect(cat.id)}
            >
              <span>{cat.icon}</span>
              <span style={styles.catLabel}>{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      <div style={styles.resultsSection}>
        {restaurants.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🍜</div>
            <div style={styles.emptyTitle}>No results found</div>
            <div style={styles.emptyDesc}>Try another search term</div>
          </div>
        ) : (
          <>
            <div style={styles.resultCount}>{restaurants.length} results</div>
            {restaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                style={styles.resultCard}
                onClick={() => onRestaurantClick(restaurant)}
              >
                <div style={styles.resultImage}>{restaurant.image}</div>
                <div style={styles.resultInfo}>
                  <h3 style={styles.resultName}>{restaurant.name}</h3>
                  <p style={styles.resultDesc}>{restaurant.description}</p>
                  <div style={styles.resultMeta}>
                    <span>⭐ {restaurant.rating}</span>
                    <span>•</span>
                    <span>{restaurant.distance}</span>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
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
  searchSection: {
    padding: SPACING.lg,
    background: COLORS.card,
    borderBottom: `1px solid ${COLORS.border}`
  },
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    padding: `${SPACING.md} ${SPACING.lg}`,
    background: COLORS.bg,
    borderRadius: 12
  },
  icon: {
    fontSize: 18,
    marginRight: SPACING.md,
    color: COLORS.textSecondary
  },
  input: {
    flex: 1,
    border: "none",
    background: "transparent",
    fontSize: 14,
    color: COLORS.text,
    fontFamily: "'DM Sans', sans-serif"
  },
  clearBtn: {
    background: "none",
    border: "none",
    fontSize: 16,
    cursor: "pointer",
    color: COLORS.textSecondary,
    padding: 0
  },
  categoriesSection: {
    padding: `${SPACING.lg} ${SPACING.xl}`,
    borderBottom: `1px solid ${COLORS.border}`
  },
  categoryScroll: {
    display: "flex",
    gap: SPACING.sm,
    overflowX: "auto"
  },
  categoryBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    padding: `${SPACING.md} ${SPACING.lg}`,
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "all 0.3s ease",
    flexShrink: 0
  },
  catLabel: {
    fontSize: 11,
    fontWeight: 600
  },
  resultsSection: {
    padding: SPACING.xl
  },
  resultCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
    fontWeight: 600
  },
  resultCard: {
    display: "flex",
    gap: SPACING.lg,
    background: COLORS.card,
    borderRadius: 12,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: SHADOWS.sm
  },
  resultImage: {
    fontSize: 40,
    minWidth: 50,
    textAlign: "center"
  },
  resultInfo: {
    flex: 1
  },
  resultName: {
    fontSize: 14,
    fontWeight: 700,
    color: COLORS.text,
    marginBottom: 4
  },
  resultDesc: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 1.4,
    marginBottom: SPACING.sm
  },
  resultMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    display: "flex",
    gap: 8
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
