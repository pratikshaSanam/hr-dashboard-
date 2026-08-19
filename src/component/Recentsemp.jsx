import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Recentsemp() {

  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 4;

  // Get employees from Local Storage
  useEffect(() => {

    const savedEmployees =
      JSON.parse(localStorage.getItem("employees")) || [];

    setEmployees(savedEmployees);

  }, []);


  /*
    Recent Employees

    We take the LAST employees from the array.

    Example:

    EMP001
    EMP002
    EMP003
    EMP004
    EMP005

    Recent employees will be:

    EMP005
    EMP004
    EMP003
    EMP002
  */

  const recentEmployees = [...employees].reverse();


  // Pagination
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const currentRecords = recentEmployees.slice(
    firstIndex,
    lastIndex
  );

  const totalPages = Math.ceil(
    recentEmployees.length / recordsPerPage
  );


  return (

    <div className="card shadow-sm border-0 rounded-4">

      <div className="card-body">

        {/* Header */}

        <div className="d-flex justify-content-between align-items-center mb-3">

          <div>
            <h5 className="mb-1">
              Recent Employees
            </h5>

            <small className="text-muted">
              Recently added employees
            </small>
          </div>

          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => navigate("/employees")}
          >
            View All
          </button>

        </div>


        {/* Table */}

        <div className="table-responsive">

          <table className="table table-hover align-middle">

            <thead className="table-light">

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Department</th>

                <th>Designation</th>

                <th>Joining</th>

                <th>Attendance</th>

                <th>Performance</th>

                <th>Action</th>

              </tr>

            </thead>


            <tbody>

              {currentRecords.length > 0 ? (

                currentRecords.map((emp) => (

                  <tr key={emp.id}>

                    {/* Employee ID */}

                    <td>
                      <strong>
                        {emp.employeeId}
                      </strong>
                    </td>


                    {/* Name */}

                    <td>
                      {emp.name}
                    </td>


                    {/* Department */}

                    <td>
                      {emp.department}
                    </td>


                    {/* Designation */}

                    <td>
                      {emp.designation}
                    </td>


                    {/* Joining Date */}

                    <td>
                      {emp.joiningDate}
                    </td>


                    {/* Attendance */}

                    <td>

                      <span className="badge bg-success">

                        {emp.attendance}%

                      </span>

                    </td>


                    {/* Performance */}

                    <td>

                      ⭐ {emp.performance}

                    </td>


                    {/* Actions */}

                    <td>

                      <button
                        className="btn btn-primary btn-sm me-1"
                        title="View"
                      >
                        <i className="bi bi-eye"></i>
                      </button>


                      <button
                        className="btn btn-warning btn-sm me-1"
                        title="Edit"
                      >
                        <i className="bi bi-pencil"></i>
                      </button>


                      <button
                        className="btn btn-danger btn-sm"
                        title="Delete"
                      >
                        <i className="bi bi-trash"></i>
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="8"
                    className="text-center py-5 text-muted"
                  >

                    <i className="bi bi-people fs-2 d-block mb-2"></i>

                    No employees added yet.

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>


        {/* Pagination */}

        {recentEmployees.length > recordsPerPage && (

          <nav className="mt-3">

            <ul className="pagination justify-content-end mb-0">


              {/* Previous */}

              <li
                className={`page-item ${
                  currentPage === 1
                    ? "disabled"
                    : ""
                }`}
              >

                <button
                  className="page-link"
                  onClick={() =>
                    setCurrentPage(
                      currentPage - 1
                    )
                  }
                >

                  Previous

                </button>

              </li>


              {/* Page Numbers */}

              {[...Array(totalPages)].map(
                (_, index) => (

                  <li
                    key={index}
                    className={`page-item ${
                      currentPage === index + 1
                        ? "active"
                        : ""
                    }`}
                  >

                    <button
                      className="page-link"
                      onClick={() =>
                        setCurrentPage(
                          index + 1
                        )
                      }
                    >

                      {index + 1}

                    </button>

                  </li>

                )
              )}


              {/* Next */}

              <li
                className={`page-item ${
                  currentPage === totalPages
                    ? "disabled"
                    : ""
                }`}
              >

                <button
                  className="page-link"
                  onClick={() =>
                    setCurrentPage(
                      currentPage + 1
                    )
                  }
                >

                  Next

                </button>

              </li>

            </ul>

          </nav>

        )}

      </div>

    </div>

  );

}

export default Recentsemp;