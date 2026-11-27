import { useState, useEffect } from "react";
import "./ProductDetails.css";

export default function ProductDetails({ productId, setPage, token }) {

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/listings/" + productId)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(error => console.log(error))
      .finally(() => setLoading(false));

    if (token) {
      checkSaved();
    }
  }, [productId]);

  async function checkSaved() {
    const res = await fetch("http://localhost:5000/api/favorites", {
      headers: { Authorization: "Bearer " + token }
    });

    const data = await res.json();

    if (Array.isArray(data)) {
      setSaved(data.some(p => p.id === productId));
    }
  }

  async function toggleSave() {

    if (!token) {
      alert("Please login first");
      setPage("login");
      return;
    }

    const res = await fetch(
      "http://localhost:5000/api/favorites/" + productId,
      {
        method: saved ? "DELETE" : "POST",
        headers: { Authorization: "Bearer " + token }
      }
    );

    if (res.ok) {
      setSaved(!saved);
    }
  }

  function contactSeller() {
    if (!token) {
      alert("Please login first");
      setPage("login");
    } else {
      setShowContact(true);
    }
  }

  if (loading) {
    return <p className="empty">Loading...</p>;
  }

  if (!product || product.message) {
    return <p className="empty">Product not found</p>;
  }

  return (
    <div className="product">

      <button className="back" onClick={() => setPage("browse")}>
        ‹ Back
      </button>

      <div className="box">

        <div className="photo">{product.emoji}</div>

        <div className="info">

          <h1 className="name">{product.title}</h1>

          <div className="price-row">
            <span className="price">₹{product.price}</span>
            <span className="tag">{product.condition}</span>
          </div>

          <p className="about">{product.desc}</p>

          <div className="table">
            <div>
              <b>Category</b>
              <span>{product.category}</span>
            </div>
            <div>
              <b>Location</b>
              <span>{product.location}</span>
            </div>
            <div>
              <b>Posted by</b>
              <span>{product.seller}</span>
            </div>
          </div>

          {showContact && (
            <div className="contact">📞 Phone: {product.phone}</div>
          )}

          <div className="buttons">
            <button className="call" onClick={contactSeller}>
              Contact Seller
            </button>

            <button className="save" onClick={toggleSave}>
              {saved ? "♥ Saved" : "♡ Save"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}