import React from "react";
import { Link } from "react-router-dom";

import studentImage from "../assets/exam.png";
import homeExamImage from "../assets/home-exam.png";

function Home() {

  return (

    <div>

      {/* NAVBAR */}

      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3"
      >

        <div className="container">

          <Link
            className="navbar-brand fw-bold fs-3"
            to="/"
            style={{ color:"#d63384" }}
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
              <Link
  className="nav-link fw-semibold"
  to="/"
>
  Home
</Link>
              </li>

              <li className="nav-item mx-2">
              <Link
  className="nav-link fw-semibold"
  to="/about"
>
  About
</Link>
              </li>

              <li className="nav-item mx-2">
              <Link
  className="nav-link fw-semibold"
  to="/contact"
>
  Contact
</Link>
              </li>

              <li className="nav-item ms-3">

                <Link
                  to="/user/login"
                  className="btn text-white px-4"
                  style={{
                    background:"#d63384",
                    borderRadius:"10px"
                  }}
                >
                  Login
                </Link>

              </li>

            </ul>

          </div>

        </div>

      </nav>

      {/* HERO SECTION */}

      <div
        className="container-fluid py-5"
        style={{
          background:"linear-gradient(to right,#fff,#fde2f3)"
        }}
      >

        <div className="container">

          <div className="row align-items-center">

            <div className="col-md-6">

              <h1
                className="fw-bold mb-4"
                style={{
                  color:"#d63384",
                  fontSize:"2.2rem"
                }}
              >
                 Elevate learning, test knowledge, and succeed with online exams.
              </h1>

              <h4 className="mb-4 text-dark">
              Empower your future with Online Exam Portal.
                Smart & Secure Exam Management System
              </h4>

              <p className="text-muted mb-4">

                Conduct online exams easily with secure
                authentication system for Admin,
                Teachers and Students.

              </p>

              <Link
  to="/user/login"
  className="btn btn-lg text-white px-4"
  style={{
    background:"#d63384",
    borderRadius:"10px"
  }}
>
  Get Started
</Link>

            </div>

            <div className="col-md-6 text-center">

              <img
                src={homeExamImage}
                alt="exam"
                className="img-fluid"
                style={{
                  maxHeight:"450px"
                }}
              />

            </div>

          </div>

        </div>

      </div>

      {/* WELCOME SECTION */}

      <div className="container py-5">

        <div className="text-center mb-5">

          <h2
            className="fw-bold"
            style={{ color:"#d63384" }}
          >
            Welcome To Online Exam Portal
          </h2>

          <p className="text-muted mt-3">

          Step into the future of academic excellence with our cutting-edge Online Exam Portal,
          where educational empowerment meets technological innovation. Effortlessly traverse your academic journey.
          Experience the convenience of streamlined academic assessments. Our platform is designed
              for simplicity, ensuring you can focus on your exams without unnecessary stress. From
              straightforward submissions to easy result retrieval, we’ve made online exams a
              straightforward and user-friendly experience, redefining how you approach assessments.
          </p>

        </div>

        <div className="row align-items-center">

          <div className="col-md-6 text-center">

            <img
              src={studentImage}
              alt="student"
              className="img-fluid"
              style={{
                maxHeight:"320px"
              }}
            />

          </div>

          <div className="col-md-6">

            <h3
              className="fw-bold mb-4"
              style={{ color:"#d63384" }}
            >
              Simplify Your Exam Experience
            </h3>

            <p className="text-muted">

              Our Online Examination Portal helps
              students and teachers conduct exams
              efficiently with security, speed and ease.
              Step into the future of academic excellence with our cutting-edge Online Exam Portal,
                where educational empowerment meets technological innovation.

            </p>

            <Link
  to="/about"
  className="btn text-white mt-3"
  style={{
    background:"#d63384",
    borderRadius:"10px"
  }}
>
  Explore More
</Link>

          </div>

        </div>

      </div>

      {/* FEATURES */}

      <div
        className="container-fluid py-5"
        style={{ background:"#fff5fa" }}
      >

        <div className="container">

          <h2
            className="text-center fw-bold mb-5"
            style={{ color:"#d63384" }}
          >
            Features
          </h2>

          <div className="row g-4">

            <div className="col-md-4">

              <div
                className="card border-0 shadow p-4 text-center"
                style={{ borderRadius:"15px" }}
              >

                <h4 className="fw-bold mb-3">
                  Secure Login
                </h4>

                <p className="text-muted">
                  Role based authentication system.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div
                className="card border-0 shadow p-4 text-center"
                style={{ borderRadius:"15px" }}
              >

                <h4 className="fw-bold mb-3">
                  Online Exams
                </h4>

                <p className="text-muted">
                  Conduct exams anywhere anytime.
                </p>

              </div>

            </div>

            <div className="col-md-4">

              <div
                className="card border-0 shadow p-4 text-center"
                style={{ borderRadius:"15px" }}
              >

                <h4 className="fw-bold mb-3">
                  Instant Results
                </h4>

                <p className="text-muted">
                  Get exam results instantly.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* FOOTER */}

      <footer
        className="text-white pt-5 pb-3"
        style={{ background:"#d63384" }}
      >

        <div className="container">

        <div className="row">

<div className="col-md-12 text-center">

  <h4 className="fw-bold">
    ONLINE EXAMINATION PORTAL
  </h4>

  <p className="mt-4">

    Welcome to a hassle-free academic journey with
    our Online Examination Portal. The platform
    enables secure online examinations, automatic
    evaluation, result generation, performance
    tracking, analytics dashboards, and role-based
    access for Admins, Teachers, and Students.

    Designed with simplicity and efficiency in mind,
    our system helps educational institutions manage
    examinations seamlessly while providing students
    with a smooth and modern assessment experience.

  </p>

</div>

</div>

          <hr />

          <div className="text-center">

            © 2026 Online Examination Portal

          </div>

        </div>

      </footer>

    </div>

  );
}

export default Home;