/*import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

function ViewGrades() {

  const navigate = useNavigate();

  const [grades, setGrades]
      = useState([]);

  useEffect(() => {

    loadGrades();

  }, []);

  const loadGrades = async () => {

    const res = await axios.get(
      "http://localhost:8080/api/grades"
    );

    setGrades(res.data);
  };

  const deleteGrade = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure to delete?"
    );

    if(confirmDelete){

      await axios.delete(
        `http://localhost:8080/api/grades/${id}`
      );

      loadGrades();
    }
  };

  return (

    <div className="container mt-4">

      <div
        className="text-center text-white py-2 mb-3"
        style={{
          background:"#e83e5f",
          borderRadius:"10px"
        }}
      >

        <h3 className="fw-bold">
          All Grades
        </h3>

      </div>

      <div className="table-responsive">

        <table
          className="table table-bordered text-center shadow"
        >

          <thead
            style={{
              background:"#e83e5f",
              color:"white"
            }}
          >

            <tr>

              <th>Grade Id</th>

              <th>Grade Name</th>

              <th>Description</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {grades.map((g)=>(

              <tr key={g.id}>

                <td>{g.id}</td>

                <td>{g.gradeName}</td>

                <td>{g.description}</td>

                <td>

                  <button
                    className="btn btn-sm text-white me-2"
                    style={{
                      background:"#ff5c77"
                    }}
                    onClick={()=>
                      navigate(
                        `/admin/update-grade/${g.id}`
                      )
                    }
                  >
                    Update
                  </button>

                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={()=>
                      deleteGrade(g.id)
                    }
                  >
                    Delete
                  </button>
                  <Link
  to={`/admin/view-courses/${g.id}`}
  className="btn btn-sm text-white"
  style={{ background:"#ff5c77" }}
>
  Courses
</Link>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default ViewGrades;*/


import axios from "axios";

import React, {
  useEffect,
  useState
} from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

function ViewGrades() {

  const navigate = useNavigate();

  const [grades, setGrades] =
    useState([]);

  useEffect(() => {

    loadGrades();

  }, []);

  const loadGrades = async () => {

    const res = await axios.get(
      "http://localhost:8080/api/grades"
    );

    setGrades(res.data);
  };

  const deleteGrade = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure to delete?"
      );

    if (confirmDelete) {

      await axios.delete(
        `http://localhost:8080/api/grades/${id}`
      );

      loadGrades();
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
          All Grades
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

                <th>Grade Id</th>

                <th>Grade Name</th>

                <th>Description</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                grades.length === 0
                ?

                (

                  <tr>

                    <td
                      colSpan="4"
                      className="text-center"
                    >
                      No Grades Found
                    </td>

                  </tr>

                )

                :

                (

                  grades.map((g) => (

                    <tr key={g.id}>

                      <td>
                        {g.id}
                      </td>

                      <td>
                        {g.gradeName}
                      </td>

                      <td>
                        {g.description}
                      </td>

                      <td>

                        <div
                          className="d-flex justify-content-center gap-2 flex-wrap"
                        >

                          <button
                            className="btn btn-sm text-white"
                            style={{
                              background:
                                "#d63384"
                            }}
                            onClick={() =>
                              navigate(
                                `/admin/update-grade/${g.id}`
                              )
                            }
                          >
                            Update
                          </button>

                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>
                              deleteGrade(g.id)
                            }
                          >
                            Delete
                          </button>

                          <Link
                            to={`/admin/view-courses/${g.id}`}
                            className="btn btn-sm text-white"
                            style={{
                              background:
                                "#ff69b4"
                            }}
                          >
                            Courses
                          </Link>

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

export default ViewGrades;