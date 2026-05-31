/*import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

function CompleteProfile() {

  const navigate = useNavigate();

  const [grades, setGrades] = useState([]);
  const [user, setUser] = useState(undefined);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contact: "",
    address: "",
    gradeId: ""
  });

  useEffect(() => {

    loadGrades();
    fetchUser();

  }, []);

  // LOAD ALL GRADES
  const loadGrades = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/grades",
        {
          withCredentials: true
        }
      );

      setGrades(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // FETCH LOGGED-IN USER
  const fetchUser = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/profile/me",
        {
          withCredentials: true
        }
      );

      setUser(res.data);

    } catch (error) {

      setUser(null);

    }
  };

  // GOOGLE LOGIN
  const loginWithGoogle = () => {

    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  // HANDLE FORM CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // SAVE PROFILE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:8080/profile/complete/${formData.gradeId}`,
        formData,
        {
          withCredentials: true
        }
      );

      alert("Profile Saved Successfully");

      // CHECK ROLE
      const role = user.role?.toLowerCase();

      // TEACHER
      if (role.includes("teacher")) {

        navigate("/teacher/dashboard");

      }

      // STUDENT
      else if (role.includes("student")) {

        navigate("/student/dashboard");

      }

      // ADMIN
      else if (role.includes("admin")) {

        navigate("/admin/dashboard");

      }

      // DEFAULT
      else {

        navigate("/");

      }

    } catch (error) {

      console.log(error);

    }
  };

  // LOADING
  if (user === undefined) {

    return (

      <h2 className="text-center mt-5">
        Loading...
      </h2>

    );
  }

  // USER NOT LOGGED IN
  if (user === null) {

    return (

      <div className="container mt-5 text-center">

        <h2>Please login first</h2>

        <button
          className="btn btn-danger mt-3"
          onClick={loginWithGoogle}
        >
          Login with Google
        </button>

      </div>

    );
  }

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth: "850px"
      }}
    >

      <div
        className="shadow"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "25px",
          padding: "35px",
          border: "1px solid #ddd"
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            color: "crimson",
            fontWeight: "500"
          }}
        >
          Complete Profile
        </h2>

        <form onSubmit={handleSubmit}>


          <div className="row">

            <div className="col-md-6 mb-3">

              <label>First Name</label>

              <input
                type="text"
                className="form-control"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Last Name</label>

              <input
                type="text"
                className="form-control"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />

            </div>

          </div>

         

          <div className="mb-3">

            <label>Email Id</label>

            <input
              type="email"
              className="form-control"
              value={user.email}
              readOnly
            />

          </div>



          <div className="row">

            <div className="col-md-6 mb-3">

              <label>Contact</label>

              <input
                type="text"
                className="form-control"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
              />

            </div>

            <div className="col-md-6 mb-3">

              <label>Select Grade</label>

              <select
                className="form-control"
                name="gradeId"
                value={formData.gradeId}
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Grade
                </option>

                {grades.map((grade) => (

                  <option
                    key={grade.id}
                    value={grade.id}
                  >
                    {grade.gradeName}
                  </option>

                ))}

              </select>

            </div>

          </div>

      

          <div className="mb-4">

            <label>Address</label>

            <textarea
              className="form-control"
              rows="3"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />

          </div>

         

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "crimson",
              color: "white",
              borderRadius: "10px",
              padding: "10px",
              fontWeight: "500"
            }}
          >
            Save Profile
          </button>

        </form>

      </div>

    </div>
  );
}

export default CompleteProfile;*/

import axios from "axios";
import React, {
  useEffect,
  useState
} from "react";
import { useNavigate } from "react-router-dom";

axios.defaults.withCredentials = true;

function CompleteProfile() {

  const navigate = useNavigate();

  const [grades, setGrades] = useState([]);
  const [user, setUser] = useState(undefined);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contact: "",
    address: "",
    gradeId: ""
  });

  useEffect(() => {

    loadGrades();
    fetchUser();

  }, []);

  const loadGrades = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/grades",
        {
          withCredentials: true
        }
      );

      setGrades(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const fetchUser = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/profile/me",
        {
          withCredentials: true
        }
      );

      setUser(res.data);

    } catch (error) {

      setUser(null);

    }
  };

  const loginWithGoogle = () => {

    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.put(

        `http://localhost:8080/profile/complete/${formData.gradeId}`,

        formData,

        {
          withCredentials: true
        }
      );

      alert("Profile Saved Successfully");

      const role =
        user.role?.toLowerCase();

      if (
        role.includes("teacher")
      ) {

        navigate(
          "/teacher/dashboard"
        );

      }

      else if (
        role.includes("student")
      ) {

        navigate(
          "/student/dashboard"
        );

      }

      else if (
        role.includes("admin")
      ) {

        navigate(
          "/admin/dashboard"
        );

      }

      else {

        navigate("/");

      }

    }

    catch (error) {

      console.log(error);

    }
  };

  if (user === undefined) {

    return (

      <h2 className="text-center mt-5">
        Loading...
      </h2>

    );
  }

  if (user === null) {

    return (

      <div
        className="container-fluid d-flex justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(to right,#fff,#fde2f3)"
        }}
      >

        <div
          className="card shadow-lg p-5 border-0 text-center"
          style={{
            borderRadius: "20px"
          }}
        >

          <h2
            className="mb-4"
            style={{
              color: "#d63384"
            }}
          >
            Please Login First
          </h2>

          <button
            className="btn text-white"
            style={{
              background: "#d63384"
            }}
            onClick={loginWithGoogle}
          >
            Login with Google
          </button>

        </div>

      </div>

    );
  }

  return (

    <div
      className="container-fluid py-5"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >

      <div
        className="container"
        style={{
          maxWidth: "900px"
        }}
      >

        <div
          className="card shadow-lg border-0 p-5"
          style={{
            borderRadius: "25px"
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
              Complete Profile
            </h2>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="fw-bold mb-2">
                  First Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="fw-bold mb-2">
                  Last Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

            <div className="mb-3">

              <label className="fw-bold mb-2">
                Email
              </label>

              <input
                type="email"
                className="form-control"
                value={user.email}
                readOnly
              />

            </div>

            <div className="row">

              <div className="col-md-6 mb-3">

                <label className="fw-bold mb-2">
                  Contact
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="col-md-6 mb-3">

                <label className="fw-bold mb-2">
                  Select Grade
                </label>

                <select
                  className="form-control"
                  name="gradeId"
                  value={formData.gradeId}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Grade
                  </option>

                  {
                    grades.map((grade) => (

                      <option
                        key={grade.id}
                        value={grade.id}
                      >
                        {
                          grade.gradeName
                        }
                      </option>

                    ))
                  }

                </select>

              </div>

            </div>

            <div className="mb-4">

              <label className="fw-bold mb-2">
                Address
              </label>

              <textarea
                className="form-control"
                rows="4"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />

            </div>

            <button
              type="submit"
              className="btn text-white w-100 fw-bold py-2"
              style={{
                background: "#d63384",
                borderRadius: "10px"
              }}
            >
              Save Profile
            </button>

          </form>

        </div>

      </div>

    </div>

  );
}

export default CompleteProfile;