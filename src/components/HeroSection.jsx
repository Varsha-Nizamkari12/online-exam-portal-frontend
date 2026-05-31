import React from "react";

function HeroSection() {

  return (

    <div
      className="container-fluid py-5"
      style={{ backgroundColor: "#fce4ec", minHeight: "85vh" }}
    >

      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-6">

            <h1
              className="display-4 fw-bold mb-4"
              style={{ color: "#d63384" }}
            >
              Online Examination Portal
            </h1>

            <p className="lead text-dark mb-4">

              Smart and Secure Online Exam Management System
              for Admins, Teachers and Students.

            </p>

            <button
              className="btn btn-lg text-white px-5"
              style={{ backgroundColor: "#d63384" }}
            >
              Get Started
            </button>

          </div>

          <div className="col-md-6 text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3976/3976626.png"
              alt="exam"
              className="img-fluid"
              style={{ maxHeight: "400px" }}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default HeroSection;