/*import axios from "axios";
import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function StudentResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] =
    useState(null);

  useEffect(() => {

    fetchResult();

  }, []);

  const fetchResult = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/result/${resultId}`,

        {
          withCredentials: true
        }
      );

      setResult(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  if (!result) {

    return <h3>Loading...</h3>;
  }

  // FORMAT DATE
  const formatDate = (date) => {

    return new Date(date)
      .toLocaleString();
  };

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth:"1200px"
      }}
    >

      <div
        className="card shadow p-5"
        style={{
          borderRadius:"25px"
        }}
      >

        <h2
          className="text-center mb-5"
          style={{
            color:"#ef3b5d"
          }}
        >
          Student Exam Result
        </h2>

        <div className="row mb-4">

          <div className="col-md-6">

            <h4>

              <strong>
                Exam Name:
              </strong>

              {" "}

              {
                result.exam
                ?.examName
              }

            </h4>

          </div>

          <div className="col-md-6">

            <h4>

              <strong>
                Exam Timing:
              </strong>

              {" "}

              {
                formatDate(
                  result.exam
                  ?.startTime
                )
              }

              {" - "}

              {
                formatDate(
                  result.exam
                  ?.endTime
                )
              }

            </h4>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h4>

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

            </h4>

          </div>

          <div className="col-md-6">

            <h4>

              <strong>
                Course:
              </strong>

              {" "}

              {
                result.exam
                ?.course
                ?.courseName
              }

            </h4>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h4>

              <strong>
                Student First Name:
              </strong>

              {" "}

              <span
                style={{
                  color:"#ef3b5d"
                }}
              >
                {
                  result.student
                  ?.firstName
                }
              </span>

            </h4>

          </div>

          <div className="col-md-6">

            <h4>

              <strong>
                Student Last Name:
              </strong>

              {" "}

              {
                result.student
                ?.lastName
              }

            </h4>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h4>

              <strong>
                Total Questions:
              </strong>

              {" "}

              {
                result.totalQuestions
              }

            </h4>

          </div>

          <div className="col-md-6">

            <h4>

              <strong>
                Total Marks:
              </strong>

              {" "}

              {
                result.totalMarks
              }

            </h4>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h4>

              <strong>
                Total Correct Answers:
              </strong>

              {" "}

              {
                result.correctAnswers
              }

            </h4>

          </div>

          <div className="col-md-6">

            <h4>

              <strong>
                Total Wrong Answers:
              </strong>

              {" "}

              {
                result.wrongAnswers
              }

            </h4>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h4>

              <strong>
                Score:
              </strong>

              {" "}

              {
                result.score
              }

            </h4>

          </div>

          <div className="col-md-6">

            <h4>

              <strong>
                Percentage:
              </strong>

              {" "}

              <span
                style={{
                  color:"#ef3b5d"
                }}
              >
                {
                  result.percentage
                  ?.toFixed(2)
                } %
              </span>

            </h4>

          </div>

        </div>

        <h1
          className="text-center mt-5"
        >

          Result:
          {" "}

          <span
            style={{
              color:
              result.resultStatus
              === "Pass"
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

    </div>
  );
}

export default StudentResultDetails;*/



/*import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function StudentResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] =
    useState(null);

  useEffect(() => {

    fetchResult();

  }, []);

  // FETCH RESULT
  const fetchResult = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/result/${resultId}`,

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

  // LOADING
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
          Student Exam Result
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
                Total Correct Answers:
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
                Total Wrong Answers:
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
                  result.resultStatus
                  === "Pass"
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
                result.resultStatus
                === "Pass"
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
          className="text-center mt-5 d-flex justify-content-center gap-3 flex-wrap"
        >

          <button
            className="btn btn-danger px-4 py-2"

            onClick={() =>

              window.location.href =

              `/student/result-questions/${result.exam.id}`
            }
          >
            View Questions
          </button>

          <button
            className="btn btn-warning px-4 py-2"

            onClick={() =>

              window.location.href =

              `/student/leaderboard/${result.exam.id}`
            }
          >
            View Leaderboard
          </button>

        </div>

      </div>

    </div>
  );
}

export default StudentResultDetails;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function StudentResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] =
    useState(null);

  useEffect(() => {

    fetchResult();

  }, []);

  const fetchResult = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/result/${resultId}`,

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
            borderRadius: "20px"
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
              Student Exam Result
            </h2>

          </div>

          {/* EXAM DETAILS */}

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

            <h1>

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

          {/* BUTTONS */}

          <div
            className="text-center mt-5 d-flex justify-content-center gap-3 flex-wrap"
          >

            <button
              className="btn text-white px-4 py-2"
              style={{
                background: "#d63384",
                borderRadius: "10px"
              }}
              onClick={() =>

                window.location.href =

                `/student/result-questions/${result.exam.id}`
              }
            >
              View Questions
            </button>

            <button
              className="btn text-white px-4 py-2"
              style={{
                background: "#d63384",
                borderRadius: "10px"
              }}
              onClick={() =>

                window.location.href =

                `/student/leaderboard/${result.exam.id}`
              }
            >
              View Leaderboard
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default StudentResultDetails;