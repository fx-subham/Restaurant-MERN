
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Home.css";

function Home() {
  const { user, isLoggedIn, logout } = useAuth();

  return (
    <div className="home-page">
      <nav className="navbar">
        <h2 className="logo">Foodie<span>.</span></h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart</Link>

          {isLoggedIn ? (
            <>
              <span>Welcome, {user?.name}</span>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>

        {!isLoggedIn && (
          <Link to="/register" className="signup-btn">
            Sign Up
          </Link>
        )}
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="tagline">FRESH FOOD · GREAT TASTE</p>

          <h1>
            Delicious Food,
            <br />
            <span>Delivered To You.</span>
          </h1>

          <p>
            Enjoy your favourite meals, freshly prepared
            and delivered straight to your doorstep.
          </p>

          <Link to="/menu" className="order-btn">
            Order Now →
          </Link>
        </div>

        <div className="hero-image">🍔</div>
      </section>
    </div>
  );
}

export default Home;
