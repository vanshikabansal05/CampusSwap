import { useState } from "react";
import { categories } from "../../data";
import "./Home.css";

export default function Home({ setPage }) {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault(); 
    setPage("browse");  
  };

  return (
    <div>
      <section className="hero">
        <div className="hero-left">
          <h1>
            Buy. Sell. Reuse.
            <span>On Campus.</span>
          </h1>
          <p>The student marketplace for second-hand books, gadgets, clothes and more.</p>

          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for books, gadgets, hostel items..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="btn" type="submit">Search</button>
          </form>

          <div className="badges">
            <span>🏷️ Affordable Prices</span>
            <span>🏫 Campus Only</span>
            <span>🛡️ Safe & Trusted</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="phone">
            <div className="phone-top">CampusSwap</div>
            <div className="phone-grid">
              <div className="tile t-orange">📖</div>
              <div className="tile t-blue">💻</div>
              <div className="tile t-light">🧥</div>
              <div className="tile t-light">👕</div>
              <div className="tile t-green">🌿</div>
              <div className="tile t-sale">For Sale</div>
            </div>
          </div>
          <div className="person l">🧑‍🎓</div>
          <div className="person r">🧑‍🎓</div>
        </div>
      </section>

      <h2 className="section-title">Popular Categories</h2>
      <div className="cat-grid">
        {categories.map((c) => (
          <a key={c.name} href="#" className="cat-card" onClick={() => setPage("browse")}>
            <div>{c.icon}</div>
            {c.name}
          </a>
        ))}
      </div>
    </div>
  );
}