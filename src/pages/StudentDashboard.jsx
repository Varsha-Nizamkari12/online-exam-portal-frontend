/*import React from "react";
import { Link } from "react-router-dom";
import examImage from "../assets/home-exam.png";

function StudentDashboard() {

  return (

    <div>


      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3"
      >

        <Link
          className="navbar-brand fw-bold"
          style={{ color:"#0d6efd" }}
          to="/"
        >
          Exam Portal - Student
        </Link>


        <div className="ms-auto d-flex gap-2 flex-wrap">


          <Link
            to="/student/upcoming-exams"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Upcoming Exams
          </Link>


          <Link
            to="/student/ongoing-exams"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Ongoing Exams
          </Link>


          <Link
            to="/student/previous-exams"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Previous Exams
          </Link>

         

          <Link
            to="/student/results"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Results
          </Link>

         

          <Link
            to="/student/profile"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Profile
          </Link>

        </div>

      </nav>

     

      <div
        className="container-fluid py-5"
        style={{
          background:
          "linear-gradient(to right,#fff,#dbeafe)"
        }}
      >

        <div className="container">

          <div className="row align-items-center">

            

            <div className="col-md-6">

              <h1
                className="fw-bold"
                style={{ color:"#0d6efd" }}
              >
                Welcome Student 👋
              </h1>

              <h4 className="mt-3 text-primary">
                Attend Exams & Track Results
              </h4>

              <p className="text-muted mt-3">
                Attempt exams, check scores,
                improve performance and manage
                your academic progress easily.
              </p>

             

              <div className="mt-4 d-flex gap-3 flex-wrap">

                <Link
                  to="/student/upcoming-exams"
                  className="btn btn-primary"
                >
                  View Upcoming Exams
                </Link>

                <Link
                  to="/student/ongoing-exams"
                  className="btn btn-outline-primary"
                >
                  Start Exam
                </Link>

              </div>

            </div>


            <div className="col-md-6 text-center">

              <img
                src={examImage}
                alt="student"
                className="img-fluid"
                style={{ maxHeight:"350px" }}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;*/



/*import React from "react";

import { Link } from "react-router-dom";

import examImage from "../assets/home-exam.png";

function StudentDashboard() {

  return (

    <div>

     

      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3"
      >

        <Link
          className="navbar-brand fw-bold"
          style={{ color:"#0d6efd" }}
          to="/"
        >
          Exam Portal - Student
        </Link>

        <div
          className="ms-auto d-flex gap-2 flex-wrap"
        >

          <Link
            to="/student/upcoming-exams"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Upcoming Exams
          </Link>

          <Link
            to="/student/ongoing-exams"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Ongoing Exams
          </Link>

          <Link
            to="/student/previous-exams"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Previous Exams
          </Link>

          <Link
            to="/student/results"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Results
          </Link>

          <Link
            to="/student/profile"
            className="btn btn-sm text-white"
            style={{ background:"#0d6efd" }}
          >
            Profile
          </Link>

        </div>

      </nav>



      <div
        className="container-fluid py-5"
        style={{
          background:
          "linear-gradient(to right,#fff,#dbeafe)"
        }}
      >

        <div className="container">

          <div className="row align-items-center">


            <div className="col-md-6">

              <h1
                className="fw-bold"
                style={{ color:"#0d6efd" }}
              >
                Welcome Student 👋
              </h1>

              <h4 className="mt-3 text-primary">

                Attend Exams & Track Results

              </h4>

              <p className="text-muted mt-3">

                Attempt exams, check scores,
                improve performance and manage
                your academic progress easily.

              </p>

              <div
                className="mt-4 d-flex gap-3 flex-wrap"
              >

                <Link
                  to="/student/upcoming-exams"
                  className="btn btn-primary"
                >
                  View Upcoming Exams
                </Link>

                <Link
                  to="/student/ongoing-exams"
                  className="btn btn-outline-primary"
                >
                  Start Exam
                </Link>

              </div>

            </div>

         

            <div className="col-md-6 text-center">

              <img
                src={examImage}
                alt="student"
                className="img-fluid"
                style={{ maxHeight:"350px" }}
              />

            </div>

          </div>

        </div>

      </div>

      

      <div className="container py-5">

        <div className="row g-4">



          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100"
              style={{
                borderRadius:"20px"
              }}
            >

              <div className="card-body text-center">

                <h3
                  style={{
                    color:"#0d6efd",
                    fontWeight:"700"
                  }}
                >
                  Upcoming
                </h3>

                <p className="text-muted">

                  View all upcoming exams.

                </p>

                <Link
                  to="/student/upcoming-exams"
                  className="btn btn-primary"
                >
                  Open
                </Link>

              </div>

            </div>

          </div>

       

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100"
              style={{
                borderRadius:"20px"
              }}
            >

              <div className="card-body text-center">

                <h3
                  style={{
                    color:"#0d6efd",
                    fontWeight:"700"
                  }}
                >
                  Ongoing
                </h3>

                <p className="text-muted">

                  Start your active exams.

                </p>

                <Link
                  to="/student/ongoing-exams"
                  className="btn btn-primary"
                >
                  Open
                </Link>

              </div>

            </div>

          </div>

      

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100"
              style={{
                borderRadius:"20px"
              }}
            >

              <div className="card-body text-center">

                <h3
                  style={{
                    color:"#0d6efd",
                    fontWeight:"700"
                  }}
                >
                  Results
                </h3>

                <p className="text-muted">

                  Check your exam results.

                </p>

                <Link
                  to="/student/results"
                  className="btn btn-primary"
                >
                  Open
                </Link>

              </div>

            </div>

          </div>

      

          <div className="col-md-3">

            <div
              className="card shadow border-0 h-100"
              style={{
                borderRadius:"20px"
              }}
            >

              <div className="card-body text-center">

                <h3
                  style={{
                    color:"#0d6efd",
                    fontWeight:"700"
                  }}
                >
                  Profile
                </h3>

                <p className="text-muted">

                  Manage your profile.

                </p>

                <Link
                  to="/student/profile"
                  className="btn btn-primary"
                >
                  Open
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;*/



