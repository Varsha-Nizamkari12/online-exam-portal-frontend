import React from "react";
import { FaUserShield, FaBook, FaClock } from "react-icons/fa";

function FeatureSection() {

  const cardStyle = {
    border: "none",
    borderRadius: "15px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.1)"
  };

  return (

    <div className="container py-5">

      <h2
        className="text-center fw-bold mb-5"
        style={{ color: "#d63384" }}
      >
        Features
      </h2>

      <div className="row g-4">

        <div className="col-md-4">

          <div className="card p-4 text-center" style={cardStyle}>

            <FaUserShield
              size={50}
              className="mx-auto mb-3"
              color="#d63384"
            />

            <h4>Secure Authentication</h4>

            <p>
              Role based login system for Admin, Teachers and Students.
            </p>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-4 text-center" style={cardStyle}>

            <FaBook
              size={50}
              className="mx-auto mb-3"
              color="#d63384"
            />

            <h4>Online Exams</h4>

            <p>
              Conduct secure online examinations with ease.
            </p>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-4 text-center" style={cardStyle}>

            <FaClock
              size={50}
              className="mx-auto mb-3"
              color="#d63384"
            />

            <h4>Time Management</h4>

            <p>
              Auto timer and instant exam submission system.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default FeatureSection;