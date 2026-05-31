import React from "react";
import { Link } from "react-router-dom";
import examImage from "../assets/home-exam.png";

function AdminDashboard() {
  return (
    <div>

      {/* NAVBAR (ADMIN VERSION) */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3">

        <Link className="navbar-brand fw-bold" style={{ color: "#d63384" }} to="/">
          Exam Portal - Admin
        </Link>

        <div className="ms-auto d-flex flex-wrap gap-2">

          <Link to="/admin/add-grade" className="btn btn-sm text-white" style={{ background: "#d63384" }}>
            Add Grade
          </Link>

          <Link to="/admin/view-grades" className="btn btn-sm text-white" style={{ background: "#d63384" }}>
            View Grades
          </Link>

          <Link
  to="/admin/add-course"
  className="btn btn-sm text-white"
  style={{ background: "#d63384" }}
>
  Add Course
</Link>

<Link
  to="/admin/view-courses"
  className="btn btn-sm text-white"
  style={{ background: "#d63384" }}
>
  View Courses
</Link>

          <Link to="/admin/view-teachers" className="btn btn-sm text-white" style={{ background: "#d63384" }}>
            Teachers
          </Link>
          <Link
  to="/admin/view-students"
  className="btn btn-sm text-white"
  style={{ background:"#d63384" }}
>
  Students
</Link>

<Link
  to="/admin/exams"
  className="btn btn-sm text-white"
  style={{ background:"#d63384" }}
>
  Exams
</Link>
<Link
  to="/admin/results"
  className="btn btn-sm text-white"
  style={{ background:"#d63384" }}
>
  Results
</Link>

        </div>

      </nav>

      {/* HERO SECTION (SAME AS HOME STYLE) */}
      <div
        className="container-fluid py-5"
        style={{
          background: "linear-gradient(to right,#fff,#fde2f3)"
        }}
      >

        <div className="container">

          <div className="row align-items-center">

            {/* LEFT */}
            <div className="col-md-6">

              <h1 className="fw-bold" style={{ color: "#d63384" }}>
                Welcome Admin 👋
              </h1>

              <h4
  className="mt-3"
  style={{
    color:"#d63384",
    fontWeight:"600"
  }}
>
  Manage Exams, Grades & Courses Easily
</h4>

              <p className="text-muted mt-3">
                Use the navigation buttons above to manage all system features.
              </p>

              <Link
                to="/admin/add-grade"
                className="btn text-white mt-2 px-4"
                style={{
                  background: "#d63384",
                  borderRadius: "8px"
                }}
              >
                Start Managing
              </Link>

            </div>

            {/* RIGHT */}
            <div className="col-md-6 text-center">

              <img
                src={examImage}
                alt="admin"
                className="img-fluid"
                style={{ maxHeight: "350px" }}
              />

            </div>

          </div>

        </div>

      </div>

      {/* SIMPLE INFO SECTION (LIKE HOME WELCOME) */}
      <div className="container py-5 text-center">

        <h3 className="fw-bold" style={{ color: "#d63384" }}>
          Admin Control Panel
        </h3>
        <div className="container py-5">

<div className="row g-4">

  <div className="col-md-4">

    <div
      className="card border-0 shadow p-4 text-center"
      style={{ borderRadius:"15px" }}
    >

      <h4
        className="fw-bold"
        style={{ color:"#d63384" }}
      >
        Grades
      </h4>

      <p className="text-muted">
        Manage school grades and categories.
      </p>

    </div>

  </div>

  <div className="col-md-4">

    <div
      className="card border-0 shadow p-4 text-center"
      style={{ borderRadius:"15px" }}
    >

      <h4
        className="fw-bold"
        style={{ color:"#d63384" }}
      >
        Courses
      </h4>

      <p className="text-muted">
        Create and manage courses easily.
      </p>

    </div>

  </div>

  <div className="col-md-4">

    <div
      className="card border-0 shadow p-4 text-center"
      style={{ borderRadius:"15px" }}
    >

      <h4
        className="fw-bold"
        style={{ color:"#d63384" }}
      >
        Exams & Results
      </h4>

      <p className="text-muted">
        Monitor exams and student performance.
      </p>

    </div>

  </div>

</div>

</div>
        <p className="text-muted mt-3">
          Everything is now controlled through admin navigation bar.
          Click options above to manage system easily.
        </p>

      </div>

    </div>
  );
}

export default AdminDashboard;