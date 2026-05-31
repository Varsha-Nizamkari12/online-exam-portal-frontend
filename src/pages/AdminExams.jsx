/*import axios from "axios";
import React, {
    useEffect,
    useState
} from "react";

import { useNavigate } from "react-router-dom";

function AdminExams() {

  const navigate = useNavigate();

  const [exams, setExams] =
    useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  const fetchExams = async () => {

    try {

      const res = await axios.get(

        "http://localhost:8080/admin/exams",

        {
          withCredentials:true
        }
      );

      setExams(res.data);

    }

    catch(error) {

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
          All Exams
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

              <th>Exam</th>

              <th>Course</th>

              <th>Exam Scheduled</th>

              <th>Added Time</th>

              <th>Added By</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              exams.map((exam) => (

                <tr key={exam.id}>

                  <td>
                    {exam.examName}
                  </td>

                  <td>
                    {
                      exam.course
                      ?.courseName
                    }
                  </td>

                  <td>

                    {
                      new Date(
                        exam.startTime
                      ).toLocaleString()
                    }

                    {" - "}

                    {
                      new Date(
                        exam.endTime
                      ).toLocaleString()
                    }

                  </td>

                  <td>

                    {
                      new Date(
                        exam.createdAt
                      ).toLocaleString()
                    }

                  </td>

                  <td>
                    {exam.addedBy}
                  </td>

                  <td>

                    <button
                      className="btn btn-danger btn-sm"

                      onClick={() =>

                        navigate(
                          `/admin/view-questions/${exam.id}`
                        )
                      }
                    >
                      View Questions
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

export default AdminExams;*/

import axios from "axios";
import React, {
  useEffect,
  useState
} from "react";

import { useNavigate } from "react-router-dom";

function AdminExams() {

  const navigate = useNavigate();

  const [exams, setExams] =
    useState([]);

  useEffect(() => {

    fetchExams();

  }, []);

  const fetchExams = async () => {

    try {

      const res = await axios.get(
        "http://localhost:8080/admin/exams",
        {
          withCredentials: true
        }
      );

      setExams(res.data);

    }

    catch (error) {

      console.log(error);

    }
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

            <h3 className="fw-bold m-0">
              All Exams
            </h3>

          </div>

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

                  <th>Exam</th>

                  <th>Course</th>

                  <th>Exam Scheduled</th>

                  <th>Added Time</th>

                  <th>Added By</th>

                  <th>Action</th>

                </tr>

              </thead>

              <tbody>

                {
                  exams.length === 0
                  ?

                  (
                    <tr>

                      <td
                        colSpan="6"
                        className="text-center"
                      >
                        No Exams Found
                      </td>

                    </tr>
                  )

                  :

                  (

                    exams.map((exam) => (

                      <tr key={exam.id}>

                        <td>
                          {exam.examName}
                        </td>

                        <td>
                          {
                            exam.course
                            ?.courseName
                          }
                        </td>

                        <td>

                          {
                            new Date(
                              exam.startTime
                            ).toLocaleString()
                          }

                          {" - "}

                          {
                            new Date(
                              exam.endTime
                            ).toLocaleString()
                          }

                        </td>

                        <td>

                          {
                            new Date(
                              exam.createdAt
                            ).toLocaleString()
                          }

                        </td>

                        <td>
                          {exam.addedBy}
                        </td>

                        <td>

                          <button
                            className="btn text-white btn-sm"

                            style={{
                              background: "#d63384",
                              borderRadius: "8px"
                            }}

                            onClick={() =>
                              navigate(
                                `/admin/view-questions/${exam.id}`
                              )
                            }
                          >
                            View Questions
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

    </div>
  );
}

export default AdminExams;

