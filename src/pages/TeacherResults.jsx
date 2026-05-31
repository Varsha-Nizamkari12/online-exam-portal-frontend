/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useNavigate } from "react-router-dom";

function TeacherResults() {

  const navigate = useNavigate();

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  const fetchResults = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/teacher/results",

        {
          withCredentials: true
        }
      );

      setResults(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  const formatDate = (dateTime) => {

    if (!dateTime) {

      return "";
    }

    return new Date(dateTime)
      .toLocaleString();
  };

  const viewResult = (id) => {

    navigate(
      `/teacher/result-details/${id}`
    );
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor:"#198754",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Student Results
        </h2>

        <table className="table table-bordered">

          <thead
            style={{
              backgroundColor:"#198754",
              color:"white"
            }}
          >

            <tr>

              <th>Student</th>

              <th>Exam</th>

              <th>Grade</th>

              <th>Course</th>

              <th>Timing</th>

              <th>Result</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              results.length === 0
              ?

              (
                <tr>

                  <td
                    colSpan="7"
                    className="text-center"
                  >
                    No Results Found
                  </td>

                </tr>
              )

              :

              (

                results.map((result) => (

                  <tr key={result.id}>

                    <td>

                      {
                        result.student
                        ?.firstName
                      }

                      {" "}

                      {
                        result.student
                        ?.lastName
                      }

                    </td>

                    <td>
                      {
                        result.exam
                        ?.examName
                      }
                    </td>

                    <td>
                      {
                        result.exam
                        ?.course
                        ?.grade
                        ?.gradeName
                      }
                    </td>

                    <td>
                      {
                        result.exam
                        ?.course
                        ?.courseName
                      }
                    </td>

                    <td>

                      {
                        formatDate(
                          result.exam
                          ?.startTime
                        )
                      }

                    </td>

                    <td>

                      <span
                        style={{
                          color:
                          result.resultStatus
                          === "Pass"
                          ? "green"
                          : "red",

                          fontWeight:"700"
                        }}
                      >
                        {
                          result.resultStatus
                        }
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn btn-success btn-sm"

                        onClick={() =>
                          viewResult(
                            result.id
                          )
                        }
                      >
                        View Result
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

export default TeacherResults;*/


import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TeacherResults() {

  const navigate = useNavigate();

  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/results",
        {
          withCredentials: true
        }
      );

      setResults(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const formatDate = (dateTime) => {

    if (!dateTime) {
      return "";
    }

    return new Date(dateTime).toLocaleString();
  };

  const viewResult = (id) => {

    navigate(`/teacher/result-details/${id}`);

  };

  return (

    <div className="container mt-5">

      <div
        className="card shadow border-0 p-4"
        style={{
          borderRadius: "25px",
          background:
            "linear-gradient(to right,#ffffff,#fde2f3)"
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor: "#d63384",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "700"
          }}
        >
          Student Results
        </h2>

        <div className="table-responsive">

          <table className="table table-bordered table-hover">

            <thead
              style={{
                backgroundColor: "#d63384",
                color: "white"
              }}
            >

              <tr>

                <th>Student</th>

                <th>Exam</th>

                <th>Grade</th>

                <th>Course</th>

                <th>Timing</th>

                <th>Result</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {results.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center py-4"
                  >
                    No Results Found
                  </td>

                </tr>

              ) : (

                results.map((result) => (

                  <tr key={result.id}>

                    <td>

                      {result.student?.firstName}
                      {" "}
                      {result.student?.lastName}

                    </td>

                    <td>
                      {result.exam?.examName}
                    </td>

                    <td>
                      {
                        result.exam?.course
                          ?.grade?.gradeName
                      }
                    </td>

                    <td>
                      {
                        result.exam?.course
                          ?.courseName
                      }
                    </td>

                    <td>
                      {
                        formatDate(
                          result.exam?.startTime
                        )
                      }
                    </td>

                    <td>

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

                    </td>

                    <td>

                      <button
                        className="btn btn-sm text-white"
                        style={{
                          background: "#d63384",
                          borderRadius: "8px"
                        }}
                        onClick={() =>
                          viewResult(result.id)
                        }
                      >
                        View Result
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default TeacherResults;