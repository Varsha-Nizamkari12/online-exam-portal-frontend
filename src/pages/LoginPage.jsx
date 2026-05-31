/*import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    // TEMP ADMIN LOGIN

    if (
      email === "demo.admin@demo.com"
      &&
      password === "123456"
    ) {

      navigate("/admin/dashboard");

    } else {

      alert("Invalid Admin Credentials");
    }
  };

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
        className="card shadow p-5 border-0"
        style={{
          width: "430px",
          borderRadius: "20px"
        }}
      >

        <div className="text-center mb-4">

          <h2
            className="fw-bold"
            style={{ color: "#d63384" }}
          >
            Admin Login
          </h2>

          <p className="text-muted">
            Login to continue
          </p>

        </div>

     

        <form onSubmit={handleLogin}>

          <div className="mb-3">

            <label className="form-label fw-semibold">
              Email
            </label>

            <input
              type="email"
              className="form-control py-2"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              required
            />

          </div>

          <div className="mb-4">

            <label className="form-label fw-semibold">
              Password
            </label>

            <input
              type="password"
              className="form-control py-2"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

          <button
            type="submit"
            className="btn text-white w-100 py-2"
            style={{
              background: "#d63384",
              borderRadius: "10px"
            }}
          >
            Admin Login
          </button>

        </form>

        
        <div className="text-center mt-4">

          <hr />

          <p
            className="fw-bold mt-3"
            style={{ color: "#666" }}
          >
            Teacher / Student Login
          </p>

          <button
            className="btn btn-danger w-100 py-2"
            style={{
              borderRadius: "10px",
              fontWeight: "bold"
            }}
            onClick={() =>
              navigate("/google-login")
            }
          >
            Continue with Google
          </button>

        </div>

      </div>

    </div>
  );
}

export default LoginPage;*/


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (
      email === "demo.admin@demo.com"
      &&
      password === "123456"
    ) {

      navigate("/admin/dashboard");

    }

    else {

      alert("Invalid Admin Credentials");

    }
  };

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
        className="card shadow-lg border-0 p-5"
        style={{
          width: "450px",
          borderRadius: "20px"
        }}
      >

        <div className="text-center mb-4">

          <h2
            className="fw-bold"
            style={{
              color: "#d63384"
            }}
          >
            Online Exam Portal
          </h2>

          <p className="text-muted">
            Admin Login
          </p>

        </div>

        <form onSubmit={handleLogin}>

          <div className="mb-3">

            <label
              className="fw-bold mb-2"
              style={{
                color: "#d63384"
              }}
            >
              Email
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Admin Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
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
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

          <button
            type="submit"
            className="btn w-100 text-white fw-bold"
            style={{
              background: "#d63384",
              borderRadius: "10px"
            }}
          >
            Admin Login
          </button>

        </form>

        <div className="text-center mt-4">

          <hr />

          <h5
            className="fw-bold mb-3"
            style={{
              color: "#d63384"
            }}
          >
            Teacher / Student Login
          </h5>

          <button
            className="btn w-100 text-white fw-bold"
            style={{
              background: "#d63384",
              borderRadius: "10px"
            }}
            onClick={() =>
              navigate("/google-login")
            }
          >
            Continue with Google
          </button>

        </div>

      </div>

    </div>

  );
}

export default LoginPage;