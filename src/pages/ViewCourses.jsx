/*import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

function ViewCourses() {

  const navigate = useNavigate();

  const { gradeId } = useParams();

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    loadCourses();

  }, [gradeId]);

  const loadCourses = async () => {

    try {

      let url = "";

      if (gradeId) {

        url =
        `http://localhost:8080/api/courses/grade/${gradeId}`;

      } else {

        url =
        "http://localhost:8080/api/courses";
      }

      const res = await axios.get(url);

      setCourses(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const deleteCourse = async (id) => {

    const confirmDelete =
      window.confirm("Delete Course?");

    if(confirmDelete){

      await axios.delete(
        `http://localhost:8080/api/courses/${id}`
      );

      loadCourses();
    }
  };

  return (

    <div className="container mt-4">

      <div
        className="text-center text-white py-2 mb-4"
        style={{
          background:"#ef476f",
          borderRadius:"10px"
        }}
      >

        <h3>All Courses</h3>

      </div>

      <div className="table-responsive shadow">

        <table className="table table-bordered text-center">

          <thead
            style={{
              background:"#ef476f",
              color:"white"
            }}
          >

            <tr>

              <th>ID</th>
              <th>Course Name</th>
              <th>Description</th>
              <th>Grade</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {courses.map((c) => (

              <tr key={c.id}>

                <td>{c.id}</td>

                <td>{c.courseName}</td>

                <td>{c.description}</td>

                <td>{c.grade?.gradeName}</td>

                <td>

                  <button
                    className="btn btn-sm me-2 text-white"
                    style={{
                      background:"#ef476f"
                    }}
                    onClick={() =>
                      navigate(
                        `/admin/update-course/${c.id}`
                      )
                    }
                  >
                    Update
                  </button>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() =>
                      deleteCourse(c.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ViewCourses;*/

import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

function ViewCourses() {

  const navigate = useNavigate();

  const { gradeId } = useParams();

  const [courses, setCourses] =
    useState([]);

  useEffect(() => {

    loadCourses();

  }, [gradeId]);

  const loadCourses = async () => {

    try {

      let url = "";

      if (gradeId) {

        url =
          `http://localhost:8080/api/courses/grade/${gradeId}`;

      } else {

        url =
          "http://localhost:8080/api/courses";
      }

      const res = await axios.get(url);

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  const deleteCourse = async (id) => {

    const confirmDelete =
      window.confirm(
        "Delete Course?"
      );

    if (confirmDelete) {

      await axios.delete(
        `http://localhost:8080/api/courses/${id}`
      );

      loadCourses();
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
          All Courses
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

                <th>ID</th>

                <th>Course Name</th>

                <th>Description</th>

                <th>Grade</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                courses.length === 0
                ?

                (

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center"
                    >
                      No Courses Found
                    </td>

                  </tr>

                )

                :

                (

                  courses.map((c) => (

                    <tr key={c.id}>

                      <td>
                        {c.id}
                      </td>

                      <td>
                        {c.courseName}
                      </td>

                      <td>
                        {c.description}
                      </td>

                      <td>
                        {c.grade?.gradeName}
                      </td>

                      <td>

                        <div
                          className="d-flex justify-content-center gap-2"
                        >

                          <button
                            className="btn btn-sm text-white"
                            style={{
                              background:
                                "#d63384"
                            }}
                            onClick={() =>
                              navigate(
                                `/admin/update-course/${c.id}`
                              )
                            }
                          >
                            Update
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              deleteCourse(c.id)
                            }
                          >
                            Delete
                          </button>

                        </div>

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

export default ViewCourses;