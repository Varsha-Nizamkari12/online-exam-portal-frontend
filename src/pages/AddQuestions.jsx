/*import axios from "axios";
import React, { useState } from "react";
import { useParams } from "react-router-dom";

function AddQuestions() {

  const { examId } = useParams();

  const [question, setQuestion] =
    useState({

      questionText: "",

      option1: "",

      option2: "",

      option3: "",

      option4: "",

      correctAnswer: "",

      marks: ""
    });

  const handleChange = (e) => {

    setQuestion({

      ...question,

      [e.target.name]: e.target.value
    });
  };

  const addQuestion = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        `http://localhost:8080/questions/${examId}`,

        question,

        {
          withCredentials: true
        }
      );

      alert("Question Added");

      setQuestion({

        questionText: "",

        option1: "",

        option2: "",

        option3: "",

        option4: "",

        correctAnswer: "",

        marks: ""
      });

    } catch (error) {

      console.log(error);

      alert("Failed");

    }
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor: "#ef3b5d",
            color: "white",
            padding: "10px",
            borderRadius: "10px"
          }}
        >
          Add Question
        </h2>

        <form onSubmit={addQuestion}>

          <input
            type="text"
            name="questionText"
            placeholder="Enter Question"
            className="form-control mb-3"
            value={question.questionText}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option1"
            placeholder="Option 1"
            className="form-control mb-3"
            value={question.option1}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option2"
            placeholder="Option 2"
            className="form-control mb-3"
            value={question.option2}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option3"
            placeholder="Option 3"
            className="form-control mb-3"
            value={question.option3}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="option4"
            placeholder="Option 4"
            className="form-control mb-3"
            value={question.option4}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="correctAnswer"
            placeholder="Correct Answer"
            className="form-control mb-3"
            value={question.correctAnswer}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="marks"
            placeholder="Marks"
            className="form-control mb-3"
            value={question.marks}
            onChange={handleChange}
            required
          />

          <button
            className="btn btn-danger w-100"
          >
            Add Question
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddQuestions;*/



/*import axios from "axios";

import React, {
  useState
} from "react";

import { useParams } from "react-router-dom";

function AddQuestions() {

  const { examId } =
    useParams();

  const emptyQuestion = {

    questionText: "",

    option1: "",

    option2: "",

    option3: "",

    option4: "",

    correctAnswer: "",

    marks: ""
  };

  const [questions, setQuestions] =
    useState([emptyQuestion]);

  // HANDLE CHANGE

  const handleChange = (

    index,

    e

  ) => {

    const values = [...questions];

    values[index][e.target.name] =
      e.target.value;

    setQuestions(values);
  };

  // ADD MORE QUESTION

  const addMoreQuestion = () => {

    setQuestions([

      ...questions,

      emptyQuestion
    ]);
  };

  // REMOVE QUESTION

  const removeQuestion = (index) => {

    const values = [...questions];

    values.splice(index, 1);

    setQuestions(values);
  };

  // SAVE ALL QUESTIONS

  const saveQuestions = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        `http://localhost:8080/questions/bulk/${examId}`,

        questions,

        {
          withCredentials:true
        }
      );

      alert(
        "All Questions Added Successfully"
      );

      setQuestions([
        emptyQuestion
      ]);

    }

    catch(error) {

      console.log(error);

      alert(
        "Failed To Add Questions"
      );
    }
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
          Add Multiple Questions
        </h2>

        <form onSubmit={saveQuestions}>

          {
            questions.map((question,index) => (

              <div
                key={index}
                className="border rounded p-4 mb-4"
              >

                <div
                  className="d-flex justify-content-between align-items-center mb-3"
                >

                  <h4
                    style={{
                      color:"#ef3b5d"
                    }}
                  >
                    Question {index + 1}
                  </h4>

                  {
                    questions.length > 1 && (

                      <button
                        type="button"
                        className="btn btn-danger btn-sm"

                        onClick={() =>
                          removeQuestion(index)
                        }
                      >
                        Remove
                      </button>
                    )
                  }

                </div>

                <input
                  type="text"
                  name="questionText"
                  placeholder="Enter Question"
                  className="form-control mb-3"
                  value={question.questionText}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

                <input
                  type="text"
                  name="option1"
                  placeholder="Option 1"
                  className="form-control mb-3"
                  value={question.option1}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

                <input
                  type="text"
                  name="option2"
                  placeholder="Option 2"
                  className="form-control mb-3"
                  value={question.option2}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

                <input
                  type="text"
                  name="option3"
                  placeholder="Option 3"
                  className="form-control mb-3"
                  value={question.option3}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

                <input
                  type="text"
                  name="option4"
                  placeholder="Option 4"
                  className="form-control mb-3"
                  value={question.option4}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

                <input
                  type="text"
                  name="correctAnswer"
                  placeholder="Correct Answer"
                  className="form-control mb-3"
                  value={question.correctAnswer}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

                <input
                  type="number"
                  name="marks"
                  placeholder="Marks"
                  className="form-control mb-3"
                  value={question.marks}
                  onChange={(e) =>
                    handleChange(index,e)
                  }
                  required
                />

              </div>
            ))
          }

        

          <div className="d-flex gap-3">

            <button
              type="button"
              className="btn btn-primary"

              onClick={addMoreQuestion}
            >
              + Add More
            </button>

            <button
              className="btn btn-danger flex-grow-1"
            >
              Save All Questions
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddQuestions;*/


