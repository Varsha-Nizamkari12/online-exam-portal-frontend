
/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function StudentResultQuestions() {

  const { examId } = useParams();

  const [answers, setAnswers] =
    useState([]);

  useEffect(() => {

    fetchAnswers();

  }, []);

  const fetchAnswers = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/result-answers/${examId}`,

        {
          withCredentials: true
        }
      );

      setAnswers(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="container mt-4">

      <div className="card shadow p-4">

        <h3
          className="text-center mb-4"
          style={{
            background:"#ef3b5d",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Questions
        </h3>

        {
          answers.map((item, index) => (

            <div
              key={item.id}
              className="mb-5"
            >

             

              <div
                className="d-flex justify-content-between"
              >

                <h4
                  style={{
                    color:"#ef3b5d",
                    fontWeight:"700"
                  }}
                >
                  {index + 1}]
                  {" "}
                  {
                    item.question
                    ?.questionText
                  }
                </h4>

                <h4
                  style={{
                    color:"#0d6efd"
                  }}
                >
                  [
                  {
                    item.question
                    ?.marks
                  }
                  {" "}Marks]
                </h4>

              </div>

            

              <div className="row">

                <div className="col-md-6">

                  <p>
                    1.
                    {
                      item.question
                      ?.option1
                    }
                  </p>

                  <p>
                    2.
                    {
                      item.question
                      ?.option2
                    }
                  </p>

                </div>

                <div className="col-md-6">

                  <p>
                    3.
                    {
                      item.question
                      ?.option3
                    }
                  </p>

                  <p>
                    4.
                    {
                      item.question
                      ?.option4
                    }
                  </p>

                </div>

              </div>

           

              <div className="row mt-2">

                <div className="col-md-6">

                  <h5
                    style={{
                      color:"green"
                    }}
                  >
                    Correct Answer:
                    {" "}
                    {
                      item.question
                      ?.correctAnswer
                    }
                  </h5>

                </div>

                <div className="col-md-6">

                  <h5
                    style={{
                      color:
                      item.correct
                      ?
                      "green"
                      :
                      "red"
                    }}
                  >
                    Student Answer:
                    {" "}
                    {
                      item.selectedAnswer
                    }
                  </h5>

                </div>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default StudentResultQuestions;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function StudentResultQuestions() {

  const { examId } = useParams();

  const [answers, setAnswers] =
    useState([]);

  useEffect(() => {

    fetchAnswers();

  }, []);

  const fetchAnswers = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/result-answers/${examId}`,

        {
          withCredentials: true
        }
      );

      setAnswers(res.data);

    }

    catch (error) {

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
              Questions Review
            </h3>

          </div>

          {
            answers.map((item, index) => (

              <div
                key={item.id}
                className="mb-5 p-4"
                style={{
                  background: "#fff5fa",
                  borderRadius: "15px",
                  border: "1px solid #f8c8dc"
                }}
              >

                {/* QUESTION */}

                <div
                  className="d-flex justify-content-between flex-wrap"
                >

                  <h4
                    style={{
                      color: "#d63384",
                      fontWeight: "700"
                    }}
                  >
                    {index + 1}.
                    {" "}
                    {
                      item.question
                      ?.questionText
                    }
                  </h4>

                  <h5
                    style={{
                      color: "#d63384",
                      fontWeight: "600"
                    }}
                  >
                    [
                    {
                      item.question
                      ?.marks
                    }
                    {" "}Marks]
                  </h5>

                </div>

                {/* OPTIONS */}

                <div className="row mt-3">

                  <div className="col-md-6">

                    <p>
                      <strong>1.</strong>
                      {" "}
                      {
                        item.question
                        ?.option1
                      }
                    </p>

                    <p>
                      <strong>2.</strong>
                      {" "}
                      {
                        item.question
                        ?.option2
                      }
                    </p>

                  </div>

                  <div className="col-md-6">

                    <p>
                      <strong>3.</strong>
                      {" "}
                      {
                        item.question
                        ?.option3
                      }
                    </p>

                    <p>
                      <strong>4.</strong>
                      {" "}
                      {
                        item.question
                        ?.option4
                      }
                    </p>

                  </div>

                </div>

                {/* ANSWERS */}

                <div className="row mt-4">

                  <div className="col-md-6">

                    <h5
                      style={{
                        color: "green",
                        fontWeight: "600"
                      }}
                    >
                      Correct Answer:
                      {" "}
                      {
                        item.question
                        ?.correctAnswer
                      }
                    </h5>

                  </div>

                  <div className="col-md-6">

                    <h5
                      style={{
                        color:
                          item.correct
                            ? "green"
                            : "red",
                        fontWeight: "600"
                      }}
                    >
                      Student Answer:
                      {" "}
                      {
                        item.selectedAnswer
                      }
                    </h5>

                  </div>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>

  );
}

export default StudentResultQuestions;

