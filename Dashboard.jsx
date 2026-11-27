import { useState, useEffect } from "react";
import { categories } from "../../data";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Dashboard.css";

export default function Dashboard({ setPage, setProductId, user }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    getProducts();
  }, []);

  async function getProducts() {
    try {
      const response = await fetch("http://localhost:5000/api/listings");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      setProducts(data);
    } catch (error) {
      console.log(error.message);
    }
  }

  const shown = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard">
      <h1 className="title">{user ? "Hi " + user.name.split(" ")[0] + "!" : "Browse items"}</h1>
      <p className="subtitle">Find something useful or list your own items.</p>

      <input
        className="search"
        type="text"
        placeholder="Search for books, gadgets, clothes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="tabs">
        {["All", ...categories.map((c) => c.name)].map((name) => (
          <button
            key={name}
            className={category === name ? "tab on" : "tab"}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <h2 className="heading">Featured Listings</h2>

      {shown.length === 0 ? (
        <p className="empty">No items found.</p>
      ) : (
        <div className="grid">
          {shown.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onOpen={() => {
                setProductId(p.id);
                setPage("product");
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
