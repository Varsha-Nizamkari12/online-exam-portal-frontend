/*import axios from "axios";
import React, { useEffect, useState } from "react";

function StudentPreviousExams() {

  const [exams, setExams] =
    useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  // FETCH EXAMS
  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/student/previous-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // FORMAT DATE
  const formatDate = (dateTime) => {

    return new Date(dateTime)
      .toLocaleString();
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor:"#0d6efd",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Previous Exams
        </h2>

        <table className="table table-bordered">

          <thead className="table-primary">

            <tr>

              <th>Exam</th>

              <th>Course</th>

              <th>Exam Time</th>

              <th>Teacher</th>

            </tr>

          </thead>

          <tbody>

            {
              exams.length === 0 ? (

                <tr>

                  <td
                    colSpan="4"
                    className="text-center"
                  >
                    No Previous Exams
                  </td>

                </tr>

              ) : (

                exams.map((exam) => (

                  <tr key={exam.id}>

                    <td>
                      {exam.examName}
                    </td>

                    <td>
                      {exam.course?.courseName}
                    </td>

                    <td>

                      {formatDate(exam.startTime)}
                      {" - "}
                      {formatDate(exam.endTime)}

                    </td>

                    <td>
                      {exam.addedBy}
                    </td>

                  </tr>

                ))
              )
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentPreviousExams;*/


import axios from "axios";
import React, { useEffect, useState } from "react";

function StudentPreviousExams() {

  const [exams, setExams] =
    useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  // FETCH EXAMS

  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/student/previous-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // FORMAT DATE

  const formatDate = (dateTime) => {

    return new Date(dateTime)
      .toLocaleString();
  };

  return (

    <div
      className="container-fluid py-5"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >

      <div className="container">

        <div
          className="card shadow-lg border-0 p-4"
          style={{
            borderRadius: "20px"
          }}
        >

          <div
            className="text-center text-white py-3 mb-4"
            style={{
              background: "#d63384",
              borderRadius: "12px"
            }}
          >

            <h2 className="fw-bold m-0">
              Previous Exams
            </h2>

          </div>

          <div className="table-responsive">

            <table className="table table-bordered text-center">

              <thead
                style={{
                  background: "#d63384",
                  color: "white"
                }}
              >

                <tr>

                  <th>Exam</th>

                  <th>Course</th>

                  <th>Exam Time</th>

                  <th>Teacher</th>

                </tr>

              </thead>

              <tbody>

                {
                  exams.length === 0 ? (

                    <tr>

                      <td
                        colSpan="4"
                        className="text-center"
                      >
                        No Previous Exams
                      </td>

                    </tr>

                  ) : (

                    exams.map((exam) => (

                      <tr key={exam.id}>

                        <td>
                          {exam.examName}
                        </td>

                        <td>
                          {exam.course?.courseName}
                        </td>

                        <td>

                          {formatDate(exam.startTime)}
                          {" - "}
                          {formatDate(exam.endTime)}

                        </td>

                        <td>
                          {exam.addedBy}
                        </td>

                      </tr>

                    ))
                  )
                }

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );
}

export default StudentPreviousExams;