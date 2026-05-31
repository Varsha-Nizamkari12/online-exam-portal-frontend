/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function AdminResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] =
    useState(null);

  useEffect(() => {

    fetchResult();

  }, []);

  const fetchResult = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/admin/result/${resultId}`,

        {
          withCredentials:true
        }
      );

      setResult(res.data);

    }

    catch(error) {

      console.log(error);

    }
  };

  if(!result) {

    return (

      <h2 className="text-center mt-5">
        Loading...
      </h2>

    );
  }

  return (

    <div className="container mt-5">

      <div
        className="card shadow p-5"
        style={{
          borderRadius:"20px"
        }}
      >

        <h2
          className="text-center mb-5"
          style={{
            color:"#ef3b5d",
            fontWeight:"700"
          }}
        >
          Admin Result Details
        </h2>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>

              <strong>
                Exam Name:
              </strong>

              {" "}

              {
                result.exam
                ?.examName
              }

            </h5>

          </div>

          <div className="col-md-6">

            <h5>

              <strong>
                Exam Timing:
              </strong>

              {" "}

              {
                new Date(
                  result.exam
                  ?.startTime
                ).toLocaleString()
              }

              {" - "}

              {
                new Date(
                  result.exam
                  ?.endTime
                ).toLocaleString()
              }

            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>

              <strong>
                Grade:
              </strong>

              {" "}

              {
                result.exam
                ?.course
                ?.grade
                ?.gradeName
              }

            </h5>

          </div>

          <div className="col-md-6">

            <h5>

              <strong>
                Course:
              </strong>

              {" "}

              {
                result.exam
                ?.course
                ?.courseName
              }

            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>

              <strong>
                Student First Name:
              </strong>

              {" "}

              {
                result.student
                ?.firstName
              }

            </h5>

          </div>

          <div className="col-md-6">

            <h5>

              <strong>
                Student Last Name:
              </strong>

              {" "}

              {
                result.student
                ?.lastName
              }

            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>

              <strong>
                Total Questions:
              </strong>

              {" "}

              {
                result.totalQuestions
              }

            </h5>

          </div>

          <div className="col-md-6">

            <h5>

              <strong>
                Total Marks:
              </strong>

              {" "}

              {
                result.totalMarks
              }

            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>

              <strong>
                Correct Answers:
              </strong>

              {" "}

              {
                result.correctAnswers
              }

            </h5>

          </div>

          <div className="col-md-6">

            <h5>

              <strong>
                Wrong Answers:
              </strong>

              {" "}

              {
                result.wrongAnswers
              }

            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>

              <strong>
                Score:
              </strong>

              {" "}

              {
                result.score
              }

              /

              {
                result.totalMarks
              }

            </h5>

          </div>

          <div className="col-md-6">

            <h5>

              <strong>
                Percentage:
              </strong>

              {" "}

              <span
                style={{
                  color:
                  result.resultStatus === "Pass"
                  ?
                  "green"
                  :
                  "red",

                  fontWeight:"700"
                }}
              >

                {
                  result.percentage
                  ?.toFixed(2)
                }
                %

              </span>

            </h5>

          </div>

        </div>

        <div className="text-center mt-5">

          <h1>

            Result:

            {" "}

            <span
              style={{
                color:
                result.resultStatus === "Pass"
                ?
                "green"
                :
                "red"
              }}
            >

              {
                result.resultStatus
              }

            </span>

          </h1>

        </div>

        <div
          className="text-center mt-5"
        >

          <button
            className="btn btn-danger px-4 py-2"

            onClick={() =>

              window.location.href =

              `/admin/result-questions/${result.exam.id}/${result.student.id}`
            }
          >
            View Questions
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminResultDetails;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function AdminResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] =
    useState(null);

  useEffect(() => {

    fetchResult();

  }, []);

  const fetchResult = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/admin/result/${resultId}`,

        {
          withCredentials: true
        }
      );

      setResult(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  if (!result) {

    return (

      <h2 className="text-center mt-5">
        Loading...
      </h2>

    );
  }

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
          className="card shadow-lg border-0 p-5"
          style={{
            borderRadius: "20px",
            background: "#fff"
          }}
        >

          <div
            className="text-center text-white py-3 mb-5"
            style={{
              background: "#d63384",
              borderRadius: "12px"
            }}
          >

            <h2 className="fw-bold m-0">
              Admin Result Details
            </h2>

          </div>

          {/* EXAM DETAILS */}

          <div className="row mb-4">

            <div className="col-md-6">

              <h5>

                <strong>Exam Name:</strong>

                {" "}

                {result.exam?.examName}

              </h5>

            </div>

            <div className="col-md-6">

              <h5>

                <strong>Exam Timing:</strong>

                {" "}

                {
                  new Date(
                    result.exam?.startTime
                  ).toLocaleString()
                }

                {" - "}

                {
                  new Date(
                    result.exam?.endTime
                  ).toLocaleString()
                }

              </h5>

            </div>

          </div>

          {/* GRADE + COURSE */}

          <div className="row mb-4">

            <div className="col-md-6">

              <h5>

                <strong>Grade:</strong>

                {" "}

                {
                  result.exam
                  ?.course
                  ?.grade
                  ?.gradeName
                }

              </h5>

            </div>

            <div className="col-md-6">

              <h5>

                <strong>Course:</strong>

                {" "}

                {
                  result.exam
                  ?.course
                  ?.courseName
                }

              </h5>

            </div>

          </div>

          {/* STUDENT */}

          <div className="row mb-4">

            <div className="col-md-6">

              <h5>

                <strong>
                  Student First Name:
                </strong>

                {" "}

                {
                  result.student
                  ?.firstName
                }

              </h5>

            </div>

            <div className="col-md-6">

              <h5>

                <strong>
                  Student Last Name:
                </strong>

                {" "}

                {
                  result.student
                  ?.lastName
                }

              </h5>

            </div>

          </div>

          {/* QUESTIONS */}

          <div className="row mb-4">

            <div className="col-md-6">

              <h5>

                <strong>
                  Total Questions:
                </strong>

                {" "}

                {
                  result.totalQuestions
                }

              </h5>

            </div>

            <div className="col-md-6">

              <h5>

                <strong>
                  Total Marks:
                </strong>

                {" "}

                {
                  result.totalMarks
                }

              </h5>

            </div>

          </div>

          {/* ANSWERS */}

          <div className="row mb-4">

            <div className="col-md-6">

              <h5>

                <strong>
                  Correct Answers:
                </strong>

                {" "}

                {
                  result.correctAnswers
                }

              </h5>

            </div>

            <div className="col-md-6">

              <h5>

                <strong>
                  Wrong Answers:
                </strong>

                {" "}

                {
                  result.wrongAnswers
                }

              </h5>

            </div>

          </div>

          {/* SCORE */}

          <div className="row mb-4">

            <div className="col-md-6">

              <h5>

                <strong>
                  Score:
                </strong>

                {" "}

                {
                  result.score
                }

                /

                {
                  result.totalMarks
                }

              </h5>

            </div>

            <div className="col-md-6">

              <h5>

                <strong>
                  Percentage:
                </strong>

                {" "}

                <span
                  style={{
                    color:
                      result.resultStatus === "Pass"
                        ? "green"
                        : "red",
                    fontWeight: "700"
                  }}
                >

                  {
                    result.percentage
                    ?.toFixed(2)
                  }
                  %

                </span>

              </h5>

            </div>

          </div>

          {/* RESULT */}

          <div className="text-center mt-5">

            <h1
              style={{
                color: "#d63384",
                fontWeight: "700"
              }}
            >

              Result:

              {" "}

              <span
                style={{
                  color:
                    result.resultStatus === "Pass"
                      ? "green"
                      : "red"
                }}
              >

                {
                  result.resultStatus
                }

              </span>

            </h1>

          </div>

          {/* BUTTON */}

          <div className="text-center mt-5">

            <button
              className="btn text-white px-4 py-2"
              style={{
                background: "#d63384",
                borderRadius: "10px"
              }}

              onClick={() =>

                window.location.href =

                `/admin/result-questions/${result.exam.id}/${result.student.id}`
              }
            >
              View Questions
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminResultDetails;