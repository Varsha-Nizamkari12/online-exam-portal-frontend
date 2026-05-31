/*import axios from "axios";
import React, { useEffect, useState } from "react";

function TeacherStudents() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/students",
        {
          withCredentials: true
        }
      );

      setStudents(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor: "#ef3b5d",
            color: "white",
            padding: "10px",
            borderRadius: "10px"
          }}
        >
          Students Of My Grade
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Address</th>
            </tr>

          </thead>

          <tbody>

            {students.map((student) => (

              <tr key={student.id}>

                <td>{student.firstName}</td>

                <td>{student.lastName}</td>

                <td>{student.email}</td>

                <td>{student.contact}</td>

                <td>{student.address}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default TeacherStudents;*/



import axios from "axios";
import React, { useEffect, useState } from "react";

function TeacherStudents() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/students",
        {
          withCredentials: true
        }
      );

      setStudents(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="container mt-5">

      <div
        className="card shadow border-0 p-4"
        style={{
          borderRadius: "25px",
          background:
            "linear-gradient(to right,#ffffff,#fde2f3)"
        }}
      >

        <h2
          className="text-center mb-4"
          style={{
            backgroundColor: "#d63384",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "700"
          }}
        >
          Students Of My Grade
        </h2>

        <div className="table-responsive">

          <table className="table table-bordered table-hover">

            <thead
              style={{
                backgroundColor: "#d63384",
                color: "white"
              }}
            >

              <tr>

                <th>First Name</th>

                <th>Last Name</th>

                <th>Email</th>

                <th>Contact</th>

                <th>Address</th>

              </tr>

            </thead>

            <tbody>

              {students.length === 0 ? (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center py-4"
                  >
                    No Students Found
                  </td>

                </tr>

              ) : (

                students.map((student) => (

                  <tr key={student.id}>

                    <td>{student.firstName}</td>

                    <td>{student.lastName}</td>

                    <td>{student.email}</td>

                    <td>{student.contact}</td>

                    <td>{student.address}</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default TeacherStudents;