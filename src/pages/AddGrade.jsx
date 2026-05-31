import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddGrade() {

  const navigate = useNavigate();

  const [gradeName, setGradeName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    await axios.post(
      "http://localhost:8080/api/grades",
      {
        gradeName,
        description
      }
    );

    alert("Grade Added Successfully");

    navigate("/admin/view-grades");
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
              Add Grade
            </h3>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="mb-4">

              <label
                className="form-label fw-bold"
                style={{
                  color: "#d63384"
                }}
              >
                Grade Name
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter Grade Name"
                value={gradeName}
                onChange={(e) =>
                  setGradeName(e.target.value)
                }
                required
              />

            </div>

            <div className="mb-4">

              <label
                className="form-label fw-bold"
                style={{
                  color: "#d63384"
                }}
              >
                Description
              </label>

              <textarea
                className="form-control"
                rows="4"
                placeholder="Enter Description"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                required
              />

            </div>

            <button
              type="submit"
              className="btn w-100 text-white fw-bold py-2"
              style={{
                background: "#d63384",
                borderRadius: "10px"
              }}
            >
              Add Grade
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default AddGrade;