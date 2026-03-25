import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { APIUrl, handleError, handleSuccess } from "../utils";
import { ToastContainer } from "react-toastify";
import Charts from "../components/Charts";
import "./Home.css";

function Home() {
  const [loggedInUser, setLoggedInUser] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [incomeAmt, setIncomeAmt] = useState(0);
  const [expenseAmt, setExpenseAmt] = useState(0);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const navigate = useNavigate();

  // Apply dark mode class to body
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Set user on mount
  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser") || "User");
  }, []);

  // Fetch transactions on load
  useEffect(() => {
    fetchExpenses();
  }, []);

  // Calculate income and expense totals
  useEffect(() => {
    const amounts = expenses.map((item) => item.amount);
    const income = amounts
      .filter((item) => item > 0)
      .reduce((acc, item) => acc + item, 0);
    const exp = amounts
      .filter((item) => item < 0)
      .reduce((acc, item) => acc + item, 0) * -1;
    setIncomeAmt(income);
    setExpenseAmt(exp);
  }, [expenses]);

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const url = `${APIUrl}/expenses`;
      const headers = {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
      };
      const response = await fetch(url, headers);
      if (response.status === 403) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }
      const result = await response.json();
      setExpenses(result.data);
    } catch (err) {
      handleError(err);
    }
  };

  // Logout user
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("loggedInUser");
    handleSuccess("User Logged out");
    setTimeout(() => navigate("/login"), 1000);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const balance = incomeAmt - expenseAmt;

  return (
    <div className="home-wrapper">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-title">Xpenser</div>
        <nav className="sidebar-nav">
          <button onClick={() => navigate("/add")}>📥 Add Transaction</button>
          <button onClick={() => navigate("/history")}>📜 View History</button>
          <button onClick={handleLogout}>🚪 Logout</button>
          <button className="mode-toggle" onClick={toggleDarkMode}>
            {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="home-container">
        {/* User Greeting */}
        <div className="user-section">
          <h1>Welcome, {loggedInUser}</h1>
        </div>

        {/* Balance Summary Cards */}
        <div className="amounts-container">
          <div className="amount-card">
            <h3>💼 Balance</h3>
            <p className="balance-amount">₹{balance}</p>
          </div>
          <div className="amount-card">
            <h3>📈 Income</h3>
            <p className="income-amount">₹{incomeAmt}</p>
          </div>
          <div className="amount-card">
            <h3>📉 Expense</h3>
            <p className="expense-amount">₹{expenseAmt}</p>
          </div>
        </div>

        {/* Charts Section */}
        <Charts incomeAmt={incomeAmt} expenseAmt={expenseAmt} />

        <ToastContainer />
      </main>
    </div>
  );
}

export default Home;
