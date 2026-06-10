import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, LogIn, ShieldAlert } from "lucide-react";
import logoImg from "../assets/Alaukik tours logo.png";
import "../adminCss/AdminLogin.css";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Simple Client-side validation
    if (!email.trim()) {
      setError("Email is required.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost/AlaukikToursAndTravels/backend/routes/admins.php?action=login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email: email.trim(), password })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setIsLoading(false);

      if (data.success) {
        // Store JWT token and user details in localStorage
        localStorage.setItem("adminToken", data.token);
        localStorage.setItem("adminUser", JSON.stringify(data.user));
        localStorage.setItem("adminRole", data.user.role);
        
        // Redirect to Admin Dashboard
        navigate("/");
      } else {
        setError(data.message || "Invalid email or password.");
      }
    } catch (err) {
      setIsLoading(false);
      setError("Server connection failed. Please ensure XAMPP Apache & MySQL are running.");
      console.error("Login Error:", err.message || err);
    }
  };

  return (
    <div className="login-container">
      {/* Visual background decorations */}
      <div className="bg-bubble bubble-1"></div>
      <div className="bg-bubble bubble-2"></div>
      
      <div className="login-card">
        {/* Brand Logo Header */}
        <div className="login-header">
          <div className="login-logo">
            <img src={logoImg} alt="Alaukik Tour & Travels" className="logo-img" />
          </div>
          <p className="login-subtitle">Tours & Travels Admin Portal</p>
        </div>

        {/* Error Alert box */}
        {error && (
          <div className="login-error-alert animate-shake">
            <ShieldAlert size={18} />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="login-form" autoComplete="off">
          
          {/* Email Input Group */}
          <div className="login-input-group">
            <label htmlFor="login-email">Email</label>
            <div className="login-input-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="admin@alaukik.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                autoComplete="off"
              />
            </div>
          </div>

          {/* Password Input Group */}
          <div className="login-input-group">
            <div className="label-row">
              <label htmlFor="login-password">Password</label>
              <span className="forgot-password-link">Forgot?</span>
            </div>
            <div className="login-input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Remember Me checkbox */}
          <div className="login-options-row">
            <label className="checkbox-container">
              <input type="checkbox" defaultChecked />
              <span className="checkmark"></span>
              Keep me logged in
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`login-submit-btn ${isLoading ? "loading" : ""}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="spinner"></span>
            ) : (
              <>
                <LogIn size={18} />
                Log in to Panel
              </>
            )}
          </button>
        </form>

        {/* Footer info */}
        <div className="login-footer">
          <p>© 2026 Alaukik Tours & Travels. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;