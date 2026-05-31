/*import axios from "axios";

import React, {
    useEffect,
    useState
} from "react";

function ViewTeachers() {

  const [teachers, setTeachers] =
    useState([]);

  useEffect(() => {

    fetchTeachers();

  }, []);

  const fetchTeachers = async () => {

    try {

        const res = await axios.get(
            "http://localhost:8080/api/users/teachers",
            {
              withCredentials: true
            }
          );
      setTeachers(res.data);

    }

    catch(error) {

      console.log(error);

    }
  };

  const deleteTeacher = async(id) => {

    const confirmDelete =
      window.confirm(
        "Delete this teacher?"
      );

    if(!confirmDelete) {

      return;
    }

    try {
        await axios.delete(
            `http://localhost:8080/api/users/${id}`,
            {
              withCredentials: true
            }
          );

      fetchTeachers();

    }

    catch(error) {

      console.log(error);

    }
  };

  return (

    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2
          className="text-center mb-4"
          style={{
            background:"#d63384",
            color:"white",
            padding:"10px",
            borderRadius:"10px"
          }}
        >
          Teachers
        </h2>

        <table className="table table-bordered">

          <thead
            style={{
              background:"#d63384",
              color:"white"
            }}
          >

            <tr>

              <th>First Name</th>

              <th>Last Name</th>

              <th>Email</th>

              <th>Contact</th>

              <th>Address</th>

              <th>Grade</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              teachers.length === 0
              ?

              (
                <tr>

                  <td
                    colSpan="7"
                    className="text-center"
                  >
                    No Teachers Found
                  </td>

                </tr>
              )

              :

              (

                teachers.map((teacher) => (

                  <tr key={teacher.id}>

                    <td>
                      {
                        teacher.firstName
                      }
                    </td>

                    <td>
                      {
                        teacher.lastName
                      }
                    </td>

                    <td>
                      {
                        teacher.email
                      }
                    </td>

                    <td>
                      {
                        teacher.contact
                      }
                    </td>

                    <td>
                      {
                        teacher.address
                      }
                    </td>

                    <td>
                      {
                        teacher.grade
                        ?.gradeName
                      }
                    </td>

                    <td>

                      <button
                        className="btn btn-danger btn-sm"

                        onClick={() =>
                          deleteTeacher(
                            teacher.id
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
  );
}

export default ViewTeachers;*/

import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

function ViewTeachers() {

  const [teachers, setTeachers] =
    useState([]);

  useEffect(() => {

    fetchTeachers();

  }, []);

  const fetchTeachers = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/api/users/teachers",
        {
          withCredentials: true
        }
      );

      setTeachers(res.data);

    }

    catch(error) {

      console.log(error);

    }
  };

  const deleteTeacher = async(id) => {

    const confirmDelete =
      window.confirm(
        "Delete this teacher?"
      );

    if(!confirmDelete) {

      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/api/users/${id}`,
        {
          withCredentials: true
        }
      );

      alert("Teacher Deleted Successfully");

      fetchTeachers();

    }

    catch(error) {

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
          All Teachers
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

                <th>Email</th>

                <th>Contact</th>

                <th>Address</th>

                <th>Grade</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                teachers.length === 0

                ?

                (

                  <tr>

                    <td
                      colSpan="7"
                      className="text-center"
                    >
                      No Teachers Found
                    </td>

                  </tr>

                )

                :

                (

                  teachers.map((teacher) => (

                    <tr key={teacher.id}>

                      <td>
                        {teacher.firstName}
                      </td>

                      <td>
                        {teacher.lastName}
                      </td>

                      <td>
                        {teacher.email}
                      </td>

                      <td>
                        {teacher.contact}
                      </td>

                      <td>
                        {teacher.address}
                      </td>

                      <td>
                        {
                          teacher.grade
                          ?.gradeName
                        }
                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteTeacher(
                              teacher.id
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

export default ViewTeachers;