import React from "react";
import { Link } from "react-router-dom";
import examImage from "../assets/home-exam.png";

function StudentDashboard() {

  return (

    <div>

      {/* NAVBAR */}

      <nav
        className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3"
      >

        <Link
          className="navbar-brand fw-bold"
          style={{ color:"#d63384" }}
          to="/"
        >
          Exam Portal - Student
        </Link>

        <div
          className="ms-auto d-flex gap-2 flex-wrap"
        >

          <Link
            to="/student/upcoming-exams"
            className="btn btn-sm text-white"
            style={{ background:"#d63384" }}
          >
            Upcoming Exams
          </Link>

          <Link
            to="/student/ongoing-exams"
            className="btn btn-sm text-white"
            style={{ background:"#d63384" }}
          >
            Ongoing Exams
          </Link>

          <Link
            to="/student/previous-exams"
            className="btn btn-sm text-white"
            style={{ background:"#d63384" }}
          >
            Previous Exams
          </Link>

          <Link
            to="/student/results"
            className="btn btn-sm text-white"
            style={{ background:"#d63384" }}
          >
            Results
          </Link>

          <Link
            to="/student/profile"
            className="btn btn-sm text-white"
            style={{ background:"#d63384" }}
          >
            Profile
          </Link>

        </div>

      </nav>

      {/* HERO SECTION */}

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
                style={{ color:"#d63384" }}
              >
                Welcome Student 👋
              </h1>

              <h4
                className="mt-3"
                style={{ color:"#d63384" }}
              >
                Attend Exams & Track Results
              </h4>

              <p className="text-muted mt-3">

                Attempt exams, check scores,
                improve performance and manage
                your academic progress easily.

              </p>

              <div
                className="mt-4 d-flex gap-3 flex-wrap"
              >

                <Link
                  to="/student/upcoming-exams"
                  className="btn text-white"
                  style={{
                    background:"#d63384",
                    borderRadius:"10px"
                  }}
                >
                  View Upcoming Exams
                </Link>

                <Link
                  to="/student/ongoing-exams"
                  className="btn"
                  style={{
                    border:"2px solid #d63384",
                    color:"#d63384",
                    borderRadius:"10px"
                  }}
                >
                  Start Exam
                </Link>

              </div>

            </div>

            <div className="col-md-6 text-center">

              <img
                src={examImage}
                alt="student"
                className="img-fluid"
                style={{ maxHeight:"350px" }}
              />

            </div>

          </div>

        </div>

      </div>

      {/* DASHBOARD CARDS */}

      <div
        className="container-fluid py-5"
        style={{
          background:"#fff5fa"
        }}
      >

        <div className="container">

          <div className="row g-4">

            {/* CARD 1 */}

            <div className="col-md-3">

              <div
                className="card shadow border-0 h-100"
                style={{
                  borderRadius:"20px"
                }}
              >

                <div className="card-body text-center">

                  <h3
                    style={{
                      color:"#d63384",
                      fontWeight:"700"
                    }}
                  >
                    Upcoming
                  </h3>

                  <p className="text-muted">
                    View all upcoming exams.
                  </p>

                  <Link
                    to="/student/upcoming-exams"
                    className="btn text-white"
                    style={{
                      background:"#d63384",
                      borderRadius:"10px"
                    }}
                  >
                    Open
                  </Link>

                </div>

              </div>

            </div>

            {/* CARD 2 */}

            <div className="col-md-3">

              <div
                className="card shadow border-0 h-100"
                style={{
                  borderRadius:"20px"
                }}
              >

                <div className="card-body text-center">

                  <h3
                    style={{
                      color:"#d63384",
                      fontWeight:"700"
                    }}
                  >
                    Ongoing
                  </h3>

                  <p className="text-muted">
                    Start your active exams.
                  </p>

                  <Link
                    to="/student/ongoing-exams"
                    className="btn text-white"
                    style={{
                      background:"#d63384",
                      borderRadius:"10px"
                    }}
                  >
                    Open
                  </Link>

                </div>

              </div>

            </div>

            {/* CARD 3 */}

            <div className="col-md-3">

              <div
                className="card shadow border-0 h-100"
                style={{
                  borderRadius:"20px"
                }}
              >

                <div className="card-body text-center">

                  <h3
                    style={{
                      color:"#d63384",
                      fontWeight:"700"
                    }}
                  >
                    Results
                  </h3>

                  <p className="text-muted">
                    Check your exam results.
                  </p>

                  <Link
                    to="/student/results"
                    className="btn text-white"
                    style={{
                      background:"#d63384",
                      borderRadius:"10px"
                    }}
                  >
                    Open
                  </Link>

                </div>

              </div>

            </div>

            {/* CARD 4 */}

            <div className="col-md-3">

              <div
                className="card shadow border-0 h-100"
                style={{
                  borderRadius:"20px"
                }}
              >

                <div className="card-body text-center">

                  <h3
                    style={{
                      color:"#d63384",
                      fontWeight:"700"
                    }}
                  >
                    Profile
                  </h3>

                  <p className="text-muted">
                    Manage your profile.
                  </p>

                  <Link
                    to="/student/profile"
                    className="btn text-white"
                    style={{
                      background:"#d63384",
                      borderRadius:"10px"
                    }}
                  >
                    Open
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default StudentDashboard;



