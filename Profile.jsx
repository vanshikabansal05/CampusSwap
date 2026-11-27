import { useState, useEffect } from "react";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Profile.css";

export default function Profile({ user, setUser, token, onLogout, setPage, setProductId }) {
  const [tab, setTab] = useState("edit");  
  const [form, setForm] = useState({ name: user.name, phone: user.phone || "", college: user.college || "", year: user.year || "" });
  const [pw, setPw] = useState({ oldPassword: "", newPassword: "" });
  const [saved, setSaved] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (tab === "saved") getSaved();
  }, [tab]);

  function openTab(name) {
    setTab(name);
    setMsg("");
  }

  function handlePhone(e) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    setForm({ ...form, phone: digits });
  }

  async function getSaved() {
    try {
      const response = await fetch("http://localhost:5000/api/favorites", {
        headers: { Authorization: "Bearer " + token },
      });
      const data = await response.json();
      setSaved(data);
    } catch (error) {
      console.log(error.message);
    }
  }

  async function saveProfile(e) {
    e.preventDefault();

    if (form.phone && form.phone.length !== 10) {
      setMsg("Phone number must be exactly 10 digits");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      setUser(data);
      setMsg("✅ Profile updated");
    } catch (error) {
      setMsg(error.message);
    }
  }

  async function changePassword(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/auth/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(pw),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      setPw({ oldPassword: "", newPassword: "" });
      setMsg("✅ Password changed");
    } catch (error) {
      setMsg(error.message);
    }
  }

  return (
    <div className="pf-wrap">
      <div className="pf-side">
        <div className="pf-avatar">{user.name[0].toUpperCase()}</div>
        <h3>{user.name}</h3>
        <p className="pf-small">{user.email}</p>
        <p className="pf-small">{[user.year, user.college].filter(Boolean).join(" | ")}</p>

        <button className={tab === "edit" ? "pf-menu on" : "pf-menu"} onClick={() => openTab("edit")}>
          👤 Edit Profile
        </button>
        <button className={tab === "password" ? "pf-menu on" : "pf-menu"} onClick={() => openTab("password")}>
          🔒 Change Password
        </button>
        <button className={tab === "saved" ? "pf-menu on" : "pf-menu"} onClick={() => openTab("saved")}>
          ♥ Saved Items
        </button>
        <button className="pf-menu" onClick={onLogout}>↩ Logout</button>
      </div>

      {/* right side */}
      <div className="pf-main">
        {tab === "edit" && (
          <form onSubmit={saveProfile}>
            <h2>Profile Information</h2>
            <label>Full Name</label>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <label>Email</label>
            <input value={user.email} disabled />
            <label>Phone Number</label>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.phone}
              placeholder="10 digit number (buyers see this when they press Contact Seller)"
              onChange={handlePhone}
            />
            <label>College</label>
            <input value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
            <label>Year</label>
            <input value={form.year} placeholder="e.g. 3rd Year" onChange={(e) => setForm({ ...form, year: e.target.value })} />
            <button type="submit" className="pf-btn">Save Changes</button>
          </form>
        )}

        {tab === "password" && (
          <form onSubmit={changePassword}>
            <h2>Change Password</h2>
            <label>Old Password</label>
            <input type="password" value={pw.oldPassword} onChange={(e) => setPw({ ...pw, oldPassword: e.target.value })} required />
            <label>New Password</label>
            <input type="password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} required />
            <button type="submit" className="pf-btn">Change Password</button>
          </form>
        )}

        {tab === "saved" && (
          <div>
            <h2>Saved Items</h2>
            {saved.length === 0 && <p className="pf-small">You have not saved anything yet.</p>}
            <div className="pf-grid">
              {saved.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOpen={() => { setProductId(p.id); setPage("product"); }}
                />
              ))}
            </div>
          </div>
        )}

        {msg && <p className="pf-msg">{msg}</p>}
      </div>
    </div>
  );
}