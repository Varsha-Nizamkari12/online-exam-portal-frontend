/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

import {
    useNavigate,
    useParams
} from "react-router-dom";

function UpdateGrade() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [gradeName, setGradeName]
      = useState("");

  const [description, setDescription]
      = useState("");

  useEffect(() => {

    loadGrade();

  }, []);

  const loadGrade = async () => {

    const res = await axios.get(
      `http://localhost:8080/api/grades/${id}`
    );

    setGradeName(
      res.data.gradeName
    );

    setDescription(
      res.data.description
    );
  };

  const handleUpdate = async (e) => {

    e.preventDefault();

    await axios.put(
      `http://localhost:8080/api/grades/${id}`,
      {
        gradeName,
        description
      }
    );

    alert("Grade Updated");

    navigate("/admin/view-grades");
  };

  return (

    <div className="container mt-5">

      <div
        className="card shadow p-4"
        style={{
          maxWidth:"500px",
          margin:"auto",
          borderRadius:"15px"
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            color:"#d63384"
          }}
        >
          Update Grade
        </h2>

        <form onSubmit={handleUpdate}>

          <input
            type="text"
            className="form-control mb-3"
            value={gradeName}
            onChange={(e)=>
              setGradeName(
                e.target.value
              )
            }
            required
          />

          <textarea
            className="form-control mb-3"
            rows="4"
            value={description}
            onChange={(e)=>
              setDescription(
                e.target.value
              )
            }
            required
          />

          <button
            className="btn w-100 text-white"
            style={{
              background:"#d63384"
            }}
          >
            Update Grade
          </button>

        </form>

      </div>

    </div>
  );
}

export default UpdateGrade;*/



import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

function UpdateGrade() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [gradeName, setGradeName] =
    useState("");

  const [description, setDescription] =
    useState("");

  useEffect(() => {

    loadGrade();

  }, []);

  const loadGrade = async () => {

    const res = await axios.get(
      `http://localhost:8080/api/grades/${id}`
    );

    setGradeName(
      res.data.gradeName
    );

    setDescription(
      res.data.description
    );
  };

  const handleUpdate = async (e) => {

    e.preventDefault();

    await axios.put(
      `http://localhost:8080/api/grades/${id}`,
      {
        gradeName,
        description
      }
    );

    alert("Grade Updated Successfully");

    navigate("/admin/view-grades");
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
          Update Grade
        </h2>

        <form onSubmit={handleUpdate}>

          <div className="mb-4">

            <label
              className="fw-bold mb-2"
              style={{
                color: "#d63384"
              }}
            >
              Grade Name
            </label>

            <input
              type="text"
              className="form-control"
              value={gradeName}
              onChange={(e) =>
                setGradeName(
                  e.target.value
                )
              }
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
              Description
            </label>

            <textarea
              className="form-control"
              rows="4"
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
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
              Update Grade
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default UpdateGrade;