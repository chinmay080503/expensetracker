import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { handleError, handleSuccess, APIUrl } from "../utils";
import { ToastContainer } from "react-toastify";
import "./AddExpense.css";

function AddExpense() {
  const [expenseInfo, setExpenseInfo] = useState({
    text: "",
    amount: "",
    type: "expense", // or 'income'
    date: "", // <-- Add this
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setExpenseInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddExpense = async (e) => {
    e.preventDefault();
    const { amount, text, type, date } = expenseInfo;

    if (!amount || !text || !type || !date) {
      return handleError("Please complete all fields.");
    }

    const adjustedData = {
      ...expenseInfo,
      amount:
        type === "expense"
          ? -Math.abs(parseFloat(amount))
          : Math.abs(parseFloat(amount)),
    };

    try {
      const response = await fetch(`${APIUrl}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("token"),
        },
        body: JSON.stringify(adjustedData),
      });

      const result = await response.json();
      if (response.status === 403) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }

      if (result.success) {
        handleSuccess(result.message);
        setExpenseInfo({
          text: "",
          amount: "",
          type: "expense",
          date: new Date().toISOString().split("T")[0],
        });
      } else {
        handleError(result.message);
      }
    } catch (err) {
      handleError(err);
    }
  };

  return (
    <div className="home-wrapper">
      <div className="sidebar">
        <div className="sidebar-title">Xpenser</div>
        <nav className="sidebar-nav">
          <button onClick={() => navigate("/home")}>🏠 Dashboard</button>
          <button onClick={() => navigate("/history")}>📜 View History</button>
          <button onClick={() => navigate("/login")}>🚪 Logout</button>
        </nav>
      </div>

      <div className="home-container">
        <div className="user-section">
          <h1>📥 Add New Transaction</h1>
        </div>

        <form onSubmit={handleAddExpense} className="form-wrapper">
          {/* Type */}
          <div className="form-group">
            <label>Select Type:</label>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="type"
                  value="expense"
                  checked={expenseInfo.type === "expense"}
                  onChange={handleChange}
                />
                Expense
              </label>
              <label>
                <input
                  type="radio"
                  name="type"
                  value="income"
                  checked={expenseInfo.type === "income"}
                  onChange={handleChange}
                />
                Income
              </label>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="text">Detail</label>
            <input
              onChange={handleChange}
              type="text"
              name="text"
              placeholder="e.g. Salary, Grocery"
              value={expenseInfo.text}
            />
          </div>

          {/* Amount */}
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              onChange={handleChange}
              type="number"
              name="amount"
              placeholder="Enter amount..."
              value={expenseInfo.amount}
            />
          </div>

          {/* Date */}
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              onChange={handleChange}
              type="date"
              name="date"
              value={expenseInfo.date}
              max={new Date().toISOString().split("T")[0]} // prevent future dates
            />
          </div>

          <button type="submit" className="submit-button">
            Add Transaction
          </button>
        </form>

        <ToastContainer />
      </div>
    </div>
  );
}

export default AddExpense;
