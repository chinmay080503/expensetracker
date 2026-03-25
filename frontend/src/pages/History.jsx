import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { APIUrl, handleError } from "../utils";
import ExpenseTable from "../components/ExpenseTable";
import { ToastContainer } from "react-toastify";
import "./AddExpense.css";

const History = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("date_desc");

  const navigate = useNavigate();

  useEffect(() => {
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

    fetchExpenses();
  }, [navigate]);

  useEffect(() => {
    let filtered = [...expenses];

    // Filter by search keyword
    if (searchTerm) {
      filtered = filtered.filter((item) =>
        item.text.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType === "income") {
      filtered = filtered.filter((item) => item.amount > 0);
    } else if (filterType === "expense") {
      filtered = filtered.filter((item) => item.amount < 0);
    }

    // Sort
    if (sortBy === "amount_asc") {
      filtered.sort((a, b) => Math.abs(a.amount) - Math.abs(b.amount));
    } else if (sortBy === "amount_desc") {
      filtered.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
    } else if (sortBy === "date_asc") {
      filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else if (sortBy === "date_desc") {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredExpenses(filtered);
  }, [expenses, searchTerm, filterType, sortBy]);

  const deleteExpense = async (id) => {
    try {
      const url = `${APIUrl}/expenses/${id}`;
      const headers = {
        headers: {
          Authorization: localStorage.getItem("token"),
        },
        method: "DELETE",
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

  return (
    <div className="home-wrapper">
      <div className="sidebar">
        <div className="sidebar-title">Xpenser</div>
        <nav className="sidebar-nav">
          <button onClick={() => navigate("/home")}>🏠 Dashboard</button>
          <button onClick={() => navigate("/add")}>📥 Add Transaction</button>
          <button onClick={() => navigate("/login")}>🚪 Logout</button>
        </nav>
      </div>

      <div className="home-container">
        <div className="user-section">
          <h1>📜 Transaction History</h1>
        </div>

        {/* Search and Filter Options */}
        <div className="filters-container">
          <input
            type="text"
            placeholder="Search by keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filter-input"
          />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="date_desc">Date: Newest First</option>
            <option value="date_asc">Date: Oldest First</option>
            <option value="amount_desc">Amount: High to Low</option>
            <option value="amount_asc">Amount: Low to High</option>
          </select>
        </div>

        {/* Expense Table */}
        <ExpenseTable
          expenses={filteredExpenses}
          deleteExpens={deleteExpense}
        />
        <ToastContainer />
      </div>
    </div>
  );
};

export default History;
