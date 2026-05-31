/*import axios from "axios";
import React, {
    useEffect,
    useState
} from "react";

import { useParams } from "react-router-dom";

function StartExam() {

  const { examId } = useParams();

  const [questions, setQuestions] =
    useState([]);

  const [answers, setAnswers] =
    useState({});

  const [timeLeft, setTimeLeft] =
    useState(1800);

  // FETCH QUESTIONS
  useEffect(() => {

    fetchQuestions();

  }, []);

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

  // TIMER
  useEffect(() => {

    if (timeLeft <= 0) {

      submitExam();

      return;
    }

    const timer =
      setInterval(() => {

        setTimeLeft(
          prev => prev - 1
        );

      }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft]);

  // FORMAT TIMER
  const formatTime = (seconds) => {

    const mins =
      Math.floor(seconds / 60);

    const secs =
      seconds % 60;

    return `${mins}:${
      secs < 10 ? "0" : ""
    }${secs}`;
  };

  // HANDLE OPTION CHANGE
  const handleOptionChange = (
    questionId,
    selectedOption
  ) => {

    setAnswers(prev => ({

      ...prev,

      [questionId]: selectedOption

    }));
  };

  // SUBMIT EXAM
  const submitExam = async () => {

    try {

      // VALIDATION
      if (
        Object.keys(answers).length === 0
      ) {

        alert(
          "Please answer at least one question"
        );

        return;
      }

      console.log(
        "SUBMITTED ANSWERS = ",
        answers
      );

      const payload = {

        examId: Number(examId),

        answers: answers
      };

      console.log(
        "PAYLOAD = ",
        payload
      );

      const res = await axios.post(

        "http://localhost:8080/student/submit-exam",

        payload,

        {
          withCredentials: true
        }
      );

      alert(

        `Exam Submitted Successfully

Score: ${res.data.score}

Percentage: ${res.data.percentage.toFixed(2)}%

Result: ${res.data.resultStatus}`
      );

      window.location.href =
        "/student/results";

    } catch (error) {

      console.log(
        "SUBMIT ERROR = ",
        error
      );

      alert(
        "Failed To Submit Exam"
      );
    }
  };

  return (

    <div className="container mt-4">

      {/* HEADER 

      <div
        className="d-flex justify-content-between align-items-center mb-4"
      >

        <h2
          style={{
            color:"#0d6efd",
            fontWeight:"700"
          }}
        >
          Online Exam
        </h2>

        {/* TIMER 

        <div
          className="btn btn-danger"
          style={{
            fontSize:"20px",
            fontWeight:"700"
          }}
        >
          ⏳ {formatTime(timeLeft)}
        </div>

      </div>

      {/* NO QUESTIONS 

      {
        questions.length === 0 && (

          <h3 className="text-center">

            No Questions Found

          </h3>
        )
      }

      {/* QUESTIONS 

      {
        questions.map((q, index) => (

          <div
            key={q.id}
            className="card shadow p-4 mb-4"
          >

            {/* QUESTION 

            <div
              className="d-flex justify-content-between"
            >

              <h4
                style={{
                  color:"#ef3b5d"
                }}
              >
                {index + 1}.
                {" "}
                {q.questionText}
              </h4>

              <h5
                style={{
                  color:"#0d6efd"
                }}
              >
                [{q.marks} Marks]
              </h5>

            </div>

            {/* OPTIONS 

            <div className="mt-3">

              {/* OPTION 1 

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"
                  name={`question-${q.id}`}
                  checked={
                    answers[q.id] === q.option1
                  }
                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option1
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option1}
                </label>

              </div>

              {/* OPTION 2 

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"
                  name={`question-${q.id}`}
                  checked={
                    answers[q.id] === q.option2
                  }
                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option2
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option2}
                </label>

              </div>

              {/* OPTION 3 

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"
                  name={`question-${q.id}`}
                  checked={
                    answers[q.id] === q.option3
                  }
                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option3
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option3}
                </label>

              </div>

              {/* OPTION 4 

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"
                  name={`question-${q.id}`}
                  checked={
                    answers[q.id] === q.option4
                  }
                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option4
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option4}
                </label>

              </div>

            </div>

          </div>
        ))
      }

      {/* SUBMIT 

      {
        questions.length > 0 && (

          <div className="text-center mb-5">

            <button
              className="btn btn-success btn-lg"
              onClick={submitExam}
            >
              Submit Exam
            </button>

          </div>
        )
      }

    </div>
  );
}

export default StartExam;*/


