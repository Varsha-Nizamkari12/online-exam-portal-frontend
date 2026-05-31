/*import axios from "axios";
import React, { useEffect, useState } from "react";

function TeacherCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/courses",
        {
          withCredentials: true
        }
      );

      setCourses(res.data);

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
          My Grade Courses
        </h2>

        <table className="table table-bordered">

          <thead className="table-danger">

            <tr>
              <th>Course Id</th>
              <th>Course Name</th>
              <th>Description</th>
              <th>Grade</th>
            </tr>

          </thead>

          <tbody>

            {courses.map((course) => (

              <tr key={course.id}>

                <td>{course.id}</td>

                <td>{course.courseName}</td>

                <td>{course.courseDescription}</td>

                <td>
                  {course.grade?.gradeName}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default TeacherCourses;*/

/*import axios from "axios";
import React, { useEffect, useState } from "react";

function TeacherCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    fetchCourses();

  }, []);

  // FETCH COURSES OF TEACHER GRADE
  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/courses",
        {
          withCredentials: true
        }
      );

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE COURSE
  const deleteCourse = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/admin/delete-course/${id}`,
        {
          withCredentials: true
        }
      );

      alert("Course Deleted Successfully");

      fetchCourses();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };

  // UPDATE COURSE
  const updateCourse = (id) => {

    window.location.href =
      `/admin/update-course/${id}`;
  };

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth: "1200px"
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
            backgroundColor: "#198754",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "600"
          }}
        >
          My Grade Courses
        </h2>

        {courses.length === 0 ? (

          <h4 className="text-center text-muted mt-4">
            No Courses Found
          </h4>

        ) : (

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead
                style={{
                  backgroundColor: "#198754",
                  color: "white"
                }}
              >

                <tr>

                  <th>Course Id</th>

                  <th>Course Name</th>

                  <th>Description</th>

                  <th>Grade</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {courses.map((course) => (

                  <tr key={course.id}>

                    <td>{course.id}</td>

                    <td>{course.courseName}</td>

                    <td>
                      {course.courseDescription}
                    </td>

                    <td>
                      {course.grade?.gradeName}
                    </td>

                    <td>

                      <div className="d-flex gap-2">

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() =>
                            updateCourse(course.id)
                          }
                        >
                          Update
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteCourse(course.id)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default TeacherCourses;*/



/*import axios from "axios";
import React, { useEffect, useState } from "react";

function TeacherCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    fetchCourses();

  }, []);

  // FETCH COURSES
  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/courses",
        {
          withCredentials: true
        }
      );

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE COURSE
  const deleteCourse = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/admin/delete-course/${id}`,
        {
          withCredentials: true
        }
      );

      alert("Course Deleted Successfully");

      fetchCourses();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };

  // UPDATE COURSE
  const updateCourse = (id) => {

    window.location.href =
      `/admin/update-course/${id}`;
  };

  return (

    <div
      className="container mt-5"
      style={{
        maxWidth: "1200px"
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
            backgroundColor: "#ef3b5d",
            color: "white",
            padding: "12px",
            borderRadius: "12px",
            fontWeight: "600"
          }}
        >
          My Grade Courses
        </h2>

        {courses.length === 0 ? (

          <h4 className="text-center text-muted mt-4">
            No Courses Found
          </h4>

        ) : (

          <div className="table-responsive">

            <table className="table table-bordered table-hover">

              <thead
                className="table-danger"
              >

                <tr>

                  <th>Course Id</th>

                  <th>Course Name</th>

                  <th>Description</th>

                  <th>Grade</th>

                  <th>Actions</th>

                </tr>

              </thead>

              <tbody>

                {courses.map((course) => (

                  <tr key={course.id}>

                    <td>{course.id}</td>

                    <td>{course.courseName}</td>

                    <td>
                      {course.description}
                    </td>

                    <td>
                      {course.grade?.gradeName}
                    </td>

                    <td>

                      <div className="d-flex gap-2">

                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() =>
                            updateCourse(course.id)
                          }
                        >
                          Update
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            deleteCourse(course.id)
                          }
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default TeacherCourses;*/

import axios from "axios";
import React, { useEffect, useState } from "react";

function TeacherCourses() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {

    fetchCourses();

  }, []);

  // FETCH COURSES

  const fetchCourses = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/teacher/courses",
        {
          withCredentials: true
        }
      );

      setCourses(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  // DELETE COURSE

  const deleteCourse = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) {

      return;

    }

    try {

      await axios.delete(
        `http://localhost:8080/admin/delete-course/${id}`,
        {
          withCredentials: true
        }
      );

      alert("Course Deleted Successfully");

      fetchCourses();

    } catch (error) {

      console.log(error);

      alert("Delete Failed");

    }
  };

  // UPDATE COURSE

  const updateCourse = (id) => {

    window.location.href =
      `/admin/update-course/${id}`;
  };

  return (

    <div
      className="container-fluid py-5"
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right,#fff,#fde2f3)"
      }}
    >

      <div className="container">

        <div
          className="card shadow-lg border-0 p-4"
          style={{
            borderRadius: "20px"
          }}
        >

          <div
            className="text-center text-white py-3 mb-4"
            style={{
              background: "#d63384",
              borderRadius: "12px"
            }}
          >

            <h2 className="fw-bold m-0">
              My Grade Courses
            </h2>

          </div>

          {
            courses.length === 0 ? (

              <h4 className="text-center text-muted mt-4">
                No Courses Found
              </h4>

            ) : (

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

                      <th>Course Id</th>

                      <th>Course Name</th>

                      <th>Description</th>

                      <th>Grade</th>

                      <th>Actions</th>

                    </tr>

                  </thead>

                  <tbody>

                    {
                      courses.map((course) => (

                        <tr key={course.id}>

                          <td>
                            {course.id}
                          </td>

                          <td>
                            {course.courseName}
                          </td>

                          <td>
                            {course.description}
                          </td>

                          <td>
                            {course.grade?.gradeName}
                          </td>

                          <td>

                            <div className="d-flex gap-2 justify-content-center">

                              <button
                                className="btn btn-sm text-white"
                                style={{
                                  background: "#d63384",
                                  border: "none"
                                }}
                                onClick={() =>
                                  updateCourse(course.id)
                                }
                              >
                                Update
                              </button>

                              <button
                                className="btn btn-sm text-white"
                                style={{
                                  background: "#c2185b",
                                  border: "none"
                                }}
                                onClick={() =>
                                  deleteCourse(course.id)
                                }
                              >
                                Delete
                              </button>

                            </div>

                          </td>

                        </tr>

                      ))
                    }

                  </tbody>

                </table>

              </div>

            )
          }

        </div>

      </div>

    </div>

  );
}

export default TeacherCourses;