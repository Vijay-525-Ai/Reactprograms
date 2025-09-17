import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      toast.error("⚠️ Please fill in all fields.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("❌ Passwords do not match.");
      return;
    }

    // ✅ Save the new user
    localStorage.setItem("user", JSON.stringify({ email }));
    toast.success("✅ Signup successful!");

    // ✅ Check for a pending order and redirect accordingly
    const pendingOrder = localStorage.getItem("pendingOrder");
    if (pendingOrder) {
      toast.info("📦 Redirecting to complete your pending order...");
      navigate("/cart");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="signup-page">
      <form className="signup-form" onSubmit={handleSignup}>
        <h2>📝 Sign Up</h2>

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

        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button type="submit">Sign Up</button>

        <p className="login-link">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </form>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default Signup;
