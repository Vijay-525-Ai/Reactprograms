import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* ✅ Header */}
      <header className="about-header">
        <h1>About MyStore</h1>
        <p>Your one-stop shop for fresh groceries and daily essentials.</p>
      </header>

      {/* ✅ Grid Layout */}
      <div className="about-grid">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            At <strong>MyStore</strong>, our mission is to make grocery shopping
            simple, fast, and reliable. We deliver fresh vegetables, premium
            non-veg items, chocolates, and dairy products directly to your
            doorstep.
          </p>
        </section>

        <section className="about-section">
          <h2>Why Choose Us?</h2>
          <ul className="about-list">
            <li>✔ Wide variety of fresh and high-quality products</li>
            <li>✔ Affordable prices and exclusive deals</li>
            <li>✔ Easy-to-use platform with secure checkout</li>
            <li>✔ Fast home delivery and excellent customer service</li>
          </ul>
        </section>

        <section className="about-section contact-section">
          <h2>Contact Us</h2>
          <p>
            Have any questions or feedback? We'd love to hear from you!  
            Reach out at: <a href="mailto:support@mystore.com">support@mystore.com</a>
          </p>
        </section>
      </div>

      {/* ✅ Footer */}
      <footer className="about-footer">
        <p>&copy; {new Date().getFullYear()} MyStore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
