import { Navigate, Route, Routes } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import LandingPage from "./pages/LandingPage";
import RefrshHandler from "./RefrshHandler";
import AddExpense from "./pages/AddExpense";
import History from "./pages/History";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("darkMode", isDarkMode);
    document.body.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" />;
  };

  return (
    <div className={`App ${isDarkMode ? "dark" : ""}`}>
      <RefrshHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              isDarkMode={isDarkMode}
              toggleDarkMode={toggleDarkMode}
            />
          }
        />
        <Route
          path="/login"
          element={
            <div className={`page-wrapper ${isDarkMode ? "dark" : ""}`}>
              <Login />
            </div>
          }
        />
        <Route
          path="/signup"
          element={
            <div className={`page-wrapper ${isDarkMode ? "dark" : ""}`}>
              <Signup />
            </div>
          }
        />
        <Route
          path="/home"
          element={
            <div className={`page-wrapper ${isDarkMode ? "dark" : ""}`}>
              <PrivateRoute element={<Home />} />
            </div>
          }
        />
        <Route
          path="/add"
          element={
            <div className={`page-wrapper ${isDarkMode ? "dark" : ""}`}>
              <PrivateRoute element={<AddExpense />} />
            </div>
          }
        />
        <Route
          path="/history"
          element={
            <div className={`page-wrapper ${isDarkMode ? "dark" : ""}`}>
              <PrivateRoute element={<History />} />
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;

