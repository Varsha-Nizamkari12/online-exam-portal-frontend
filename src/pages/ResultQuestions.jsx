/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function ResultQuestions() {

  const { examId } = useParams();

  const [answers, setAnswers] =
    useState([]);

  useEffect(() => {

    fetchAnswers();

  }, []);

  // FETCH ANSWERS
  const fetchAnswers = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/student/result-answers/${examId}`,

        {
          withCredentials:true
        }
      );

      setAnswers(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth:"1350px"
      }}
    >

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
          Questions
        </h2>

        {
          answers.map((answer,index) => (

            <div
              key={answer.id}
              className="mb-5"
            >

              <div
                className="d-flex justify-content-between"
              >

                <h3
                  style={{
                    color:"#ef3b5d",
                    fontWeight:"700"
                  }}
                >

                  {index+1}]

                  {" "}

                  {
                    answer.question
                    ?.questionText
                  }

                </h3>

                <h3
                  style={{
                    color:"#083344",
                    fontWeight:"700"
                  }}
                >

                  [

                  {
                    answer.question
                    ?.marks
                  }

                  {" "}Marks]

                </h3>

              </div>
             

              <div className="row mt-3">

                <div className="col-md-6">

                  <h5>
                    1.
                    {
                      answer.question
                      ?.option1
                    }
                  </h5>

                  <h5>
                    2.
                    {
                      answer.question
                      ?.option2
                    }
                  </h5>

                </div>

                <div className="col-md-6">

                  <h5>
                    3.
                    {
                      answer.question
                      ?.option3
                    }
                  </h5>

                  <h5>
                    4.
                    {
                      answer.question
                      ?.option4
                    }
                  </h5>

                </div>

              </div>

          

              <div className="row mt-3">

                <div className="col-md-6">

                  <h4
                    style={{
                      color:"green",
                      fontWeight:"700"
                    }}
                  >

                    Correct Answer:
                    {" "}

                    {
                      answer.question
                      ?.correctAnswer
                    }

                  </h4>

                </div>

                <div className="col-md-6">

                  <h4
                    style={{
                      color:"#083344",
                      fontWeight:"700"
                    }}
                  >

                    Student Answer:
                    {" "}

                    {
                      answer.selectedAnswer
                    }

                  </h4>

                </div>

              </div>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default ResultQuestions;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function ResultQuestions() {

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
          className="card shadow-lg border-0"
          style={{
            borderRadius: "20px"
          }}
        >

          {/* HEADER */}

          <div
            className="text-center text-white py-3"
            style={{
              background: "#d63384",
              borderTopLeftRadius: "20px",
              borderTopRightRadius: "20px"
            }}
          >

            <h2 className="fw-bold m-0">
              Questions Review
            </h2>

          </div>

          <div className="p-4">

            {
              answers.length === 0
              ?

              (
                <h4 className="text-center">
                  No Questions Found
                </h4>
              )

              :

              (

                answers.map((answer,index) => (

                  <div
                    key={answer.id}
                    className="mb-5 p-4 border rounded bg-white"
                  >

                    <div
                      className="d-flex justify-content-between flex-wrap"
                    >

                      <h4
                        style={{
                          color:"#d63384",
                          fontWeight:"700"
                        }}
                      >

                        {index + 1}.

                        {" "}

                        {
                          answer.question
                          ?.questionText
                        }

                      </h4>

                      <h5
                        style={{
                          color:"#d63384",
                          fontWeight:"700"
                        }}
                      >

                        [
                        {
                          answer.question
                          ?.marks
                        }
                        {" "}Marks]

                      </h5>

                    </div>

                    {/* OPTIONS */}

                    <div className="row mt-4">

                      <div className="col-md-6">

                        <p>
                          <strong>1.</strong>
                          {" "}
                          {
                            answer.question
                            ?.option1
                          }
                        </p>

                        <p>
                          <strong>2.</strong>
                          {" "}
                          {
                            answer.question
                            ?.option2
                          }
                        </p>

                      </div>

                      <div className="col-md-6">

                        <p>
                          <strong>3.</strong>
                          {" "}
                          {
                            answer.question
                            ?.option3
                          }
                        </p>

                        <p>
                          <strong>4.</strong>
                          {" "}
                          {
                            answer.question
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
                            color:"green",
                            fontWeight:"700"
                          }}
                        >

                          Correct Answer:

                          {" "}

                          {
                            answer.question
                            ?.correctAnswer
                          }

                        </h5>

                      </div>

                      <div className="col-md-6">

                        <h5
                          style={{
                            color:
                            answer.correct
                            ?
                            "green"
                            :
                            "red",

                            fontWeight:"700"
                          }}
                        >

                          Student Answer:

                          {" "}

                          {
                            answer.selectedAnswer
                          }

                        </h5>

                      </div>

                    </div>

                  </div>

                ))
              )
            }

          </div>

        </div>

      </div>

    </div>

  );
}

export default ResultQuestions;