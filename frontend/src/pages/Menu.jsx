
import "./Menu.css";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function Menu() {
  const { addToCart } = useCart();

  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch menu");
        }
        return res.json();
      })
      .then((data) => setMenus(data))
      .catch((err) => console.error("Menu error:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <section className="menu-section">
        <h1>Our Delicious Menu</h1>
        <p>Choose your favourite food!</p>

        {loading ? (
          <p>Loading menu...</p>
        ) : menus.filter((item) => item.isAvailable).length === 0 ? (
          <p>No food items are currently available.</p>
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
