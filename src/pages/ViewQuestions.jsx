/*import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ViewQuestions() {

  const { examId } = useParams();

  const [questions, setQuestions] =
    useState([]);

  useEffect(() => {

    fetchQuestions();

  }, []);

  // FETCH QUESTIONS
  const fetchQuestions = async () => {

    try {

      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );

      setQuestions(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // ADD QUESTIONS
  const addQuestions = () => {

    window.location.href =
      `/teacher/add-questions/${examId}`;
  };

  return (

    <div
      className="container mt-3"
      style={{
        maxWidth: "870px"
      }}
    >

      <div
        className="shadow p-3"
        style={{
          borderRadius: "20px",
          backgroundColor: "#f8f8f8"
        }}
      >

     

        <div
          style={{
            backgroundColor: "#ef3b5d",
            color: "white",
            padding: "8px",
            borderRadius: "12px",
            textAlign: "center",
            marginBottom: "25px"
          }}
        >

          <h3
            style={{
              margin: 0,
              fontWeight: "700"
            }}
          >
            Questions
          </h3>

        </div>

        {
          questions.length === 0 ? (

            <div className="text-center">

              <h4 className="mb-4">
                No Questions Added
              </h4>

              <button
                className="btn btn-danger"
                onClick={addQuestions}
              >
                Add Questions
              </button>

            </div>

          ) : (

            questions.map((q, index) => (

              <div
                key={q.id}
                className="mb-5"
              >

              

                <div
                  className="d-flex justify-content-between"
                >

                  <h4
                    style={{
                      color: "#ef3b5d",
                      fontWeight: "700",
                      fontSize: "20px"
                    }}
                  >
                    {index + 1}]
                    {" "}
                    {q.questionText}
                  </h4>

                  <h4
                    style={{
                      color: "#12344d",
                      fontWeight: "700",
                      fontSize: "18px"
                    }}
                  >
                    [{q.marks} Marks]
                  </h4>

                </div>

               

                <div className="row mt-2">

                  <div className="col-md-6">

                    <p>
                      1.{q.option1}
                    </p>

                    <p>
                      2.{q.option2}
                    </p>

                  </div>

                  <div className="col-md-6">

                    <p>
                      3.{q.option3}
                    </p>

                    <p>
                      4.{q.option4}
                    </p>

                  </div>

                </div>

             

                <h5
                  style={{
                    color: "green",
                    fontWeight: "700"
                  }}
                >
                  Correct Answer:
                  {" "}
                  {q.correctAnswer}
                </h5>

              </div>

            ))
          )
        }

      </div>

    </div>
  );
}

export default ViewQuestions;*/

import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function ViewQuestions() {

  const { examId } = useParams();

  const [questions, setQuestions] =
    useState([]);

  useEffect(() => {

    fetchQuestions();

  }, []);

  // FETCH QUESTIONS

  const fetchQuestions = async () => {

    try {

      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );

      setQuestions(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  // ADD QUESTIONS

  const addQuestions = () => {

    window.location.href =
      `/teacher/add-questions/${examId}`;
  };

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth: "1000px"
      }}
    >

      <div
        className="card shadow border-0 p-4"
        style={{
          borderRadius: "25px",
          background:
            "linear-gradient(to right,#ffffff,#fde2f3)"
        }}
      >

        {/* HEADER */}

        <h2
          className="text-center mb-4"
          style={{
            background: "#d63384",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "700"
          }}
        >
          Exam Questions
        </h2>

        {

          questions.length === 0

          ?

          (

            <div className="text-center">

              <h4 className="mb-4 text-muted">
                No Questions Added
              </h4>

              <button
                className="btn text-white"
                style={{
                  background: "#d63384"
                }}
                onClick={addQuestions}
              >
                Add Questions
              </button>

            </div>

          )

          :

          (

            questions.map((q, index) => (

              <div
                key={q.id}
                className="card shadow-sm border-0 p-4 mb-4"
                style={{
                  borderRadius: "20px"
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
                    {q.questionText}
                  </h4>

                  <h5
                    style={{
                      color: "#ff69b4",
                      fontWeight: "700"
                    }}
                  >
                    [{q.marks} Marks]
                  </h5>

                </div>

                {/* OPTIONS */}

                <div className="row mt-3">

                  <div className="col-md-6">

                    <p>
                      <strong>1.</strong>
                      {" "}
                      {q.option1}
                    </p>

                    <p>
                      <strong>2.</strong>
                      {" "}
                      {q.option2}
                    </p>

                  </div>

                  <div className="col-md-6">

                    <p>
                      <strong>3.</strong>
                      {" "}
                      {q.option3}
                    </p>

                    <p>
                      <strong>4.</strong>
                      {" "}
                      {q.option4}
                    </p>

                  </div>

                </div>

                {/* CORRECT ANSWER */}

                <div
                  className="mt-3"
                  style={{
                    background: "#ffe4f1",
                    padding: "12px",
                    borderRadius: "10px"
                  }}
                >

                  <h5
                    style={{
                      color: "#198754",
                      fontWeight: "700",
                      margin: 0
                    }}
                  >
                    Correct Answer:
                    {" "}
                    {q.correctAnswer}
                  </h5>

                </div>

              </div>

            ))

          )

        }

      </div>

    </div>

  );
}

export default ViewQuestions;