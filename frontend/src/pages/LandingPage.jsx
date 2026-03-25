// src/pages/LandingPage.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = ({ isDarkMode, toggleDarkMode }) => {
  const navigate = useNavigate();

  return (
    <div className={`landing ${isDarkMode ? "dark" : ""}`}>
      <div className="top-bar">
        <h1 className="app-title">Xpenser</h1>
        <button onClick={toggleDarkMode} className="mode-toggle">
          {isDarkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="main-content">
        {/* Left Content */}
        <div className="left-content">
          <div className="features">
            <div className="feature-card">
              <h3>💰 Record Transactions</h3>
              <p>Easily log income and expense transactions with categories.</p>
            </div>
            <div className="feature-card">
              <h3>📜 View History</h3>
              <p>Browse your complete transaction history anytime.</p>
            </div>
            <div className="feature-card">
              <h3>📊 Analyze Expenses</h3>
              <p>Track your spending patterns and manage your budget.</p>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="right-content">
          <div className="get-started-card">
            <h2>Get Started</h2>
            <button className="btn login-btn" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="btn signup-btn" onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

