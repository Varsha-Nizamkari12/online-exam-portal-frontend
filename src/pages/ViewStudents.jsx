/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

function ViewStudents() {

  const [students, setStudents] =
    useState([]);

  useEffect(() => {

    fetchStudents();

  }, []);

  const fetchStudents = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/api/users/students",

        {
          withCredentials: true
        }
      );

      setStudents(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  const deleteStudent = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this student?"
      );

    if (!confirmDelete) {

      return;
    }

    try {

      await axios.delete(

        `http://localhost:8080/api/users/${id}`,

        {
          withCredentials: true
        }
      );

      fetchStudents();

    }

    catch (error) {

      console.log(error);

    }
  };

  return (

    <div className="container mt-4">

      <div
        className="text-center text-white py-2 mb-3"
        style={{
          background:"#ef3b5d",
          borderRadius:"10px"
        }}
      >

        <h3 className="fw-bold">
          All Students
        </h3>

      </div>

      <div className="table-responsive">

        <table
          className="table table-bordered text-center shadow"
        >

          <thead
            style={{
              background:"#ef3b5d",
              color:"white"
            }}
          >

            <tr>

              <th>First Name</th>

              <th>Last Name</th>

              <th>Email Id</th>

              <th>Phone No</th>

              <th>Address</th>

              <th>Grade</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              students.map((student) => (

                <tr key={student.id}>

                  <td>
                    {student.firstName}
                  </td>

                  <td>
                    {student.lastName}
                  </td>

                  <td>
                    {student.email}
                  </td>

                  <td>
                    {student.contact}
                  </td>

                  <td>
                    {student.address}
                  </td>

                  <td>
                    {
                      student.grade
                      ?.gradeName
                    }
                  </td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"

                      onClick={() =>
                        deleteStudent(
                          student.id
                        )
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default ViewStudents;*/

import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

function ViewStudents() {

  const [students, setStudents] =
    useState([]);

  useEffect(() => {

    fetchStudents();

  }, []);

  const fetchStudents = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/api/users/students",

        {
          withCredentials: true
        }
      );

      setStudents(res.data);

    }

    catch (error) {

      console.log(error);

    }
  };

  const deleteStudent = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this student?"
      );

    if (!confirmDelete) {

      return;
    }

    try {

      await axios.delete(

        `http://localhost:8080/api/users/${id}`,

        {
          withCredentials: true
        }
      );

      alert("Student Deleted Successfully");

      fetchStudents();

    }

    catch (error) {

      console.log(error);

      alert("Delete Failed");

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
            background: "#d63384",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "700"
          }}
        >
          All Students
        </h2>

        <div className="table-responsive">

          <table
            className="table table-bordered table-hover text-center"
          >

            <thead
              style={{
                background: "#d63384",
                color: "white"
              }}
            >

              <tr>

                <th>First Name</th>

                <th>Last Name</th>

                <th>Email Id</th>

                <th>Phone No</th>

                <th>Address</th>

                <th>Grade</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                students.length === 0
                ?

                (

                  <tr>

                    <td
                      colSpan="7"
                      className="text-center"
                    >
                      No Students Found
                    </td>

                  </tr>

                )

                :

                (

                  students.map((student) => (

                    <tr key={student.id}>

                      <td>
                        {student.firstName}
                      </td>

                      <td>
                        {student.lastName}
                      </td>

                      <td>
                        {student.email}
                      </td>

                      <td>
                        {student.contact}
                      </td>

                      <td>
                        {student.address}
                      </td>

                      <td>
                        {
                          student.grade
                          ?.gradeName
                        }
                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteStudent(
                              student.id
                            )
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))
                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default ViewStudents;
