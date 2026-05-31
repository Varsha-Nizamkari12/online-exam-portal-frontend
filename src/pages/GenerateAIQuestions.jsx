/*
import axios from "axios";

import React, {
    useState
} from "react";

function GenerateAIQuestions() {

  const [topic, setTopic] =
    useState("");

  const [count, setCount] =
    useState(5);

  const [questions, setQuestions] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const generateQuestions = async () => {

    try {

      setLoading(true);

      const res = await axios.post(

        "http://localhost:8080/ai/generate",

        {
          topic,
          count
        }
      );

      setQuestions(res.data);

      setLoading(false);

    }

    catch(error) {

      console.log(error);

      setLoading(false);
    }
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            background:"#198754",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          AI Question Generator
        </h2>

        <input
          type="text"
          placeholder="Enter Topic"
          className="form-control mb-3"

          value={topic}

          onChange={(e) =>
            setTopic(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="No of Questions"
          className="form-control mb-3"

          value={count}

          onChange={(e) =>
            setCount(e.target.value)
          }
        />

        <button
          className="btn btn-success w-100"

          onClick={generateQuestions}
        >

          {
            loading
            ?
            "Generating..."
            :
            "Generate Questions"
          }

        </button>

        {/* QUESTIONS 

        {
          questions.length > 0 && (

            <div className="mt-5">

              <h3 className="mb-4">
                Generated Questions
              </h3>

              {
                questions.map((q,index) => (

                  <div
                    key={index}
                    className="border rounded p-3 mb-4"
                  >

                    <h5>
                      {index + 1}.
                      {" "}
                      {q.question}
                    </h5>

                    <p>A. {q.option1}</p>

                    <p>B. {q.option2}</p>

                    <p>C. {q.option3}</p>

                    <p>D. {q.option4}</p>

                    <h6
                      style={{
                        color:"green"
                      }}
                    >
                      Correct:
                      {" "}
                      {q.answer}
                    </h6>

                  </div>
                ))
              }

            </div>
          )
        }

      </div>

    </div>
  );
}

export default GenerateAIQuestions;*/


/*import axios from "axios";

import React, {
    useState
} from "react";

function GenerateAIQuestions() {

  const [topic, setTopic] =
    useState("");

  const [count, setCount] =
    useState(5);

  const [questions, setQuestions] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  // GENERATE QUESTIONS

  const generateQuestions = async () => {

    try {

      setLoading(true);

      const res = await axios.post(

        "http://localhost:8080/ai/generate",

        {
          topic,
          count
        }
      );

      console.log(
        "AI RESPONSE = ",
        res.data
      );

      // EXTRACT GEMINI TEXT

      const text =

        res.data
        .candidates[0]
        .content.parts[0]
        .text;

      // REMOVE ```json

      const cleanText =

        text
        .replace("```json", "")
        .replace("```", "");

      // CONVERT STRING TO JSON

      setQuestions(

        JSON.parse(cleanText)
      );

      setLoading(false);

    }

    catch(error) {

      console.log(error);

      alert(
        "AI Generation Failed"
      );

      setLoading(false);
    }
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            background:"#198754",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          AI Question Generator
        </h2>

       

        <input
          type="text"
          placeholder="Enter Topic"
          className="form-control mb-3"

          value={topic}

          onChange={(e) =>
            setTopic(e.target.value)
          }
        />


        <input
          type="number"
          placeholder="No of Questions"
          className="form-control mb-3"

          value={count}

          onChange={(e) =>
            setCount(e.target.value)
          }
        />


        <button
          className="btn btn-success w-100"

          onClick={generateQuestions}
        >

          {
            loading
            ?
            "Generating..."
            :
            "Generate Questions"
          }

        </button>



        {
          questions.length > 0 && (

            <div className="mt-5">

              <h3 className="mb-4">

                Generated Questions

              </h3>

              {
                questions.map((q,index) => (

                  <div
                    key={index}
                    className="border rounded p-4 mb-4"
                  >

                    <h5
                      style={{
                        color:"#198754",
                        fontWeight:"700"
                      }}
                    >

                      {index + 1}.
                      {" "}
                      {q.question}

                    </h5>

                    <p>
                      A.
                      {" "}
                      {q.option1}
                    </p>

                    <p>
                      B.
                      {" "}
                      {q.option2}
                    </p>

                    <p>
                      C.
                      {" "}
                      {q.option3}
                    </p>

                    <p>
                      D.
                      {" "}
                      {q.option4}
                    </p>

                    <h6
                      style={{
                        color:"green"
                      }}
                    >

                      Correct Answer:
                      {" "}
                      {q.answer}

                    </h6>

                  </div>
                ))
              }

            </div>
          )
        }

      </div>

    </div>
  );
}

export default GenerateAIQuestions;*/


