
/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function Leaderboard() {

  const { examId } =
    useParams();

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchLeaderboard();

  }, []);

  const fetchLeaderboard = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/leaderboard/${examId}`,

        {
          withCredentials:true
        }
      );

      setResults(res.data);

    }

    catch(error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            background:"#ef3b5d",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          🏆 Leaderboard
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>

              <th>Rank</th>

              <th>Student</th>

              <th>Score</th>

              <th>Percentage</th>

              <th>Result</th>

            </tr>

          </thead>

          <tbody>

            {
              results.map((result,index) => (

                <tr key={result.id}>

                  <td>

                    {
                      index === 0
                      ?
                      "🥇"
                      :
                      index === 1
                      ?
                      "🥈"
                      :
                      index === 2
                      ?
                      "🥉"
                      :
                      index + 1
                    }

                  </td>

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
                      result.score
                    }

                    /

                    {
                      result.totalMarks
                    }

                  </td>

                  <td>

                    {
                      result.percentage
                      ?.toFixed(2)
                    }

                    %

                  </td>

                  <td>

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
                        result.resultStatus
                      }

                    </span>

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

export default Leaderboard;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function Leaderboard() {

  const { examId } =
    useParams();

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    fetchLeaderboard();

  }, []);

  const fetchLeaderboard = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/leaderboard/${examId}`,

        {
          withCredentials: true
        }
      );

      setResults(res.data);

    }

    catch(error) {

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

            <h2 className="fw-bold m-0">
              🏆 Leaderboard
            </h2>

          </div>

          <div className="table-responsive">

            <table
              className="table table-bordered text-center align-middle"
            >

              <thead
                style={{
                  background: "#d63384",
                  color: "white"
                }}
              >

                <tr>

                  <th>Rank</th>

                  <th>Student</th>

                  <th>Score</th>

                  <th>Percentage</th>

                  <th>Result</th>

                </tr>

              </thead>

              <tbody>

                {
                  results.length === 0
                  ?

                  (
                    <tr>

                      <td
                        colSpan="5"
                        className="fw-bold"
                      >
                        No Results Found
                      </td>

                    </tr>
                  )

                  :

                  (

                    results.map((result,index) => (

                      <tr key={result.id}>

                        <td>

                          {
                            index === 0
                            ?
                            "🥇"

                            :

                            index === 1
                            ?
                            "🥈"

                            :

                            index === 2
                            ?
                            "🥉"

                            :

                            index + 1
                          }

                        </td>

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
                            result.score
                          }

                          /

                          {
                            result.totalMarks
                          }

                        </td>

                        <td>

                          {
                            result.percentage
                            ?.toFixed(2)
                          }

                          %

                        </td>

                        <td>

                          <span
                            style={{
                              color:
                              result.resultStatus
                              === "Pass"
                              ?
                              "green"
                              :
                              "red",

                              fontWeight: "700"
                            }}
                          >

                            {
                              result.resultStatus
                            }

                          </span>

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

export default Leaderboard;

