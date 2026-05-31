import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddCourse() {

  const navigate = useNavigate();

  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");
  const [gradeId, setGradeId] = useState("");
  const [grades, setGrades] = useState([]);

  useEffect(() => {

    loadGrades();

  }, []);

  const loadGrades = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/grades"
      );

      setGrades(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:8080/api/courses",
        {
          courseName,
          description,
          grade: {
            id: gradeId
          }
        }
      );

      alert("Course Added Successfully");

      navigate("/admin/view-courses");

    } catch (error) {

      console.log(error);

      alert("Error adding course");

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
            maxWidth: "600px",
            margin: "auto",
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

            <h3 className="fw-bold m-0">
              Add Course
            </h3>

          </div>

          <form onSubmit={handleSubmit}>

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
              className="form-control mb-4"
              placeholder="Enter Course Name"
              value={courseName}
              onChange={(e) =>
                setCourseName(e.target.value)
              }
              required
            />

            <label
              className="fw-bold mb-2"
              style={{
                color: "#d63384"
              }}
            >
              Description
            </label>

            <textarea
              className="form-control mb-4"
              rows="4"
              placeholder="Enter Description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              required
            />

            <label
              className="fw-bold mb-2"
              style={{
                color: "#d63384"
              }}
            >
              Select Grade
            </label>

            <select
              className="form-control mb-4"
              value={gradeId}
              onChange={(e) =>
                setGradeId(e.target.value)
              }
              required
            >

              <option value="">
                Choose Grade
              </option>

              {grades.map((g) => (

                <option
                  key={g.id}
                  value={g.id}
                >
                  {g.gradeName}
                </option>

              ))}

            </select>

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
                Add Course
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddCourse;