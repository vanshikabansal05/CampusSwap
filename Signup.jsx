import { useState } from "react";
import "./Signup.css";

export default function Signup({ setPage, setUser, setToken }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);

  async function handleSignup(e) {
    e.preventDefault();
    if (password !== confirm) {
      alert("Passwords do not match");
      return;
    }
    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      setUser(data.user);
      setToken(data.token);
      setPage("browse");
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <form className="signup" onSubmit={handleSignup}>
      <h2 className="title">Create your account</h2>
      <p className="subtitle">Join the student community</p>

      <div className="box">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="box">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="box">
        <input
          type={show ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="box">
        <input
          type={show ? "text" : "password"}
          placeholder="Confirm Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="button">Sign Up</button>

      <p className="bottom">
        Already have an account?{" "}
        <a href="#" onClick={() => setPage("login")}>Login</a>
      </p>
    </form>
  );
}
