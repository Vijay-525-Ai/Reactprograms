import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ for navigation
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* ✅ Hero Section */}
      <section className="hero">
        <h1>
          Welcome to <span className="brand">MyStore</span>
        </h1>
        <p>Your one-stop shop for fresh veggies, dairy, chocolates, and more.</p>
        <button
          className="hero-btn"
          onClick={() => navigate("/categories")} // ✅ Updated path
        >
          Shop Now
        </button>
      </section>

      {/* ✅ Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your groceries delivered to your doorstep in no time.</p>
        </div>
        <div className="feature-card">
          <h3>🥬 Fresh Quality</h3>
          <p>We bring you the freshest vegetables, milk, and non-veg items daily.</p>
        </div>
        <div className="feature-card">
          <h3>💰 Best Prices</h3>
          <p>Shop premium quality products at affordable prices.</p>
        </div>
      </section>

      {/* ✅ Call To Action */}
      <section className="cta">
        <h2>Ready to Fill Your Cart?</h2>
        <p>Start shopping now and enjoy amazing offers!</p>
        <button
          className="cta-btn"
          onClick={() => navigate("/categories")} // ✅ Updated path
        >
          Browse Products
        </button>
      </section>
    </div>
  );
}

export default Home;
