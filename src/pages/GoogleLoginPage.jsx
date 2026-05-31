/*import React, { useState } from "react";

function GoogleLoginPage() {

  const [role, setRole] = useState("");

  const handleGoogleLogin = () => {

    if(role === "") {

      alert("Please Select Role");
      return;
    }

    localStorage.setItem("role", role);

    window.location.href =
      "http://localhost:8080/oauth2/authorization/google";
  };

  return (

    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        minHeight:"100vh",
        background:"linear-gradient(to right,#fff,#e3f2fd)"
      }}
    >

      <div
        className="card shadow p-5 border-0"
        style={{
          width:"420px",
          borderRadius:"20px"
        }}
      >

        <h2
          className="text-center fw-bold mb-4"
          style={{ color:"#1976d2" }}
        >
          Teacher / Student Login
        </h2>

        <select
          className="form-select mb-4"
          value={role}
          onChange={(e)=>setRole(e.target.value)}
        >

          <option value="">
            Select Role
          </option>

          <option value="TEACHER">
            Teacher
          </option>

          <option value="STUDENT">
            Student
          </option>

        </select>

        <button
          className="btn btn-danger w-100 py-2"
          onClick={handleGoogleLogin}
          style={{
            borderRadius:"10px",
            fontWeight:"bold"
          }}
        >
          Continue with Google
        </button>

      </div>

    </div>
  );
}

export default GoogleLoginPage;*/
/*import React from "react";

function GoogleLoginPage() {

  const loginAsTeacher = () => {

    window.location.href =
      "http://localhost:8080/oauth2/authorization/google?role=TEACHER";
  };

  const loginAsStudent = () => {

    window.location.href =
      "http://localhost:8080/oauth2/authorization/google?role=STUDENT";
  };

  return (

    <div
      className="container d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >

      <div
        className="card shadow p-5 border-0 text-center"
        style={{
          width: "450px",
          borderRadius: "20px"
        }}
      >

        <h2
          className="fw-bold mb-3"
          style={{ color: "#d63384" }}
        >
          Google Login
        </h2>

        <p className="text-muted mb-4">
          Continue with Google
        </p>

        <button
          onClick={loginAsTeacher}
          className="btn btn-primary w-100 mb-3 py-2"
          style={{
            borderRadius: "10px",
            fontWeight: "bold"
          }}
        >
          Continue as Teacher
        </button>

        <button
          onClick={loginAsStudent}
          className="btn btn-success w-100 py-2"
          style={{
            borderRadius: "10px",
            fontWeight: "bold"
          }}
        >
          Continue as Student
        </button>

      </div>

    </div>
  );
}

export default GoogleLoginPage;*/


import React from "react";

function GoogleLoginPage() {

  const loginTeacher = () => {

    window.location.href =
      "http://localhost:8080/set-role/TEACHER";
  };

  const loginStudent = () => {

    window.location.href =
      "http://localhost:8080/set-role/STUDENT";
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
        className="card shadow p-5 border-0 text-center"
        style={{
          width: "450px",
          borderRadius: "20px"
        }}
      >

        <h2
          className="fw-bold mb-3"
          style={{
            color: "#d63384"
          }}
        >
          Continue With Google
        </h2>

        <p className="text-muted mb-4">
          Choose your role to continue
        </p>

        <button
  onClick={loginTeacher}
  className="btn text-white w-100 py-2 mb-3"
  style={{
    background:"#d63384",
    borderRadius:"10px",
    fontWeight:"bold"
  }}
>
  Continue as Teacher
</button>

<button
  onClick={loginStudent}
  className="btn text-white w-100 py-2"
  style={{
    background:"#d63384",
    borderRadius:"10px",
    fontWeight:"bold"
  }}
>
  Continue as Student
</button>

      </div>

    </div>
  );
}

export default GoogleLoginPage;