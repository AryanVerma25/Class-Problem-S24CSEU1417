import { useState } from "react";
import ProductCard from "./ProductCard.jsx";
import SearchBar from "./SearchBar.jsx";
import CategoryFilter from "./CategoryFilter.jsx";

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 },
];

const categories = ["All", "Electronics", "Clothing", "Home"];

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>🛒 Product Store</h1>
        <p style={styles.subtitle}>Search and filter products instantly</p>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <p style={styles.resultCount}>
        {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
      </p>

      <div style={styles.productList}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div style={styles.noResult}>
            <div style={styles.noResultIcon}>😕</div>
            <p style={styles.noResultText}>No products found</p>
            <p style={styles.noResultSub}>Try a different search or category</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0f4ff 0%, #fdf6ff 100%)",
    fontFamily: "'Segoe UI', sans-serif",
    padding: "30px 20px",
    maxWidth: "600px",
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: "28px",
  },
  title: {
    fontSize: "2rem",
    fontWeight: "800",
    color: "#1a1a2e",
    margin: "0 0 6px 0",
  },
  subtitle: {
    color: "#6b7280",
    fontSize: "0.95rem",
    margin: 0,
  },
  resultCount: {
    fontSize: "0.85rem",
    color: "#9ca3af",
    margin: "0 0 14px 4px",
  },
  productList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  noResult: {
    textAlign: "center",
    padding: "50px 20px",
  },
  noResultIcon: {
    fontSize: "3rem",
    marginBottom: "10px",
  },
  noResultText: {
    fontSize: "1.1rem",
    fontWeight: "700",
    color: "#374151",
    margin: "0 0 6px 0",
  },
  noResultSub: {
    color: "#9ca3af",
    fontSize: "0.9rem",
    margin: 0,
  },
};

export default App;
