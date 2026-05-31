import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3">
      <div className="container">

        <Link
          className="navbar-brand fw-bold fs-3"
          to="/"
          style={{ color: "#d63384" }}
        >
          ExamPortal
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav ms-auto align-items-center">

            <li className="nav-item mx-2">
              <Link className="nav-link fw-semibold" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link fw-semibold" href="#">
                About
              </a>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link fw-semibold" href="#">
                Courses
              </a>
            </li>

            <li className="nav-item mx-2">
              <a className="nav-link fw-semibold" href="#">
                Contact
              </a>
            </li>

            <li className="nav-item ms-3">
              <Link
                to="/login"
                className="btn text-white px-4"
                style={{ backgroundColor: "#d63384" }}
              >
                Login
              </Link>
            </li>

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
