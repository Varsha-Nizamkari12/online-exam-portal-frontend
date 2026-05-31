import React from "react";

function Contact() {

  return (

    <div className="container py-5">

      <h1
        className="text-center mb-4"
        style={{ color:"#d63384" }}
      >
        Contact Us
      </h1>

      <div
        className="card shadow p-4"
        style={{ borderRadius:"20px" }}
      >

        <h4>Email</h4>
        <p>support@examportal.com</p>

        <h4>Phone</h4>
        <p>+91 9876543210</p>

        <h4>Address</h4>
        <p>
          Hyderabad, Telangana, India
        </p>

      </div>

    </div>
  );
}

export default Contact;