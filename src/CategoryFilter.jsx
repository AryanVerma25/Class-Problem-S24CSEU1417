const categoryIcons = {
  All: "🏷️",
  Electronics: "⚡",
  Clothing: "👕",
  Home: "🏠",
};

function CategoryFilter({ categories, selectedCategory, setSelectedCategory }) {
  return (
    <div style={styles.categoryRow}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelectedCategory(cat)}
          style={{
            ...styles.catBtn,
            ...(selectedCategory === cat ? styles.catBtnActive : {}),
          }}
        >
          {categoryIcons[cat]} {cat}
        </button>
      ))}
    </div>
  );
}

const styles = {
  categoryRow: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  catBtn: {
    padding: "8px 16px",
    borderRadius: "30px",
    border: "2px solid #e5e7eb",
    background: "#fff",
    cursor: "pointer",
    fontSize: "0.88rem",
    fontWeight: "600",
    color: "#4b5563",
  },
  catBtnActive: {
    background: "#4f46e5",
    borderColor: "#4f46e5",
    color: "#fff",
    boxShadow: "0 4px 12px rgba(79,70,229,0.3)",
  },
};

export default CategoryFilter;
