/*import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminResults() {

  const navigate = useNavigate();

  const [results, setResults] = useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/admin/results",
        {
          withCredentials: true
        }
      );

      setResults(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="container mt-4">

      <div
        className="text-center text-white py-2 mb-3"
        style={{
          background:"#ef3b5d",
          borderRadius:"10px"
        }}
      >
        <h3 className="fw-bold">
          Students Exam Results
        </h3>
      </div>

      <div className="table-responsive">

        <table className="table table-bordered text-center shadow">

          <thead
            style={{
              background:"#ef3b5d",
              color:"white"
            }}
          >

            <tr>

              <th>Exam</th>

              <th>Grade</th>

              <th>Course</th>

              <th>Timing</th>

              <th>Student</th>

              <th>Result</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              results.map((result) => (

                <tr key={result.id}>

                  <td>
                    {result.exam?.examName}
                  </td>

                  <td>
                    {
                      result.exam?.course
                      ?.grade
                      ?.gradeName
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
                      new Date(
                        result.exam?.startTime
                      ).toLocaleString()
                    }

                  </td>

                  <td>

                    {
                      result.student?.firstName
                    }

                    {" "}

                    {
                      result.student?.lastName
                    }

                  </td>

                  <td>

                    <span
                      style={{
                        color:
                        result.resultStatus === "Pass"
                        ? "green"
                        : "red",
                        fontWeight:"bold"
                      }}
                    >
                      {result.resultStatus}
                    </span>

                  </td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        navigate(
                          `/admin/result-details/${result.id}`
                        )
                      }
                    >
                      View Result
                    </button>

                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminResults;*/


import axios from "axios";
import React, {
  useEffect,
  useState
} from "react";
import { useNavigate } from "react-router-dom";

function AdminResults() {

  const navigate = useNavigate();

  const [results, setResults] =
    useState([]);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/admin/results",
        {
          withCredentials: true
        }
      );

      setResults(res.data);

    } catch (error) {

      console.log(error);

    }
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
            <h3 className="fw-bold m-0">
              Students Exam Results
            </h3>
          </div>

          <div className="table-responsive">

            <table
              className="table table-bordered table-hover text-center align-middle"
            >

              <thead
                style={{
                  background: "#d63384",
                  color: "white"
                }}
              >

                <tr>

                  <th>Exam</th>

                  <th>Grade</th>

                  <th>Course</th>

                  <th>Timing</th>

                  <th>Student</th>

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
                        className="text-center fw-bold"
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
                          {result.exam?.examName}
                        </td>

                        <td>
                          {
                            result.exam?.course
                            ?.grade
                            ?.gradeName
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
                            new Date(
                              result.exam?.startTime
                            ).toLocaleString()
                          }

                        </td>

                        <td>

                          {
                            result.student?.firstName
                          }

                          {" "}

                          {
                            result.student?.lastName
                          }

                        </td>

                        <td>

                          <span
                            className="fw-bold"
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

                        </td>

                        <td>

                          <button
                            className="btn text-white btn-sm"

                            style={{
                              background:
                                "#d63384",
                              borderRadius:
                                "8px"
                            }}

                            onClick={() =>
                              navigate(
                                `/admin/result-details/${result.id}`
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

      </div>

    </div>
  );
}

export default AdminResults;