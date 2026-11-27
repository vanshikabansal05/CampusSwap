import { useState } from "react";
import { categories } from "../../data";
import "./CreateListing.css";

export default function CreateListing({ setPage, token }) {
  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    condition: "",
    description: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // emoji that matches the chosen category (same idea as the server)
  const picked = categories.find((c) => c.name === form.category);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      alert("Listing posted!");
      setPage("my-listings");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <form className="create" onSubmit={handleSubmit}>
      <h1 className="title">Create a New Listing</h1>
      <p className="subtitle">Fill in the details of the item you want to sell.</p>

      <div className="columns">
        <div>
          <div className="field">
            <label>Item Title <span className="req">*</span></label>
            <input name="title" placeholder="e.g. Java Programming Book" value={form.title} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Price (₹) <span className="req">*</span></label>
            <input name="price" type="number" placeholder="e.g. 500" value={form.price} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Item Icon</label>
            <div className="emoji-box">
              <div className="emoji">{picked ? picked.icon : "📦"}</div>
              <small>The icon is chosen automatically from the category</small>
            </div>
          </div>
        </div>

        <div>
          <div className="field">
            <label>Category <span className="req">*</span></label>
            <select name="category" value={form.category} onChange={handleChange} required>
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Condition <span className="req">*</span></label>
            <select name="condition" value={form.condition} onChange={handleChange} required>
              <option value="">Select condition</option>
              <option>Brand new</option>
              <option>Almost new</option>
              <option>Good condition</option>
              <option>Used</option>
            </select>
          </div>
          <div className="field">
            <label>Description <span className="req">*</span></label>
            <textarea name="description" placeholder="Describe your item, condition, etc..." value={form.description} onChange={handleChange} required />
          </div>
        </div>
      </div>

      <div className="buttons">
        <button type="button" className="cancel" onClick={() => setPage("browse")}>Cancel</button>
        <button type="submit" className="post">Post Listing</button>
      </div>
    </form>
  );
}