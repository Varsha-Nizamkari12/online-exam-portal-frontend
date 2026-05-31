/*import React from "react";

function StudentResults() {

  return (

    <div className="container mt-5">

      <div className="card shadow p-5">

        <h2
          className="text-center"
          style={{
            color:"#ef3b5d"
          }}
        >
          Student Results Page
        </h2>

      </div>

    </div>
  );
}

export default StudentResults;*/

/*import axios from "axios";
import React, {
    useEffect,
    useState
} from "react";

function StudentResults() {

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  // FETCH RESULTS
  const fetchResults = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/student/results",

        {
          withCredentials: true
        }
      );

      console.log(
        "RESULTS = ",
        res.data
      );

      setResults(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // FORMAT DATE
  const formatDate = (dateTime) => {

    if (!dateTime) {

      return "";
    }

    return new Date(dateTime)
      .toLocaleString();
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor:"#ef3b5d",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Exam Results
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>

              <th>Exam</th>

              <th>Grade</th>

              <th>Course</th>

              <th>Timing</th>

              <th>Result</th>

              <th>Score</th>

            </tr>

          </thead>

          <tbody>

            {
              results.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center"
                  >
                    No Results Found
                  </td>

                </tr>

              ) : (

                results.map((result) => (

                  <tr key={result.id}>

                    {/* EXAM 

                    <td>
                      {
                        result.exam
                        ?.examName
                      }
                    </td>

                    {/* GRADE 

                    <td>
                      {
                        result.exam
                        ?.course
                        ?.grade
                        ?.gradeName
                      }
                    </td>

                    {/* COURSE 

                    <td>
                      {
                        result.exam
                        ?.course
                        ?.courseName
                      }
                    </td>

                    {/* TIMING 

                    <td>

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

                    </td>

                    {/* RESULT 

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

                    {/* SCORE 

                    <td>

                      {
                        result.score
                      }

                      /

                      {
                        result.totalMarks
                      }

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

export default StudentResults;*/

/*import axios from "axios";
import React, {
  useEffect,
  useState
} from "react";

function StudentResults() {

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  // FETCH RESULTS
  const fetchResults = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/student/results",

        {
          withCredentials: true
        }
      );

      console.log(
        "RESULTS = ",
        res.data
      );

      setResults(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // FORMAT DATE
  const formatDate = (dateTime) => {

    if (!dateTime) {

      return "";
    }

    return new Date(dateTime)
      .toLocaleString();
  };

  // VIEW RESULT
  const viewResult = (resultId) => {

    window.location.href =
      `/student/result-details/${resultId}`;
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor:"#ef3b5d",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Exam Results
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>

              <th>Exam</th>

              <th>Grade</th>

              <th>Course</th>

              <th>Timing</th>

              <th>Result</th>

              <th>Score</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              results.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center"
                  >
                    No Results Found
                  </td>

                </tr>

              ) : (

                results.map((result) => (

                  <tr key={result.id}>

                    {/* EXAM 

                    <td>
                      {
                        result.exam
                        ?.examName
                      }
                    </td>

                    {/* GRADE 

                    <td>
                      {
                        result.exam
                        ?.course
                        ?.grade
                        ?.gradeName
                      }
                    </td>

                    {/* COURSE 

                    <td>
                      {
                        result.exam
                        ?.course
                        ?.courseName
                      }
                    </td>

                    {/* TIMING 

                    <td>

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

                    </td>

                    {/* RESULT 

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

                    {/* SCORE 

                    <td>

                      {
                        result.score
                      }

                      /

                      {
                        result.totalMarks
                      }

                    </td>

                    {/* ACTION 

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          viewResult(result.id)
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

export default StudentResults;*/




/*import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useNavigate } from "react-router-dom";

function StudentResults() {

  const navigate = useNavigate();

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  const fetchResults = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/student/results",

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
      `/student/result-details/${id}`
    );
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor:"#ef3b5d",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Exam Results
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>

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
              results.map((result) => (

                <tr key={result.id}>

                  <td>
                    {
                      result.exam?.examName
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
                      className="btn btn-danger btn-sm"

                      onClick={() =>
                        viewResult(result.id)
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

export default StudentResults;*/



import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useNavigate } from "react-router-dom";

function StudentResults() {

  const navigate = useNavigate();

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  const fetchResults = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/student/results",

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
      `/student/result-details/${id}`
    );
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
              Exam Results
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
                        colSpan="6"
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
                            className="btn text-white btn-sm"

                            style={{
                              background:"#d63384",
                              border:"none"
                            }}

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

      </div>

    </div>

  );
}

export default StudentResults;

