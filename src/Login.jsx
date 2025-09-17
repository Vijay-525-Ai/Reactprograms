import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("⚠️ Please fill in all fields.");
      return;
    }

    // ✅ Save user to localStorage (simple auth simulation)
    localStorage.setItem("user", JSON.stringify({ email }));

    // ✅ Check for pending order and redirect appropriately
    const pendingOrder = localStorage.getItem("pendingOrder");
    if (pendingOrder) {
      toast.success("✅ Logged in! Redirecting to checkout...");
      navigate("/cart");
    } else {
      toast.success("✅ Logged in successfully!");
      navigate("/");
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>🔑 Login</h2>
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
        <p className="signup-link">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>Sign up</span>
        </p>
      </form>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default Login;
