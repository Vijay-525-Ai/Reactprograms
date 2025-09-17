import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import React from "react";
import { useSelector } from "react-redux";

import "./App.css";
import "./index.css";

import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Milk from "./Milk";
import Chocolate from "./Chocolate";
import Signup from "./Signup";
import Login from "./Login";
import Cart from "./Cart";
import Orders from "./Orders";
import Aboutus from "./Aboutus";
import Contactus from "./Contactus";
import Notfound from "./Notfound";
import Categories from "./Categories";

function App() {
  const cartItems = useSelector((state) => state.cart);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <BrowserRouter>
      {/* =====================
          Navbar
      ===================== */}
      <header className="navbar">
        <div className="logo-area">
          <h2 className="site-logo">MyStore 🛒</h2>
        </div>
        <nav className="nav-links">
          <NavLink to="/" className="link-btn">Home</NavLink>
          <NavLink to="/Categories" className="link-btn">Categories</NavLink>
          <NavLink to="/Veg" className="link-btn">Veg</NavLink>
          <NavLink to="/Nonveg" className="link-btn">Nonveg</NavLink>
          <NavLink to="/Milk" className="link-btn">Milk</NavLink>
          <NavLink to="/Chocolate" className="link-btn">Chocolate</NavLink>
          <NavLink to="/Signup" className="link-btn">Signup</NavLink>
          <NavLink to="/Login" className="link-btn">Login</NavLink>
          <NavLink to="/Cart" className="link-btn">Cart ({cartCount})</NavLink>
          <NavLink to="/Orders" className="link-btn">Orders</NavLink>
          <NavLink to="/Aboutus" className="link-btn">About Us</NavLink>
          <NavLink to="/Contactus" className="link-btn">Contact Us</NavLink>
        </nav>
      </header>

      {/* =====================
          Page Content
      ===================== */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Categories" element={<Categories />} />
          <Route path="/Veg" element={<Veg />} />
          <Route path="/Nonveg" element={<Nonveg />} />
          <Route path="/Milk" element={<Milk />} />
          <Route path="/Chocolate" element={<Chocolate />} />
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/Aboutus" element={<Aboutus />} />
          <Route path="/Contactus" element={<Contactus />} />
          <Route path="/*" element={<Notfound />} />
        </Routes>
      </main>

      {/* =====================
          Footer
      ===================== */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} MyStore. All rights reserved.</p>
      </footer>
    </BrowserRouter>
  );
}

export default App;
