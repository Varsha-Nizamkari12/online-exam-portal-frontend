import React from "react";
import { Link } from "react-router-dom";
import examImage from "../assets/home-exam.png";

function TeacherDashboard() {

  return (

    <div>

      

      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3 py-3"
      >

        <Link
          className="navbar-brand fw-bold"
          style={{
            color:"#d63384",
            fontSize:"24px"
          }}
          to="/teacher/dashboard"
        >
          Exam Portal - Teacher
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#teacherNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="teacherNavbar"
        >

          <ul className="navbar-nav ms-auto gap-2">

            <li className="nav-item">

              <Link
                to="/profile-card"
                className="btn btn-sm text-white"
                style={{ background:"#d63384" }}
              >
                My Profile
              </Link>

            </li>

            <li className="nav-item">

              <Link
                to="/teacher/students"
                className="btn btn-sm text-white"
                style={{ background:"#d63384" }}
              >
                View Students
              </Link>

            </li>

            <li className="nav-item">

              <Link
                to="/teacher/courses"
                className="btn btn-sm text-white"
                style={{ background:"#d63384" }}
              >
                My Courses
              </Link>

            </li>

            <li className="nav-item">

              <Link
                to="/schedule-exam"
                className="btn btn-sm text-white"
                style={{ background:"#d63384" }}
              >
                Schedule Exam
              </Link>

            </li>

            <li className="nav-item">

              <Link
                to="/previous-exams"
                className="btn btn-sm text-white"
                style={{ background:"#d63384" }}
              >
                Previous Exams
              </Link>

            </li>
            <li className="nav-item">

  <Link
    to="/teacher/upcoming-exams"
    className="btn btn-sm text-white"
    style={{ background:"#d63384" }}
  >
    Upcoming Exams
  </Link>

</li>
<li className="nav-item">

  <Link
    to="/teacher/results"
    className="btn btn-sm text-white"
    style={{ background:"#d63384" }}
  >
    Student Results
  </Link>

</li>
            <li className="nav-item">

              <Link
                to="/"
                className="btn btn-sm text-white"
                style={{
                  background:"#d63384"
                }}
              >
                Logout
              </Link>

            </li>

          </ul>

        </div>

      </nav>

      

      <div
        className="container-fluid py-5"
        style={{
          background:
          "linear-gradient(to right,#fff,#fde2f3)"
        }}
      >

        <div className="container">

          <div className="row align-items-center">

         

            <div className="col-md-6">

              <h1
                className="fw-bold"
                style={{
                  color:"#d63384",
                  fontSize:"50px"
                }}
              >
                Welcome Teacher 👋
              </h1>

              <h4
  className="mt-4"
  style={{ color:"#d63384" }}
>
                Manage Exams, Courses & Students
              </h4>

              <p
                className="text-muted mt-3"
                style={{
                  fontSize:"18px",
                  lineHeight:"30px"
                }}
              >
                Schedule exams, manage your grade
                courses, monitor students, and
                view previous exams easily through
                your dashboard.
              </p>

              <div className="mt-4 d-flex gap-3 flex-wrap">

                <Link
                  to="/schedule-exam"
                  className="btn text-white px-4 py-2"
                  style={{
                    background:"#d63384",
                    borderRadius:"10px"
                  }}
                >
                  Schedule Exam
                </Link>

                <Link
                  to="/teacher/students"
                  className="btn text-white px-4 py-2"
                  style={{
                    background:"#d63384",
                    borderRadius:"10px"
                  }}
                 
                >
                  View Students
                </Link>

              </div>

            </div>

            

            <div className="col-md-6 text-center">

              <img
                src={examImage}
                alt="teacher"
                className="img-fluid"
                style={{
                  maxHeight:"420px"
                }}
              />

            </div>

          </div>

        </div>

      </div>

    

      <div className="container py-5">

        <div className="row g-4">

        

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100 text-center p-4"
              style={{
                borderRadius:"20px"
              }}
            >

              <h4 style={{ color:"#d63384" }}>
                My Courses
              </h4>

              <p className="text-muted mt-3">
                View all courses assigned
                to your grade.
              </p>

              <Link
                to="/teacher/courses"
                className="btn text-white"
style={{
  background:"#d63384"
}}
              >
                Open
              </Link>

            </div>

          </div>

        

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100 text-center p-4"
              style={{
                borderRadius:"20px"
              }}
            >

              <h4 style={{ color:"#d63384" }}>
                Students
              </h4>

              <p className="text-muted mt-3">
                Monitor all students
                from your grade.
              </p>

              <Link
                to="/teacher/students"
                className="btn text-white"
style={{
  background:"#d63384"
}}
              >
                Open
              </Link>

            </div>

          </div>

        

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100 text-center p-4"
              style={{
                borderRadius:"20px"
              }}
            >

              <h4 style={{ color:"#d63384" }}>
                Schedule Exam
              </h4>

              <p className="text-muted mt-3">
                Create and schedule
                exams for students.
              </p>

              <Link
                to="/schedule-exam"
                className="btn text-white"
style={{
  background:"#d63384"
}}
              >
                Open
              </Link>

            </div>

          </div>

         

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100 text-center p-4"
              style={{
                borderRadius:"20px"
              }}
            >

              <h4 style={{ color:"#d63384" }}>
                Previous Exams
              </h4>

              <p className="text-muted mt-3">
                View all previously
                scheduled exams.
              </p>

              <Link
                to="/previous-exams"
                className="btn text-white"
                style={{
                  background:"#d63384"
                }}
              >
                Open
              </Link>

            </div>

          </div>



<div className="col-md-3">

<div
  className="card shadow border-0 h-100 text-center p-4"
  style={{
    borderRadius:"20px"
  }}
>

  <h4 style={{ color:"#d63384"}}>
    AI Questions
  </h4>

  <p className="text-muted mt-3">
    Generate MCQ questions
    automatically using AI.
  </p>

  <Link
    to="/teacher/ai-questions"
    className="btn text-white"
style={{
  background:"#d63384"
}}
  >
    Open
  </Link>

</div>

</div>


<div className="col-md-3">

  <div
    className="card shadow border-0 h-100 text-center p-4"
    style={{
      borderRadius:"20px"
    }}
  >

    <h4 style={{ color:"#d63384"}}>
      Student Results
    </h4>

    <p className="text-muted mt-3">
      View all exam results of
      students from your grade.
    </p>

    <Link
      to="/teacher/results"
      className="btn text-white"
      style={{
        background:"#d63384"
      }}
    >
      Open
    </Link>

  </div>

</div>


        </div>

      </div>

    </div>
  );
}

export default TeacherDashboard;