import axios from "axios";
import React, { useState } from "react";
import { useParams } from "react-router-dom";

function AddQuestions() {

  const { examId } = useParams();

  const emptyQuestion = {
    questionText: "",
    option1: "",
    option2: "",
    option3: "",
    option4: "",
    correctAnswer: "",
    marks: ""
  };

  const [questions, setQuestions] =
    useState([emptyQuestion]);

  const handleChange = (
    index,
    e
  ) => {

    const values = [...questions];

    values[index][e.target.name] =
      e.target.value;

    setQuestions(values);
  };

  const addMoreQuestion = () => {

    setQuestions([
      ...questions,
      {
        questionText: "",
        option1: "",
        option2: "",
        option3: "",
        option4: "",
        correctAnswer: "",
        marks: ""
      }
    ]);
  };

  const removeQuestion = (index) => {

    const values = [...questions];

    values.splice(index, 1);

    setQuestions(values);
  };

  const saveQuestions = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        `http://localhost:8080/questions/bulk/${examId}`,
        questions,
        {
          withCredentials: true
        }
      );

      alert(
        "All Questions Added Successfully"
      );

      setQuestions([
        emptyQuestion
      ]);

    }

    catch (error) {

      console.log(error);

      alert(
        "Failed To Add Questions"
      );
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
            borderRadius: "20px",
            background: "#fff"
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
              Add Multiple Questions
            </h2>

          </div>

          <form onSubmit={saveQuestions}>

            {
              questions.map((question, index) => (

                <div
                  key={index}
                  className="border rounded p-4 mb-4 shadow-sm"
                  style={{
                    borderColor: "#fde2f3"
                  }}
                >

                  <div
                    className="d-flex justify-content-between align-items-center mb-3"
                  >

                    <h4
                      className="fw-bold"
                      style={{
                        color: "#d63384"
                      }}
                    >
                      Question {index + 1}
                    </h4>

                    {
                      questions.length > 1 && (

                        <button
                          type="button"
                          className="btn btn-sm text-white"
                          style={{
                            background: "#d63384"
                          }}
                          onClick={() =>
                            removeQuestion(index)
                          }
                        >
                          Remove
                        </button>

                      )
                    }

                  </div>

                  <input
                    type="text"
                    name="questionText"
                    placeholder="Enter Question"
                    className="form-control mb-3"
                    value={question.questionText}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                  <input
                    type="text"
                    name="option1"
                    placeholder="Option 1"
                    className="form-control mb-3"
                    value={question.option1}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                  <input
                    type="text"
                    name="option2"
                    placeholder="Option 2"
                    className="form-control mb-3"
                    value={question.option2}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                  <input
                    type="text"
                    name="option3"
                    placeholder="Option 3"
                    className="form-control mb-3"
                    value={question.option3}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                  <input
                    type="text"
                    name="option4"
                    placeholder="Option 4"
                    className="form-control mb-3"
                    value={question.option4}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                  <input
                    type="text"
                    name="correctAnswer"
                    placeholder="Correct Answer"
                    className="form-control mb-3"
                    value={question.correctAnswer}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                  <input
                    type="number"
                    name="marks"
                    placeholder="Marks"
                    className="form-control"
                    value={question.marks}
                    onChange={(e) =>
                      handleChange(index, e)
                    }
                    required
                  />

                </div>

              ))
            }

            <div className="d-flex gap-3">

              <button
                type="button"
                className="btn text-white"
                style={{
                  background: "#d63384",
                  borderRadius: "10px"
                }}
                onClick={addMoreQuestion}
              >
                + Add More
              </button>

              <button
                type="submit"
                className="btn text-white flex-grow-1"
                style={{
                  background: "#d63384",
                  borderRadius: "10px"
                }}
              >
                Save All Questions
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddQuestions;