import axios from "axios";
import React, {
  useState
} from "react";

function GenerateAIQuestions() {

  const [topic, setTopic] =
    useState("");

  const [count, setCount] =
    useState(5);

  const [questions, setQuestions] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const generateQuestions = async () => {

    try {

      setLoading(true);

      const res = await axios.post(

        "http://localhost:8080/ai/generate",

        {
          topic,
          count
        }
      );

      const text =

        res.data
        .candidates[0]
        .content.parts[0]
        .text;

      const cleanText =

        text
        .replace("```json", "")
        .replace("```", "");

      setQuestions(
        JSON.parse(cleanText)
      );

      setLoading(false);

    }

    catch(error) {

      console.log(error);

      alert(
        "AI Generation Failed"
      );

      setLoading(false);
    }
  };

  return (

    <div
      className="container-fluid py-5"
      style={{
        minHeight:"100vh",
        background:
        "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >

      <div className="container">

        <div
          className="card shadow-lg border-0 p-4"
          style={{
            borderRadius:"20px"
          }}
        >

          <div
            className="text-center text-white py-3 mb-4"
            style={{
              background:"#d63384",
              borderRadius:"12px"
            }}
          >

            <h2 className="fw-bold m-0">
              AI Question Generator
            </h2>

          </div>

          <input
            type="text"
            placeholder="Enter Topic"
            className="form-control mb-3"
            value={topic}
            onChange={(e) =>
              setTopic(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="No of Questions"
            className="form-control mb-4"
            value={count}
            onChange={(e) =>
              setCount(e.target.value)
            }
          />

          <button
            className="btn text-white fw-bold w-100"

            style={{
              background:"#d63384",
              borderRadius:"10px"
            }}

            onClick={generateQuestions}
          >

            {
              loading
              ?
              "Generating..."
              :
              "Generate Questions"
            }

          </button>

          {
            questions.length > 0 && (

              <div className="mt-5">

                <h3
                  className="mb-4 fw-bold"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Generated Questions
                </h3>

                {
                  questions.map((q,index) => (

                    <div
                      key={index}
                      className="card border-0 shadow-sm p-4 mb-4"
                      style={{
                        borderRadius:"15px"
                      }}
                    >

                      <h5
                        style={{
                          color:"#d63384",
                          fontWeight:"700"
                        }}
                      >

                        {index + 1}.
                        {" "}
                        {q.question}

                      </h5>

                      <p>
                        <strong>A.</strong>
                        {" "}
                        {q.option1}
                      </p>

                      <p>
                        <strong>B.</strong>
                        {" "}
                        {q.option2}
                      </p>

                      <p>
                        <strong>C.</strong>
                        {" "}
                        {q.option3}
                      </p>

                      <p>
                        <strong>D.</strong>
                        {" "}
                        {q.option4}
                      </p>

                      <h6
                        style={{
                          color:"green",
                          fontWeight:"700"
                        }}
                      >

                        Correct Answer:
                        {" "}
                        {q.answer}

                      </h6>

                    </div>

                  ))
                }

              </div>

            )
          }

        </div>

      </div>

    </div>
  );
}

export default GenerateAIQuestions;



