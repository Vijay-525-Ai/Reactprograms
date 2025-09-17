import React from "react";
import "./Contactus.css"; // ✅ Matches CSS filename

const ContactUs = () => {
  return (
    <div className="contact-page">
      {/* Header */}
      <header className="contact-header">
        <h1>Contact MyStore</h1>
        <p>We’d love to hear from you! Get in touch with us for any queries or feedback.</p>
      </header>

      {/* Grid Layout */}
      <div className="contact-grid">
        {/* Customer Support */}
        <section className="contact-section">
          <h2>Customer Support</h2>
          <p>Have a question about your order or our services? Our support team is here to help you.</p>
          <p>📧 Email: <a href="mailto:support@mystore.com">support@mystore.com</a></p>
          <p>📞 Phone: +91 98765 43210</p>
        </section>

        {/* Business Inquiries */}
        <section className="contact-section">
          <h2>Business Inquiries</h2>
          <p>For partnerships, bulk orders, or corporate inquiries, connect with our business team.</p>
          <p>📧 Email: <a href="mailto:business@mystore.com">business@mystore.com</a></p>
        </section>

        {/* Contact Form */}
        <section className="contact-section contact-form">
          <h2>Send Us a Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Submit</button>
          </form>
        </section>
      </div>

      {/* Footer */}
      <footer className="contact-footer">
        <p>&copy; {new Date().getFullYear()} MyStore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ContactUs;

