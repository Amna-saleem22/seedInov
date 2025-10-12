import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/themeSlice";
import "./App.css";

function Navbar() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.theme);

  return (
    <nav
      className={`navbar navbar-expand-lg ${
        theme === "dark" ? "navbar-dark bg-black" : "navbar-light bg-light"
      }`}
      style={{
        minHeight: "60px",
        padding: "10px 0",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <div
        className="container-fluid"
        style={{
          marginLeft: "80px", // ✅ Left margin
          marginRight: "80px", // ✅ Right margin
        }}
      >
        {/* Logo */}
        <Link
          className={`navbar-brand fw-bold d-flex align-items-center ${
            theme === "dark" ? "text-success" : "text-dark"
          }`}
          to="/"
        >
          <img
            src="download.png"
            alt="logo"
            className="me-2 rounded-circle"
            style={{ width: "35px", height: "35px" }}
          />
          SeedInov
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul
            className="navbar-nav ms-auto align-items-center"
            style={{
              gap: "25px", // ✅ Space between nav items
            }}
          >
            <li className="nav-item">
              <Link
                to="/blogs"
                className="nav-link"
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "18px",
                  fontWeight: "500",
                  color: theme === "dark" ? "white" : "black",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.color =
                    theme === "dark" ? "#00d084" : "#0a58ca")
                }
                onMouseLeave={(e) =>
                  (e.target.style.color =
                    theme === "dark" ? "white" : "black")
                }
              >
                Blogs
              </Link>
            </li>

            {/* Keep your existing “Let's Talk” animation */}
            <li className="nav-item">
              <button className="btn custom-btn px-4 px-lg-5 py-2 py-lg-3">
                <span className="default-text">Let's Talk</span>
                <span className="hover-text">Let's Talk</span>
              </button>
            </li>

            {/* Theme Toggle Button */}
            <li className="nav-item">
              <button
                onClick={() => dispatch(toggleTheme())}
                className={`btn ${
                  theme === "dark"
                    ? "btn-outline-light border-2"
                    : "btn-outline-dark border-2"
                }`}
                style={{
                  fontWeight: 500,
                  fontSize: "14px",
                  padding: "6px 14px",
                }}
              >
                {theme === "dark" ? "Light Mode ☀️" : "Dark Mode 🌙"}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
