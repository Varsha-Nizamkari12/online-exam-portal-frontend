/*import axios from "axios";
import React, { useEffect, useState } from "react";

function PreviousExams() {

  const [exams, setExams] = useState([]);

  useEffect(() => {
    fetchExams();
  }, []);

  // FETCH PREVIOUS EXAMS
  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/previous-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // VIEW QUESTIONS
  const viewQuestions = (examId) => {

    window.location.href =
      `/teacher/view-questions/${examId}`;
  };

  // FORMAT DATE
  const formatDate = (dateTime) => {

    return new Date(dateTime)
      .toLocaleString();
  };

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth: "1300px"
      }}
    >

      <div
        className="shadow"
        style={{
          borderRadius: "18px",
          overflow: "hidden",
          border: "1px solid #ddd"
        }}
      >

       

        <div
          style={{
            backgroundColor: "#ef3b5d",
            color: "white",
            padding: "12px",
            textAlign: "center"
          }}
        >

          <h2
            style={{
              margin: 0,
              fontWeight: "600"
            }}
          >
            Previous Exams
          </h2>

        </div>


        <div className="table-responsive">

          <table
            className="table table-bordered table-hover mb-0"
          >

            <thead
              style={{
                backgroundColor: "#ef3b5d",
                color: "white"
              }}
            >

              <tr>

                <th>Exam</th>

                <th>Course</th>

                <th>Exam Scheduled</th>

                <th>Added Time</th>

                <th>Added By</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                exams.length === 0 ? (

                  <tr>

                    <td
                      colSpan="6"
                      className="text-center p-4"
                    >
                      No Previous Exams Found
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
                        {formatDate(exam.createdAt)}
                      </td>

                      <td>
                        {exam.addedBy}
                      </td>

                      
<td>

  <div className="d-flex gap-2">

    <button
      className="btn btn-danger btn-sm"

      onClick={() =>
        viewQuestions(exam.id)
      }
    >
      View Questions
    </button>

    <button
      className="btn btn-success btn-sm"

      onClick={() =>

        window.location.href =
        `/teacher/exam-analytics/${exam.id}`
      }
    >
      Analytics
    </button>

  </div>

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
  );
}

export default PreviousExams;*/


import axios from "axios";
import React, { useEffect, useState } from "react";

function PreviousExams() {

  const [exams, setExams] = useState([]);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/previous-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const viewQuestions = (examId) => {

    window.location.href =
      `/teacher/view-questions/${examId}`;
  };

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
          className="card shadow-lg border-0"
          style={{
            borderRadius: "20px",
            overflow: "hidden"
          }}
        >

          {/* HEADER */}

          <div
            className="text-center text-white py-3"
            style={{
              background: "#d63384"
            }}
          >

            <h2 className="fw-bold m-0">
              Previous Exams
            </h2>

          </div>

          {/* TABLE */}

          <div className="table-responsive">

            <table
              className="table table-bordered table-hover mb-0 text-center align-middle"
            >

              <thead
                style={{
                  background: "#d63384",
                  color: "white"
                }}
              >

                <tr>

                  <th>Exam</th>

                  <th>Course</th>

                  <th>Exam Scheduled</th>

                  <th>Added Time</th>

                  <th>Added By</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {
                  exams.length === 0
                  ?

                  (
                    <tr>

                      <td
                        colSpan="6"
                        className="fw-bold py-4"
                      >
                        No Previous Exams Found
                      </td>

                    </tr>
                  )

                  :

                  (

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
                          {formatDate(exam.createdAt)}
                        </td>

                        <td>
                          {exam.addedBy}
                        </td>

                        <td>

                          <div className="d-flex justify-content-center gap-2">

                            <button
                              className="btn text-white btn-sm"
                              style={{
                                background: "#d63384"
                              }}
                              onClick={() =>
                                viewQuestions(exam.id)
                              }
                            >
                              View Questions
                            </button>

                            <button
                              className="btn text-white btn-sm"
                              style={{
                                background: "#d63384"
                              }}
                              onClick={() =>
                                window.location.href =
                                `/teacher/exam-analytics/${exam.id}`
                              }
                            >
                              Analytics
                            </button>

                          </div>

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

export default PreviousExams;