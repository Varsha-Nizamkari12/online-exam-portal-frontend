/*import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdateCourse() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    courseName: "",
    description: "",
  });

  useEffect(() => {
    loadCourse();
  }, []);

  const loadCourse = async () => {

    const res = await axios.get(
      `http://localhost:8080/api/courses/${id}`
    );

    setCourse(res.data);
  };

  const handleChange = (e) => {

    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await axios.put(
      `http://localhost:8080/api/courses/${id}`,
      course
    );

    alert("Course Updated Successfully");

    navigate("/admin/view-courses");
  };

  return (

    <div className="container mt-5">

      <div
        className="card shadow-lg p-4 border-0"
        style={{
          maxWidth: "500px",
          margin: "auto",
          borderRadius: "20px",
          background: "#f8f9fa"
        }}
      >

        <div
          className="text-center text-white py-2 mb-4"
          style={{
            background: "#ef476f",
            borderRadius: "12px"
          }}
        >
          <h3>Update Course</h3>
        </div>

        <form onSubmit={handleSubmit}>

          <label className="fw-bold mb-2">
            Course Name
          </label>

          <input
            type="text"
            name="courseName"
            className="form-control mb-4"
            value={course.courseName}
            onChange={handleChange}
          />

          <label className="fw-bold mb-2">
            Course Description
          </label>

          <textarea
            name="description"
            className="form-control mb-4"
            rows="4"
            value={course.description}
            onChange={handleChange}
          />

          <div className="text-center">

            <button
              className="btn text-white px-5"
              style={{
                background:"#ef476f"
              }}
            >
              Update Course
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default UpdateCourse;*/


import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UpdateCourse() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    courseName: "",
    description: "",
  });

  useEffect(() => {
    loadCourse();
  }, []);

  const loadCourse = async () => {

    const res = await axios.get(
      `http://localhost:8080/api/courses/${id}`
    );

    setCourse(res.data);
  };

  const handleChange = (e) => {

    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    await axios.put(
      `http://localhost:8080/api/courses/${id}`,
      course
    );

    alert("Course Updated Successfully");

    navigate("/admin/view-courses");
  };

  return (

    <div className="container mt-5">

      <div
        className="card shadow border-0 p-4"
        style={{
          maxWidth: "600px",
          margin: "auto",
          borderRadius: "25px",
          background:
            "linear-gradient(to right,#ffffff,#fde2f3)"
        }}
      >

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
          Update Course
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">

            <label
              className="fw-bold mb-2"
              style={{
                color: "#d63384"
              }}
            >
              Course Name
            </label>

            <input
              type="text"
              name="courseName"
              className="form-control"
              value={course.courseName}
              onChange={handleChange}
              required
            />

          </div>

          <div className="mb-4">

            <label
              className="fw-bold mb-2"
              style={{
                color: "#d63384"
              }}
            >
              Course Description
            </label>

            <textarea
              name="description"
              className="form-control"
              rows="4"
              value={course.description}
              onChange={handleChange}
              required
            />

          </div>

          <div className="text-center">

            <button
              type="submit"
              className="btn text-white px-5 py-2"
              style={{
                background: "#d63384",
                borderRadius: "10px",
                fontWeight: "600"
              }}
            >
              Update Course
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}

export default UpdateCourse;