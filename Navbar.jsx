import "./Navbar.css";

export default function Navbar({ page, setPage, user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#" className="logo" onClick={() => setPage("home")}>CampusSwap</a>

        <nav className="nav-links">
          <a href="#" className={page === "home" ? "active" : ""} onClick={() => setPage("home")}>Home</a>
          <a href="#" className={page === "browse" ? "active" : ""} onClick={() => setPage("browse")}>Browse</a>
          <a href="#" className={page === "sell" ? "active" : ""} onClick={() => setPage("sell")}>Sell</a>
          <a href="#" className={page === "my-listings" ? "active" : ""} onClick={() => setPage("my-listings")}>My Listings</a>
        </nav>

        <div className="nav-right">
          {user ? (
            <>
              <a href="#" className="avatar small" onClick={() => setPage("profile")}>
                {user.name[0].toUpperCase()}
              </a>
              <a href="#" className="nav-login" onClick={onLogout}>Logout</a>
            </>
          ) : (
            <>
              <a href="#" className="nav-login" onClick={() => setPage("login")}>Login</a>
              <a href="#" className="btn" onClick={() => setPage("signup")}>Sign Up</a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
