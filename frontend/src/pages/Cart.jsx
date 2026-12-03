import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";
function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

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

      <section className="cart-section">
        <h1>My Shopping Cart 🛒</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty!</p>
            <Link to="/menu">Explore Menu</Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item._id}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>
                      ₹{item.price} × {item.quantity}
                    </p>
                    <strong>₹{item.price * item.quantity}</strong>
                  </div>

                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item._id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item._id)}>
                      +
                    </button>
                  </div>

                  <button onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Total: ₹{totalPrice}</h2>
              <Link to="/checkout" className="checkout-btn">
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

export default Cart;
