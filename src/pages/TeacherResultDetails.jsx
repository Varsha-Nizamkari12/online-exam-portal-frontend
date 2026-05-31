/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function TeacherResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] =
    useState(null);

  useEffect(() => {

    fetchResult();

  }, []);

  const fetchResult = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/teacher/result/${resultId}`,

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
            color:"#198754",
            fontWeight:"700"
          }}
        >
          Student Result Details
        </h2>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>
              <strong>Student:</strong>
              {" "}
              {result.student?.firstName}
              {" "}
              {result.student?.lastName}
            </h5>

          </div>

          <div className="col-md-6">

            <h5>
              <strong>Email:</strong>
              {" "}
              {result.student?.email}
            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>
              <strong>Exam:</strong>
              {" "}
              {result.exam?.examName}
            </h5>

          </div>

          <div className="col-md-6">

            <h5>
              <strong>Course:</strong>
              {" "}
              {result.exam?.course?.courseName}
            </h5>

          </div>

        </div>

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
              <strong>Exam Time:</strong>
              {" "}
              {
                new Date(
                  result.exam?.startTime
                ).toLocaleString()
              }
            </h5>

          </div>

        </div>

        <hr />

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>
              <strong>Total Questions:</strong>
              {" "}
              {result.totalQuestions}
            </h5>

          </div>

          <div className="col-md-6">

            <h5>
              <strong>Total Marks:</strong>
              {" "}
              {result.totalMarks}
            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>
              <strong>Correct Answers:</strong>
              {" "}
              {result.correctAnswers}
            </h5>

          </div>

          <div className="col-md-6">

            <h5>
              <strong>Wrong Answers:</strong>
              {" "}
              {result.wrongAnswers}
            </h5>

          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">

            <h5>
              <strong>Score:</strong>
              {" "}
              {result.score}
              /
              {result.totalMarks}
            </h5>

          </div>

          <div className="col-md-6">

            <h5>
              <strong>Percentage:</strong>
              {" "}
              {result.percentage?.toFixed(2)}
              %
            </h5>

          </div>

        </div>

        <div className="text-center mt-4">

          <h2>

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
              {result.resultStatus}
            </span>

          </h2>

        </div>

        <div className="text-center mt-5">

          <button
            className="btn btn-success px-4 py-2"

            onClick={() =>

              window.location.href =

              `/teacher/result-questions/${result.exam.id}/${result.student.id}`
            }
          >
            View Answers
          </button>

        </div>

      </div>

    </div>
  );
}

export default TeacherResultDetails;*/


import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function TeacherResultDetails() {

  const { resultId } = useParams();

  const [result, setResult] = useState(null);

  useEffect(() => {
    fetchResult();
  }, []);

  const fetchResult = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/teacher/result/${resultId}`,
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
    return (
      <h2
        className="text-center mt-5"
        style={{ color: "#d63384" }}
      >
        Loading...
      </h2>
    );
  }

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth: "1200px"
      }}
    >

      <div
        className="card shadow border-0 p-5"
        style={{
          borderRadius: "25px",
          background:
            "linear-gradient(to right,#ffffff,#fde2f3)"
        }}
      >

        <h2
          className="text-center mb-5"
          style={{
            color: "#d63384",
            fontWeight: "700"
          }}
        >
          Student Result Details
        </h2>

        <div className="row mb-4">

          <div className="col-md-6">
            <h5>
              <strong>Student:</strong>{" "}
              {result.student?.firstName}{" "}
              {result.student?.lastName}
            </h5>
          </div>

          <div className="col-md-6">
            <h5>
              <strong>Email:</strong>{" "}
              {result.student?.email}
            </h5>
          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">
            <h5>
              <strong>Exam:</strong>{" "}
              {result.exam?.examName}
            </h5>
          </div>

          <div className="col-md-6">
            <h5>
              <strong>Course:</strong>{" "}
              {result.exam?.course?.courseName}
            </h5>
          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">
            <h5>
              <strong>Grade:</strong>{" "}
              {result.exam?.course?.grade?.gradeName}
            </h5>
          </div>

          <div className="col-md-6">
            <h5>
              <strong>Exam Time:</strong>{" "}
              {new Date(
                result.exam?.startTime
              ).toLocaleString()}
            </h5>
          </div>

        </div>

        <hr />

        <div className="row mb-4">

          <div className="col-md-6">
            <h5>
              <strong>Total Questions:</strong>{" "}
              {result.totalQuestions}
            </h5>
          </div>

          <div className="col-md-6">
            <h5>
              <strong>Total Marks:</strong>{" "}
              {result.totalMarks}
            </h5>
          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">
            <h5>
              <strong>Correct Answers:</strong>{" "}
              {result.correctAnswers}
            </h5>
          </div>

          <div className="col-md-6">
            <h5>
              <strong>Wrong Answers:</strong>{" "}
              {result.wrongAnswers}
            </h5>
          </div>

        </div>

        <div className="row mb-4">

          <div className="col-md-6">
            <h5>
              <strong>Score:</strong>{" "}
              {result.score}/{result.totalMarks}
            </h5>
          </div>

          <div className="col-md-6">
            <h5>
              <strong>Percentage:</strong>{" "}
              <span
                style={{
                  color:
                    result.resultStatus === "Pass"
                      ? "green"
                      : "red",
                  fontWeight: "700"
                }}
              >
                {result.percentage?.toFixed(2)}%
              </span>
            </h5>
          </div>

        </div>

        <div className="text-center mt-5">

          <h2>

            Result :{" "}

            <span
              style={{
                color:
                  result.resultStatus === "Pass"
                    ? "green"
                    : "red",
                fontWeight: "700"
              }}
            >
              {result.resultStatus}
            </span>

          </h2>

        </div>

        <div className="text-center mt-5">

          <button
            className="btn text-white px-5 py-2"
            style={{
              background: "#d63384",
              borderRadius: "10px",
              fontWeight: "600"
            }}
            onClick={() =>
              window.location.href =
              `/teacher/result-questions/${result.exam.id}/${result.student.id}`
            }
          >
            View Answers
          </button>

        </div>

      </div>

    </div>
  );
}

export default TeacherResultDetails;