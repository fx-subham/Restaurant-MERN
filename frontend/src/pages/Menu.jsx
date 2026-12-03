
import "./Menu.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Menu() {
  const { addToCart } = useCart();

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <nav className="navbar">
        <h2 className="logo">
          Foodie<span>.</span>
        </h2>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="menu-section">
        <h1>Our Delicious Menu</h1>
        <p>Choose your favourite food!</p>

        {loading ? (
          <p>Loading menu...</p>
        ) : (
          <div className="menu-grid">
            {menus
              .filter((item) => item.isAvailable)
              .map((item) => (
                <div className="food-card" key={item._id}>
                  {item.image ? (
                    <img src={item.image} alt={item.name} />
                  ) : (
                    <div className="food-placeholder">🍽️</div>
                  )}

                  <div className="food-info">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <strong>₹{item.price}</strong>
                    <p>{item.category}</p>
                    <button onClick={() => addToCart(item)}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Menu;
