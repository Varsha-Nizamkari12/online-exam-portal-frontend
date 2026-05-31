import React from "react";

function About() {
  return (
    <div className="container py-5">

      <h1
        className="text-center mb-4"
        style={{ color:"#d63384" }}
      >
        About Online Examination Portal
      </h1>

      <p className="lead text-center">
        Online Examination Portal is a smart and secure
        platform designed to simplify examination
        management for Admins, Teachers and Students.
      </p>

      <div className="mt-5">

        <h3 style={{ color:"#d63384" }}>
          Our Mission
        </h3>

        <p>
          To provide a secure, efficient and user-friendly
          examination system that helps educational
          institutions conduct online assessments easily.
        </p>

        <h3 style={{ color:"#d63384" }}>
          Features
        </h3>

        <ul>
          <li>Role Based Authentication</li>
          <li>Online Exam Management</li>
          <li>Automatic Result Generation</li>
          <li>Leaderboard System</li>
          <li>Analytics Dashboard</li>
          <li>Performance Tracking</li>
        </ul>

      </div>

    </div>
  );
}

export default About;