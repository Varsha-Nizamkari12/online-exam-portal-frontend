/*import axios from "axios";
import React, { useEffect, useState } from "react";

function UpcomingExams() {

  const [exams, setExams] = useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  // FETCH EXAMS
  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/upcoming-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // VIEW QUESTIONS
  const viewQuestions = async (examId) => {

    try {

      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );

      // IF QUESTIONS EXIST
      if (res.data.length > 0) {

        window.location.href =
          `/teacher/view-questions/${examId}`;

      }

      // IF NO QUESTIONS
      else {

        const confirmAdd =
          window.confirm(
            "No Questions Added Yet.\n\nDo you want to add questions?"
          );

        if (confirmAdd) {

          window.location.href =
            `/teacher/add-questions/${examId}`;
        }
      }

    } catch (error) {

      console.log(error);

    }
  };

  // FORMAT DATE
  const formatDate = (dateTime) => {

    return new Date(dateTime)
      .toLocaleString();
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
          Upcoming Exams
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>

              <th>Exam</th>

              <th>Course</th>

              <th>Exam Scheduled</th>

              <th>Added Time</th>

              <th>Added By</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              exams.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center"
                  >
                    No Upcoming Exams
                  </td>

                </tr>

              ) : (

                exams.map((exam) => (

                  <tr key={exam.id}>

                    <td>
                      {exam.examName}
                    </td>

                    <td>
                      {exam.course?.courseName}
                    </td>

                    <td>

                      {formatDate(exam.startTime)}
                      {" - "}
                      {formatDate(exam.endTime)}

                    </td>

                    <td>
                      {formatDate(exam.createdAt)}
                    </td>

                    <td>
                      {exam.addedBy}
                    </td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          viewQuestions(exam.id)
                        }
                      >
                        View Questions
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

export default UpcomingExams;*/


/*import axios from "axios";
import React, { useEffect, useState } from "react";

function UpcomingExams() {

  const [exams, setExams] = useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  // FETCH EXAMS
  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/upcoming-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE EXAM
  const deleteExam = async (examId) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this exam?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/api/exams/${examId}`,
        {
          withCredentials: true
        }
      );

      alert("Exam Deleted Successfully");

      // REFRESH TABLE
      fetchExams();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };

  // VIEW QUESTIONS
  const viewQuestions = async (examId) => {

    try {

      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );

      // IF QUESTIONS EXIST
      if (res.data.length > 0) {

        window.location.href =
          `/teacher/view-questions/${examId}`;

      }

      // IF NO QUESTIONS
      else {

        const confirmAdd =
          window.confirm(
            "No Questions Added Yet.\n\nDo you want to add questions?"
          );

        if (confirmAdd) {

          window.location.href =
            `/teacher/add-questions/${examId}`;
        }
      }

    } catch (error) {

      console.log(error);

    }
  };

  // FORMAT DATE
  const formatDate = (dateTime) => {

    return new Date(dateTime)
      .toLocaleString();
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
          Upcoming Exams
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>

              <th>Exam</th>

              <th>Course</th>

              <th>Exam Scheduled</th>

              <th>Added Time</th>

              <th>Added By</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              exams.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center"
                  >
                    No Upcoming Exams
                  </td>

                </tr>

              ) : (

                exams.map((exam) => (

                  <tr key={exam.id}>

                    <td>
                      {exam.examName}
                    </td>

                    <td>
                      {exam.course?.courseName}
                    </td>

                    <td>

                      {formatDate(exam.startTime)}
                      {" - "}
                      {formatDate(exam.endTime)}

                    </td>

                    <td>
                      {formatDate(exam.createdAt)}
                    </td>

                    <td>
                      {exam.addedBy}
                    </td>

                    <td>

                      <div className="d-flex gap-2">

                      

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteExam(exam.id)
                          }
                        >
                          Delete
                        </button>

                      

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            viewQuestions(exam.id)
                          }
                        >
                          View Questions
                        </button>

                      </div>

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

export default UpcomingExams;*/



import axios from "axios";
import React, { useEffect, useState } from "react";

function UpcomingExams() {

  const [exams, setExams] = useState([]);

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/upcoming-exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const deleteExam = async (examId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this exam?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `http://localhost:8080/api/exams/${examId}`,
        {
          withCredentials: true
        }
      );

      alert("Exam Deleted Successfully");

      fetchExams();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };

  const viewQuestions = async (examId) => {

    try {

      const res = await axios.get(
        `http://localhost:8080/questions/${examId}`,
        {
          withCredentials: true
        }
      );

      if (res.data.length > 0) {

        window.location.href =
          `/teacher/view-questions/${examId}`;

      } else {

        const confirmAdd = window.confirm(
          "No Questions Added Yet.\n\nDo you want to add questions?"
        );

        if (confirmAdd) {

          window.location.href =
            `/teacher/add-questions/${examId}`;
        }
      }

    } catch (error) {

      console.log(error);

    }
  };

  const formatDate = (dateTime) => {

    return new Date(dateTime)
      .toLocaleString();

  };

  return (

    <div className="container mt-5">

      <div
        className="card shadow border-0 p-4"
        style={{
          borderRadius: "25px",
          background:
            "linear-gradient(to right,#ffffff,#fde2f3)"
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor: "#d63384",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "700"
          }}
        >
          Upcoming Exams
        </h2>

        <div className="table-responsive">

          <table className="table table-bordered table-hover">

            <thead
              style={{
                backgroundColor: "#d63384",
                color: "white"
              }}
            >

              <tr>

                <th>Exam</th>

                <th>Course</th>

                <th>Exam Scheduled</th>

                <th>Added Time</th>

                <th>Added By</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {exams.length === 0 ? (

                <tr>

                  <td
                    colSpan="6"
                    className="text-center py-4"
                  >
                    No Upcoming Exams
                  </td>

                </tr>

              ) : (

                exams.map((exam) => (

                  <tr key={exam.id}>

                    <td>{exam.examName}</td>

                    <td>{exam.course?.courseName}</td>

                    <td>

                      {formatDate(exam.startTime)}
                      {" - "}
                      {formatDate(exam.endTime)}

                    </td>

                    <td>
                      {formatDate(exam.createdAt)}
                    </td>

                    <td>
                      {exam.addedBy}
                    </td>

                    <td>

                      <div className="d-flex gap-2">

                        <button
                          className="btn btn-sm text-white"
                          style={{
                            background: "#d63384"
                          }}
                          onClick={() =>
                            viewQuestions(exam.id)
                          }
                        >
                          View Questions
                        </button>

                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() =>
                            deleteExam(exam.id)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default UpcomingExams;