/*import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import { useParams } from "react-router-dom";

function StartExam() {

  const { examId } = useParams();

  const [questions, setQuestions] =
    useState([]);

  const [answers, setAnswers] =
    useState({});

  const [timeLeft, setTimeLeft] =
    useState(1800);

  const [submitting, setSubmitting] =
    useState(false);

  // FETCH QUESTIONS
  useEffect(() => {

    fetchQuestions();

  }, []);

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

  // TIMER
  useEffect(() => {

    if (timeLeft <= 0) {

      submitExam();

      return;
    }

    const timer =
      setInterval(() => {

        setTimeLeft(
          prev => prev - 1
        );

      }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft]);

  // FORMAT TIMER
  const formatTime = (seconds) => {

    const mins =
      Math.floor(seconds / 60);

    const secs =
      seconds % 60;

    return `${mins}:${
      secs < 10 ? "0" : ""
    }${secs}`;
  };

  // HANDLE OPTION CHANGE
  const handleOptionChange = (

    questionId,

    selectedOption

  ) => {

    setAnswers(prev => ({

      ...prev,

      [questionId]: selectedOption

    }));
  };

  // SUBMIT EXAM
  const submitExam = async () => {

    // PREVENT MULTIPLE SUBMITS
    if (submitting) {

      return;
    }

    try {

      setSubmitting(true);

      // VALIDATION
      if (
        Object.keys(answers).length === 0
      ) {

        alert(
          "Please answer at least one question"
        );

        setSubmitting(false);

        return;
      }

      console.log(
        "SUBMITTED ANSWERS = ",
        answers
      );

      const payload = {

        examId: Number(examId),

        answers: answers
      };

      console.log(
        "PAYLOAD = ",
        payload
      );

      const res = await axios.post(

        "http://localhost:8080/student/submit-exam",

        payload,

        {
          withCredentials: true
        }
      );

      alert(

        `Exam Submitted Successfully

Score: ${res.data.score}

Percentage: ${res.data.percentage.toFixed(2)}%

Result: ${res.data.resultStatus}`
      );

      setSubmitting(false);

      window.location.href =
        "/student/results";
    }

    catch (error) {

      console.log(
        "SUBMIT ERROR = ",
        error
      );

      setSubmitting(false);

      alert(
        "Failed To Submit Exam"
      );
    }
  };

  return (

    <div className="container mt-4">

      

      <div
        className="d-flex justify-content-between align-items-center mb-4"
      >

        <h2
          style={{
            color:"#0d6efd",
            fontWeight:"700"
          }}
        >
          Online Exam
        </h2>

       

        <div
          className="btn btn-danger"
          style={{
            fontSize:"20px",
            fontWeight:"700"
          }}
        >
          ⏳ {formatTime(timeLeft)}
        </div>

      </div>

     

      {
        questions.length === 0 && (

          <h3 className="text-center">

            No Questions Found

          </h3>
        )
      }

      {

      {
        questions.map((q, index) => (

          <div
            key={q.id}
            className="card shadow p-4 mb-4"
          >

           

            <div
              className="d-flex justify-content-between"
            >

              <h4
                style={{
                  color:"#ef3b5d"
                }}
              >
                {index + 1}.
                {" "}
                {q.questionText}
              </h4>

              <h5
                style={{
                  color:"#0d6efd"
                }}
              >
                [{q.marks} Marks]
              </h5>

            </div>

          

            <div className="mt-3">

             

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"

                  name={`question-${q.id}`}

                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option1
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option1}
                </label>

              </div>

             

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"

                  name={`question-${q.id}`}

                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option2
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option2}
                </label>

              </div>

            

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"

                  name={`question-${q.id}`}

                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option3
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option3}
                </label>

              </div>

           

              <div className="form-check mb-2">

                <input
                  type="radio"
                  className="form-check-input"

                  name={`question-${q.id}`}

                  onChange={() =>
                    handleOptionChange(
                      q.id,
                      q.option4
                    )
                  }
                />

                <label
                  className="form-check-label"
                >
                  {q.option4}
                </label>

              </div>

            </div>

          </div>
        ))
      }

      

      <div className="text-center mb-5">

        <button

          className="btn btn-success px-5 py-2"

          onClick={submitExam}

          disabled={submitting}
        >

          {
            submitting
            ?
            "Submitting..."
            :
            "Submit Exam"
          }

        </button>

      </div>

    </div>
  );
}

export default StartExam;*/


import axios from "axios";

import React, {
  useEffect,
  useRef,
  useState
} from "react";

import { useParams } from "react-router-dom";

