const categoryIcons = {
  Electronics: "⚡",
  Clothing: "👕",
  Home: "🏠",
};

function ProductCard({ product }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardIcon}>
        {categoryIcons[product.category] || "📦"}
      </div>
      <div style={styles.cardInfo}>
        <h3 style={styles.productName}>{product.name}</h3>
        <span style={styles.categoryBadge}>{product.category}</span>
      </div>
      <div style={styles.price}>₹{product.price.toLocaleString()}</div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    borderRadius: "16px",
    padding: "16px 20px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    border: "1px solid #f3f4f6",
    gap: "16px",
  },
  cardIcon: {
    fontSize: "1.8rem",
    width: "44px",
    height: "44px",
    background: "#f3f4f6",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  cardInfo: {
    flex: 1,
  },
  productName: {
    margin: "0 0 4px 0",
    fontSize: "1rem",
    fontWeight: "700",
    color: "#1a1a2e",
  },
  categoryBadge: {
    background: "#ede9fe",
    color: "#7c3aed",
    fontSize: "0.75rem",
    fontWeight: "600",
    padding: "2px 10px",
    borderRadius: "20px",
  },
  price: {
    fontWeight: "800",
    fontSize: "1.05rem",
    color: "#059669",
    whiteSpace: "nowrap",
  },
};

export default ProductCard;
