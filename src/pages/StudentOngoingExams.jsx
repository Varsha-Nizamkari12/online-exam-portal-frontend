/*import axios from "axios";
import React, { useEffect, useState } from "react";

function StudentOngoingExams() {

  const [exams, setExams] =
    useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  // FETCH EXAMS
  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/student/ongoing-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // START EXAM
  const startExam = async (examId) => {

    try {
  
      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );
  
      // QUESTIONS EXIST
      if (res.data.length > 0) {
  
        window.location.href =
          `/student/start-exam/${examId}`;
      }
  
      // NO QUESTIONS
      else {
  
        alert(
          "Questions are not added yet for this exam."
        );
      }
  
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
          Ongoing Exams
        </h2>

        <table className="table table-bordered">

          <thead className="table-primary">

            <tr>

              <th>Exam</th>

              <th>Course</th>

              <th>Exam Time</th>

              <th>Teacher</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              exams.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center"
                  >
                    No Ongoing Exams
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

                    <td>

                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() =>
                          startExam(exam.id)
                        }
                      >
                        Start Exam
                      </button>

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

export default StudentOngoingExams;*/


import axios from "axios";
import React, { useEffect, useState } from "react";

function StudentOngoingExams() {

  const [exams, setExams] =
    useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  // FETCH EXAMS

  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/student/ongoing-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // START EXAM

  const startExam = async (examId) => {

    try {

      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );

      if (res.data.length > 0) {

        window.location.href =
          `/student/start-exam/${examId}`;

      } else {

        alert(
          "Questions are not added yet for this exam."
        );

      }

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
              Ongoing Exams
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

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {
                  exams.length === 0 ? (

                    <tr>

                      <td
                        colSpan="5"
                        className="text-center"
                      >
                        No Ongoing Exams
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

                        <td>

                          <button
                            className="btn text-white btn-sm"
                            style={{
                              background: "#d63384",
                              borderRadius: "8px"
                            }}
                            onClick={() =>
                              startExam(exam.id)
                            }
                          >
                            Start Exam
                          </button>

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

export default StudentOngoingExams;