
/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function TeacherExamAnalytics() {

  const { examId } =
    useParams();

  const [analytics, setAnalytics] =
    useState(null);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/teacher/exam-analytics/${examId}`,

        {
          withCredentials:true
        }
      );

      setAnalytics(res.data);

    }

    catch(error) {

      console.log(error);
    }
  };

  if (!analytics) {

    return (

      <h2 className="text-center mt-5">
        Loading...
      </h2>
    );
  }

  return (

    <div className="container mt-5">

      <h2
        className="text-center mb-5"
        style={{
          color:"#198754",
          fontWeight:"700"
        }}
      >
        Exam Analytics
      </h2>

      <div className="row g-4">

   

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

            <h3 style={{ color:"#198754" }}>
              Total Students
            </h3>

            <h1>
              {
                analytics.totalStudents
              }
            </h1>

          </div>

        </div>

        

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

            <h3 style={{ color:"green" }}>
              Pass
            </h3>

            <h1>
              {
                analytics.passCount
              }
            </h1>

          </div>

        </div>

        

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

            <h3 style={{ color:"red" }}>
              Fail
            </h3>

            <h1>
              {
                analytics.failCount
              }
            </h1>

          </div>

        </div>

       

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

            <h3 style={{ color:"#0d6efd" }}>
              Average %
            </h3>

            <h1>

              {
                analytics
                .averagePercentage
                ?.toFixed(2)
              }

              %

            </h1>

          </div>

        </div>

      </div>

     

      {
        analytics.topper && (

          <div
            className="card shadow border-0 p-5 mt-5"
            style={{
              borderRadius:"20px"
            }}
          >

            <h2
              className="text-center mb-4"
              style={{
                color:"#198754"
              }}
            >
              🏆 Topper
            </h2>

            <div className="row">

              <div className="col-md-6">

                <h5>

                  Name:
                  {" "}

                  {
                    analytics.topper
                    .student
                    ?.firstName
                  }

                  {" "}

                  {
                    analytics.topper
                    .student
                    ?.lastName
                  }

                </h5>

                <h5>

                  Score:
                  {" "}

                  {
                    analytics.topper
                    .score
                  }

                  /

                  {
                    analytics.topper
                    .totalMarks
                  }

                </h5>

              </div>

              <div className="col-md-6">

                <h5>

                  Percentage:
                  {" "}

                  {
                    analytics.topper
                    .percentage
                    ?.toFixed(2)
                  }

                  %

                </h5>

                <h5
                  style={{
                    color:"green"
                  }}
                >

                  Result:
                  {" "}

                  {
                    analytics.topper
                    .resultStatus
                  }

                </h5>

              </div>

            </div>

          </div>
        )
      }

    </div>
  );
}

export default TeacherExamAnalytics;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);
function TeacherExamAnalytics() {

  const { examId } =
    useParams();

  const [analytics, setAnalytics] =
    useState(null);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/teacher/exam-analytics/${examId}`,

        {
          withCredentials:true
        }
      );

      setAnalytics(res.data);

    }

    catch(error) {

      console.log(error);
    }
  };

  if (!analytics) {

    return (

      <h2 className="text-center mt-5">
        Loading...
      </h2>
    );
  }

  const pieData = {
    labels: ["Pass", "Fail"],
    datasets: [
      {
        data: [
          analytics.passCount,
          analytics.failCount
        ],
        backgroundColor: [
          "#d63384",
          "#f8b4d9"
        ]
      }
    ]
  };
  const barData = {
    labels: ["Average %"],
    datasets: [
      {
        label: "Average Percentage",
        data: [
          analytics.averagePercentage
        ],
        backgroundColor: "#d63384"
      }
    ]
  };

  return (

    <div
  className="container mt-5"
  style={{
    background:"linear-gradient(to right,#fff,#fde2f3)",
    padding:"20px",
    borderRadius:"20px"
  }}
><h2
  className="text-center mb-5"
  style={{
    color:"#d63384",
    fontWeight:"700"
  }}
>
        Exam Analytics
      </h2>

      {/* CARDS */}

      <div className="row g-4">

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

<h3 style={{ color:"#d63384" }}>
              Total Students
            </h3>

            <h1>
              {analytics.totalStudents}
            </h1>

          </div>

        </div>

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

            <h3 style={{ color:"green" }}>
              Pass
            </h3>

            <h1>
              {analytics.passCount}
            </h1>

          </div>

        </div>

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

            <h3 style={{ color:"red" }}>
              Fail
            </h3>

            <h1>
              {analytics.failCount}
            </h1>

          </div>

        </div>

        <div className="col-md-3">

          <div
            className="card shadow border-0 p-4 text-center"
            style={{
              borderRadius:"20px"
            }}
          >

<h3 style={{ color:"#d63384" }}>
              Average %
            </h3>

            <h1>

              {
                analytics
                .averagePercentage
                ?.toFixed(2)
              }

              %

            </h1>

          </div>

        </div>

      </div>

      {/* TOPPER */}

      {
        analytics.topper && (

          <div
            className="card shadow border-0 p-5 mt-5"
            style={{
              borderRadius:"20px"
            }}
          >

<h2
  className="text-center mb-4"
  style={{
    color:"#d63384"
  }}
>
              🏆 Topper
            </h2>

            <div className="row">

              <div className="col-md-6">

                <h5>

                  Name:

                  {" "}

                  {
                    analytics.topper
                    .student
                    ?.firstName
                  }

                  {" "}

                  {
                    analytics.topper
                    .student
                    ?.lastName
                  }

                </h5>

                <h5>

                  Score:

                  {" "}

                  {
                    analytics.topper
                    .score
                  }

                  /

                  {
                    analytics.topper
                    .totalMarks
                  }

                </h5>

              </div>

              <div className="col-md-6">

                <h5>

                  Percentage:

                  {" "}

                  {
                    analytics.topper
                    .percentage
                    ?.toFixed(2)
                  }

                  %

                </h5>

                <h5
                  style={{
                    color:"green"
                  }}
                >

                  Result:

                  {" "}

                  {
                    analytics.topper
                    .resultStatus
                  }

                </h5>

              </div>

            </div>

          </div>
        )
      }

     {/* CHARTS */}

<div className="row mt-5">

{/* PIE CHART */}

<div className="col-md-6">

  <div
    className="card shadow border-0 p-4"
    style={{
      borderRadius:"20px"
    }}
  >

    <h3
      className="text-center mb-4"
  
        style={{
          color:"#d63384"
        }}
      
    >
      Pass vs Fail
    </h3>

    <div
      style={{
        height:"300px"
      }}
    >

      <Pie data={pieData} />

    </div>

  </div>

</div>

{/* BAR CHART */}

<div className="col-md-6">

  <div
    className="card shadow border-0 p-4"
    style={{
      borderRadius:"20px"
    }}
  >

    <h3
      className="text-center mb-4"
      style={{
        color:"#d63384"
      }}
    >
      Average Percentage
    </h3>

    <div
      style={{
        height:"300px"
      }}
    >

      <Bar data={barData} />

    </div>

  </div>

</div>

</div>

    </div>
  );
}

export default TeacherExamAnalytics;



