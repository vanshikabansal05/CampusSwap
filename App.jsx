import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Dashboard from "./pages/Dashboard/Dashboard";
import CreateListing from "./pages/CreateListing/CreateListing";
import MyListings from "./pages/MyListings/MyListings";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Profile from "./pages/Profile/Profile";

export default function App() {
  const [page, setPage] = useState("home");
  const [productId, setProductId] = useState(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [user, setUser] = useState(null);
  const [token, setToken] = useState("");

  function logout() {
    setUser(null);
    setToken("");
    setPage("home");
  }

  function needLogin(element) {
    if (user) return element;
    return <Login setPage={setPage} setUser={setUser} setToken={setToken} />;
  }

  return (
    <>
      <Navbar page={page} setPage={setPage} user={user} onLogout={logout} />
      <div className="container">
        {page === "home" && <Home setPage={setPage} setSearch={setSearch} setCategory={setCategory} />}
        {page === "login" && <Login setPage={setPage} setUser={setUser} setToken={setToken} />}
        {page === "signup" && <Signup setPage={setPage} setUser={setUser} setToken={setToken} />}

        {page === "browse" && (
          <Dashboard setPage={setPage} setProductId={setProductId} user={user} />
        )}

        {page === "product" && (
          <ProductDetails productId={productId} setPage={setPage} token={token} />
        )}

        {page === "sell" && needLogin(<CreateListing setPage={setPage} token={token} />)}
        {page === "my-listings" && needLogin(<MyListings token={token} />)}
        {page === "profile" &&
          needLogin(
            <Profile user={user} setUser={setUser} token={token} onLogout={logout}
              setPage={setPage} setProductId={setProductId} />
          )}
      </div>
    </>
  );
}
