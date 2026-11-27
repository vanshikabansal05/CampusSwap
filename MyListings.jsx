import { useState, useEffect } from "react";
import "./MyListings.css";

export default function MyListings({ token }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getItems();
  }, []);

  async function getItems() {
    try {
      const response = await fetch("http://localhost:5000/api/listings/mine", {
        headers: { Authorization: "Bearer " + token },
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      setItems(data);
    } catch (error) {
      console.log(error.message);
    }
  }

  async function markSold(id) {
    try {
      await fetch("http://localhost:5000/api/listings/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ status: "Sold" }),
      });
      getItems();
    } catch (error) {
      console.log(error.message);
    }
  }

  async function editPrice(id) {
    const newPrice = prompt("Enter new price");
    if (!newPrice) return;
    try {
      await fetch("http://localhost:5000/api/listings/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ price: newPrice }),
      });
      getItems();
    } catch (error) {
      console.log(error.message);
    }
  }

  async function deleteItem(id) {
    try {
      await fetch("http://localhost:5000/api/listings/" + id, {
        method: "DELETE",
        headers: { Authorization: "Bearer " + token },
      });
      getItems();
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div className="listings">
      <h1 className="title">My Listings</h1>
      <p className="subtitle">Manage your posted items.</p>

      {items.length === 0 && <p className="empty">You have no listings yet.</p>}

      {items.map((item) => (
        <div className="item" key={item.id}>
          <div className="photo">
            {item.image ? <img src={item.image} alt={item.title} /> : item.emoji}
          </div>

          <div className="details">
            <h4 className="name">{item.title}</h4>
            <div className="price">₹{item.price}</div>
            <div className="condition">({item.condition})</div>
          </div>

          <div className="right">
            <span className={item.status === "Active" ? "badge green" : "badge grey"}>
              {item.status}
            </span>

            <div className="buttons">
              {item.status === "Active" && (
                <button className="sold" onClick={() => markSold(item.id)}>Mark Sold</button>
              )}
              <button className="edit" onClick={() => editPrice(item.id)}>Edit</button>
              <button className="delete" onClick={() => deleteItem(item.id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}