/*import axios from "axios";
import React, { useEffect, useState } from "react";

function ProfileCard() {

  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8080/profile/me", {
      withCredentials: true
    })
    .then((res) => setUser(res.data))
    .catch((err) => console.log(err));
  }, []);

  if (!user) {
    return (
      <h3 className="text-center mt-5">
        Loading...
      </h3>
    );
  }

  return (
    <div
      className="container mt-5"
      style={{
        maxWidth: "1150px"
      }}
    >
      <div
        className="shadow"
        style={{
          backgroundColor: "#f5f5f5",
          borderRadius: "25px",
          padding: "30px",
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
          Personal Detail
        </h2>

        <div className="row mb-3">

          <div className="col-md-4">
            <p>
              <strong>Role:</strong>{" "}
              <span style={{ color: "crimson" }}>
                {user.role}
              </span>
            </p>
          </div>

        </div>

        <div className="row">

          <div className="col-md-4 mb-3">
            <p>
              <strong>First Name:</strong>{" "}
              {user.firstName}
            </p>

            <p>
              <strong>Contact:</strong>{" "}
              {user.contact}
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <p>
              <strong>Last Name:</strong>{" "}
              {user.lastName}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {user.address}
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <p>
              <strong>Email Id:</strong>{" "}
              {user.email}
            </p>

            <p>
              <strong>Grade:</strong>{" "}
              {user.grade?.gradeName}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ProfileCard;*/


import axios from "axios";
import React, { useEffect, useState } from "react";

function ProfileCard() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    axios.get(
      "http://localhost:8080/profile/me",
      {
        withCredentials: true
      }
    )
    .then((res) =>
      setUser(res.data)
    )
    .catch((err) =>
      console.log(err)
    );

  }, []);

  if (!user) {

    return (

      <div
        className="container-fluid d-flex justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          background:
          "linear-gradient(to right,#fff,#fde2f3)"
        }}
      >

        <h3
          style={{
            color:"#d63384"
          }}
        >
          Loading...
        </h3>

      </div>

    );
  }

  return (

    <div
      className="container-fluid py-5"
      style={{
        minHeight:"100vh",
        background:
        "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >

      <div className="container">

        <div
          className="card shadow-lg border-0"
          style={{
            borderRadius:"20px"
          }}
        >

          {/* HEADER */}

          <div
            className="text-center text-white py-3"
            style={{
              background:"#d63384",
              borderTopLeftRadius:"20px",
              borderTopRightRadius:"20px"
            }}
          >

            <h2 className="fw-bold m-0">
              Personal Details
            </h2>

          </div>

          <div className="p-5">

            {/* ROLE */}

            <div className="text-center mb-4">

              <span
                className="badge px-4 py-2"
                style={{
                  background:"#d63384",
                  fontSize:"15px"
                }}
              >
                {user.role}
              </span>

            </div>

            <div className="row">

              <div className="col-md-4 mb-4">

                <h6
                  className="fw-bold"
                  style={{
                    color:"#d63384"
                  }}
                >
                  First Name
                </h6>

                <p>{user.firstName}</p>

                <h6
                  className="fw-bold mt-4"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Contact
                </h6>

                <p>{user.contact}</p>

              </div>

              <div className="col-md-4 mb-4">

                <h6
                  className="fw-bold"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Last Name
                </h6>

                <p>{user.lastName}</p>

                <h6
                  className="fw-bold mt-4"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Address
                </h6>

                <p>{user.address}</p>

              </div>

              <div className="col-md-4 mb-4">

                <h6
                  className="fw-bold"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Email
                </h6>

                <p>{user.email}</p>

                <h6
                  className="fw-bold mt-4"
                  style={{
                    color:"#d63384"
                  }}
                >
                  Grade
                </h6>

                <p>{user.grade?.gradeName}</p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default ProfileCard;