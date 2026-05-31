/*import axios from "axios";
import React, { useEffect, useState } from "react";

function ScheduleExam() {

  const [courses, setCourses] = useState([]);

  const [examData, setExamData] = useState({
    examName: "",
    startTime: "",
    endTime: "",
    courseId: ""
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/courses",
        {
          withCredentials: true
        }
      );

      setCourses(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {

    setExamData({
      ...examData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        `http://localhost:8080/api/exams/${examData.courseId}`,
        {
          examName: examData.examName,
          startTime: examData.startTime,
          endTime: examData.endTime,
          
        },
        {
          withCredentials: true
        }
      );

      alert("Exam Scheduled Successfully");

      setExamData({
        examName: "",
        startTime: "",
        endTime: "",
        courseId: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className="container mt-5"
      style={{
        maxWidth: "700px"
      }}
    >

      <div
        className="shadow"
        style={{
          padding: "30px",
          borderRadius: "20px",
          backgroundColor: "#f8f8f8"
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor: "#ef3b5d",
            color: "white",
            padding: "10px",
            borderRadius: "10px"
          }}
        >
          Schedule Exam
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label>Exam Name</label>

            <input
              type="text"
              className="form-control"
              name="examName"
              value={examData.examName}
              onChange={handleChange}
              required
            />

          </div>

          <div className="mb-3">

            <label>Select Course</label>

            <select
              className="form-control"
              name="courseId"
              value={examData.courseId}
              onChange={handleChange}
              required
            >

              <option value="">
                Select Course
              </option>

              {courses.map((course) => (

                <option
                  key={course.id}
                  value={course.id}
                >
                  {course.courseName}
                </option>
              ))}

            </select>

          </div>

          <div className="mb-3">

            <label>Start Time</label>

            <input
              type="datetime-local"
              className="form-control"
              name="startTime"
              value={examData.startTime}
              onChange={handleChange}
              required
            />

          </div>

          <div className="mb-3">

            <label>End Time</label>

            <input
              type="datetime-local"
              className="form-control"
              name="endTime"
              value={examData.endTime}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#ef3b5d",
              color: "white"
            }}
          >
            Schedule Exam
          </button>

        </form>

      </div>

    </div>
  );
}

export default ScheduleExam;*/


import axios from "axios";
import React, { useEffect, useState } from "react";

function ScheduleExam() {

  const [courses, setCourses] = useState([]);

  const [examData, setExamData] = useState({
    examName: "",
    startTime: "",
    endTime: "",
    courseId: ""
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/courses",
        {
          withCredentials: true
        }
      );

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const handleChange = (e) => {

    setExamData({
      ...examData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        `http://localhost:8080/api/exams/${examData.courseId}`,
        {
          examName: examData.examName,
          startTime: examData.startTime,
          endTime: examData.endTime
        },
        {
          withCredentials: true
        }
      );

      alert("Exam Scheduled Successfully");

      setExamData({
        examName: "",
        startTime: "",
        endTime: "",
        courseId: ""
      });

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
          className="card shadow-lg border-0 mx-auto"
          style={{
            maxWidth: "750px",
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
              Schedule Exam
            </h2>

          </div>

          <div className="p-4">

            <form onSubmit={handleSubmit}>

              <div className="mb-3">

                <label
                  className="fw-bold mb-2"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Exam Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="examName"
                  value={examData.examName}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-3">

                <label
                  className="fw-bold mb-2"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Select Course
                </label>

                <select
                  className="form-control"
                  name="courseId"
                  value={examData.courseId}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Course
                  </option>

                  {
                    courses.map((course) => (

                      <option
                        key={course.id}
                        value={course.id}
                      >
                        {course.courseName}
                      </option>

                    ))
                  }

                </select>

              </div>

              <div className="mb-3">

                <label
                  className="fw-bold mb-2"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Start Time
                </label>

                <input
                  type="datetime-local"
                  className="form-control"
                  name="startTime"
                  value={examData.startTime}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="mb-4">

                <label
                  className="fw-bold mb-2"
                  style={{
                    color:"#d63384"
                  }}
                >
                  End Time
                </label>

                <input
                  type="datetime-local"
                  className="form-control"
                  name="endTime"
                  value={examData.endTime}
                  onChange={handleChange}
                  required
                />

              </div>

              <button
                type="submit"
                className="btn w-100 text-white fw-bold"
                style={{
                  background:"#d63384",
                  borderRadius:"10px"
                }}
              >
                Schedule Exam
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  );
}

export default ScheduleExam;