function StartExam() {

  const { examId } =
    useParams();

  const [questions, setQuestions] =
    useState([]);

  const [answers, setAnswers] =
    useState({});

  const [timeLeft, setTimeLeft] =
    useState(1800);

  const [submitting, setSubmitting] =
    useState(false);

  const timerRef = useRef(null);

  // FETCH QUESTIONS
  useEffect(() => {

    fetchQuestions();

  }, []);

  const fetchQuestions = async () => {

    try {

      const res = await axios.get(

        `http://localhost:8080/questions/${examId}`,

        {
          withCredentials:true
        }
      );

      setQuestions(res.data);

    }

    catch(error) {

      console.log(error);
    }
  };

  // TIMER
  useEffect(() => {

    timerRef.current =
      setInterval(() => {

        setTimeLeft(prev => {

          // AUTO SUBMIT
          if (prev <= 1) {

            clearInterval(
              timerRef.current
            );

            autoSubmitExam();

            return 0;
          }

          return prev - 1;
        });

      }, 1000);

    return () =>

      clearInterval(
        timerRef.current
      );

  }, []);

  // TAB TITLE TIMER
  useEffect(() => {

    document.title =
      `Exam Timer: ${formatTime(timeLeft)}`;

  }, [timeLeft]);

  // FORMAT TIMER
  const formatTime = (seconds) => {

    const mins =
      Math.floor(seconds / 60);

    const secs =
      seconds % 60;

    return `${mins}:${
      secs < 10 ? "0" : ""
    }${secs}`;
  };

  // HANDLE OPTION CHANGE
  const handleOptionChange = (

    questionId,

    selectedOption

  ) => {

    setAnswers(prev => ({

      ...prev,

      [questionId]: selectedOption

    }));
  };

  // AUTO SUBMIT
  const autoSubmitExam = async () => {

    if (submitting) {

      return;
    }

    alert(
      "Time Up! Exam Auto Submitted"
    );

    submitExam(true);
  };

  // SUBMIT EXAM
  const submitExam = async (
    auto = false
  ) => {

    if (submitting) {

      return;
    }

    try {

      setSubmitting(true);

      // VALIDATION
      if (

        Object.keys(answers).length === 0

        &&

        !auto
      ) {

        alert(
          "Please answer at least one question"
        );

        setSubmitting(false);

        return;
      }

      const payload = {

        examId:Number(examId),

        answers:answers
      };

      const res = await axios.post(

        "http://localhost:8080/student/submit-exam",

        payload,

        {
          withCredentials:true
        }
      );

      alert(

`Exam Submitted Successfully

Score: ${res.data.score}

Percentage: ${res.data.percentage.toFixed(2)}%

Result: ${res.data.resultStatus}`
      );

      window.location.href =
        "/student/results";
    }

    catch(error) {

      console.log(
        "SUBMIT ERROR = ",
        error
      );

      alert(
        "Failed To Submit Exam"
      );

      setSubmitting(false);
    }
  };

  return (

    <div
      className="container-fluid py-4"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >
  
      <div className="container">
  
        {/* HEADER */}
  
        <div
          className="text-center text-white py-3 mb-4"
          style={{
            background: "#d63384",
            borderRadius: "15px"
          }}
        >
          <h2 className="fw-bold m-0">
            Online Examination
          </h2>
        </div>
  
        {/* TITLE + TIMER */}
  
        <div
          className="d-flex justify-content-between align-items-center mb-4"
        >
  
          <h2
            style={{
              color: "#d63384",
              fontWeight: "700"
            }}
          >
            Online Exam
          </h2>
  
          <div
            className="btn text-white"
            style={{
              background: "#d63384",
              fontSize: "20px",
              fontWeight: "700",
              borderRadius: "10px"
            }}
          >
            ⏳ {formatTime(timeLeft)}
          </div>
  
        </div>
  
        {/* WARNING */}
  
        {
          timeLeft <= 300 && (
  
            <div className="alert alert-danger">
  
              ⚠ Less than 5 minutes remaining!
  
            </div>
  
          )
        }
  
        {/* NO QUESTIONS */}
  
        {
          questions.length === 0 && (
  
            <h3 className="text-center">
  
              No Questions Found
  
            </h3>
  
          )
        }
  
        {/* QUESTIONS */}
  
        {
          questions.map((q, index) => (
  
            <div
              key={q.id}
              className="card shadow-lg border-0 p-4 mb-4"
              style={{
                borderRadius: "20px"
              }}
            >
  
              <div
                className="d-flex justify-content-between"
              >
  
                <h4
                  style={{
                    color: "#d63384",
                    fontWeight: "700"
                  }}
                >
                  {index + 1}. {q.questionText}
                </h4>
  
                <h5
                  style={{
                    color: "#d63384",
                    fontWeight: "700"
                  }}
                >
                  [{q.marks} Marks]
                </h5>
  
              </div>
  
              <div className="mt-3">
  
                {
                  [
                    q.option1,
                    q.option2,
                    q.option3,
                    q.option4
                  ].map((option, i) => (
  
                    <div
                      className="form-check mb-2"
                      key={i}
                    >
  
                      <input
                        type="radio"
                        className="form-check-input"
                        name={`question-${q.id}`}
                        checked={
                          answers[q.id]
                          === option
                        }
                        onChange={() =>
                          handleOptionChange(
                            q.id,
                            option
                          )
                        }
                      />
  
                      <label
                        className="form-check-label"
                      >
                        {option}
                      </label>
  
                    </div>
  
                  ))
                }
  
              </div>
  
            </div>
  
          ))
        }
  
        {/* SUBMIT BUTTON */}
  
        <div className="text-center mb-5">
  
          <button
  
            className="btn text-white px-5 py-2 fw-bold"
  
            style={{
              background: "#d63384",
              borderRadius: "10px"
            }}
  
            onClick={() =>
              submitExam(false)
            }
  
            disabled={submitting}
          >
  
            {
              submitting
                ? "Submitting..."
                : "Submit Exam"
            }
  
          </button>
  
        </div>
  
      </div>
  
    </div>
  
  );
}

export default StartExam;






