
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const featuredFoods = [
    {
      name: "Paneer Pizza",
      price: "₹250",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
      description: "Delicious cheesy pizza with fresh toppings.",
    },
    {
      name: "Veg Burger",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
      description: "Fresh vegetable burger with tasty sauces.",
    },
    {
      name: "Veg Biryani",
      price: "₹180",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0",
      description: "Aromatic biryani prepared with fresh spices.",
    },
  ];

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">FRESH FOOD · GREAT TASTE</p>

          <h1>
            Delicious Food,
            <br />
            <span>Delivered To You.</span>
          </h1>

          <p>
            Enjoy your favourite meals, freshly prepared and delivered straight
            to your doorstep. Great taste begins with Foodie.
          </p>

          <Link to="/menu" className="order-btn">
            Explore Menu →
          </Link>

          <div className="hero-stats">
            <div>
              <h3>Fresh</h3>
              <span>Ingredients</span>
            </div>

            <div>
              <h3>Quality</h3>
              <span>Food</span>
            </div>

            <div>
              <h3>Fast</h3>
              <span>Ordering</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
            alt="Delicious freshly prepared food"
          />
        </div>
      </section>

      {/* Featured Foods */}
      <section className="featured-section">
        <div className="section-heading">
          <p>OUR SPECIALITIES</p>
          <h2>Popular Dishes</h2>
          <span>Discover some of our customers' favourites.</span>
        </div>

        <div className="featured-grid">
          {featuredFoods.map((food) => (
            <div className="featured-card" key={food.name}>
              <img src={food.image} alt={food.name} />

              <div className="featured-info">
                <h3>{food.name}</h3>
                <p>{food.description}</p>

                <div className="featured-bottom">
                  <strong>{food.price}</strong>
                  <Link to="/menu">Order Now →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Link to="/menu" className="view-menu-btn">
          View Full Menu
        </Link>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="section-heading">
          <p>WHY FOODIE?</p>
          <h2>Why Choose Us</h2>
          <span>We make every meal a special experience.</span>
        </div>

        <div className="why-grid">
          <div className="why-card">
            <div className="why-icon">🥗</div>
            <h3>Fresh Ingredients</h3>
            <p>We focus on delicious food prepared with fresh ingredients.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🍽️</div>
            <h3>Quality Food</h3>
            <p>Enjoy tasty meals prepared with care and attention.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🚀</div>
            <h3>Easy Ordering</h3>
            <p>Browse our menu and place your order in just a few clicks.</p>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="reviews-section">
        <div className="section-heading">
          <p>WHAT PEOPLE SAY</p>
          <h2>Customer Experiences</h2>
        </div>

        <div className="reviews-grid">
          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>
              "The food was delicious and the ordering experience was simple!"
            </p>
            <h4>Happy Customer</h4>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>"Great variety of food and a very attractive website."</p>
            <h4>Food Lover</h4>
          </div>

          <div className="review-card">
            <div className="stars">★★★★★</div>
            <p>"I loved the menu and the overall experience."</p>
            <h4>Regular Customer</h4>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Ready to Taste Something Delicious?</h2>
        <p>Your favourite food is just a click away.</p>

        <Link to="/menu" className="order-btn">
          Order Your Food →
        </Link>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h2>
          Foodie<span>.</span>
        </h2>

        <p>Good Food. Great Taste. Happy Moments.</p>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <p className="copyright">
          © 2026 Foodie. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;
