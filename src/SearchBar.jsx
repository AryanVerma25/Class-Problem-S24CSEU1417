function SearchBar({ search, setSearch }) {
  return (
    <div style={styles.searchWrapper}>
      <span style={styles.searchIcon}>🔍</span>
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.searchInput}
      />
      {search && (
        <button onClick={() => setSearch("")} style={styles.clearBtn}>
          ✕
        </button>
      )}
    </div>
  );
}

const styles = {
  searchWrapper: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    borderRadius: "14px",
    border: "2px solid #e5e7eb",
    padding: "10px 16px",
    marginBottom: "16px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    gap: "10px",
  },
  searchIcon: {
    fontSize: "1.1rem",
  },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "1rem",
    color: "#1a1a2e",
    background: "transparent",
  },
  clearBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#9ca3af",
    fontSize: "1rem",
    padding: "2px 6px",
    borderRadius: "6px",
  },
};

export default SearchBar;
