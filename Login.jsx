import { useState } from "react";
import "./Login.css";

export default function Login({ setPage, setUser, setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message);
      }
      setUser(data.user);
      setToken(data.token);
      setPage("browse");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <form className="login" onSubmit={handleLogin}>
      <div className="brand">🎓 CampusSwap</div>

      <h2 className="title">Welcome back!</h2>
      <p className="subtitle">Log in to your account</p>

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
        <button type="button" className="eye" onClick={() => setShow(!show)}>👁</button>
      </div>

      {error && <p className="forgot">{error}</p>}
      <p className="forgot">Forgot password?</p>

      <button type="submit" className="button">Login</button>

      <p className="bottom">
        Don't have an account?{" "}
        <a href="#" onClick={() => setPage("signup")}>Sign up</a>
      </p>
    </form>
  );
}
