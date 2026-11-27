import "./ProductCard.css";

export default function ProductCard({ product, onOpen }) {
  return (
    <a href="#" className="product-card" onClick={onOpen}>
      <div className="product-img">{product.emoji}</div>
      <div className="product-info">
        <h4>{product.title}</h4>
        <div className="price">₹{product.price}</div>
        <div className="cond">({product.condition})</div>
      </div>
    </a>
  );
}