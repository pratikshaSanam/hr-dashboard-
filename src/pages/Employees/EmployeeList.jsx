import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeViewModal from "../../components/employees/EmployeeViewModal";
import Pagination from "../../components/common/Pagination";
import usePagination from "../../hooks/usePagination";

function EmployeeList() {

  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);


  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("employees")) || [];

    setEmployees(data);
  }, []);


  const deleteEmployee = (id) => {

    if (window.confirm("Delete this employee?")) {

      const updated = employees.filter(
        (emp) => emp.id !== id
      );

      setEmployees(updated);

      localStorage.setItem(
        "employees",
        JSON.stringify(updated)
      );
    }
  };


  // 1. Filter employees
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );


  // 2. Pagination
  const {
    currentPage,
    setCurrentPage,
    totalPages,
    currentItems,
  } = usePagination(filteredEmployees, 5);


  // View employee
  const handleCloseView = () => {
    setShowViewModal(false);
    setSelectedEmployee(null);
  };


  const handleView = (employee) => {
    setSelectedEmployee(employee);
    setShowViewModal(true);
  };

  return (
    <div className="container-fluid">

      {/* Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <small className="text-muted">
            Dashboard / Employees
          </small>

          <h2 className="fw-bold">
            Employee List
          </h2>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/employees/add")}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add Employee
        </button>

      </div>

      {/* Search */}

      <div className="card shadow-sm border-0 rounded-4 mb-4">

        <div className="card-body">

          <div className="row">

            <div className="col-md-4">

              <input
                type="text"
  className="form-control"
  placeholder="Search Employee..."
  value={search}
  onChange={(e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  }}
              />

            </div>

          </div>

        </div>

      </div>

      {/* Table */}

      <div className="card shadow-sm border-0 rounded-4">

        <div className="card-body">

          <div className="table-responsive">

            <table className="table table-hover align-middle">

              <thead className="table-light">

                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Salary</th>
                  <th>Joining</th>
                  <th>Attendance</th>
                  <th>Performance</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {currentItems.length > 0 ? (

  currentItems.map((emp) => (

                    <tr key={emp.id}>

                      <td>{emp.employeeId}</td>

                      <td>{emp.name}</td>

                      <td>{emp.email}</td>

                      <td>{emp.department}</td>

                      <td>{emp.designation}</td>

                      <td>₹{emp.salary}</td>

                      <td>{emp.joiningDate}</td>

                      <td>{emp.attendance}%</td>

                      <td>

                        <span className="badge bg-success">
                          {emp.performance}
                        </span>

                      </td>

                      <td>
  {/* View */}
  <button
    className="btn btn-sm btn-info me-2"
    onClick={() => handleView(emp)}
  
  >
    <i className="bi bi-eye"></i>
  </button>

  {/* Edit */}
  <button
    className="btn btn-sm btn-warning me-2"
     onClick={() => navigate(`/employees/edit/${emp.id}`)}
  >
    <i className="bi bi-pencil"></i>
  </button>

  {/* Delete */}
  <button
    className="btn btn-sm btn-danger"
    onClick={() => deleteEmployee(emp.id)}
  >
    <i className="bi bi-trash"></i>
  </button>
</td>

                    </tr>

                  ))
                ) : (

                  <tr>

                    <td
                      colSpan="10"
                      className="text-center py-5"
                    >
                      No Employees Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>
         <Pagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={setCurrentPage}
/>

          </div>

        </div>

      </div>

    <EmployeeViewModal
        employee={selectedEmployee}
        show={showViewModal}
        onClose={handleCloseView}
      />

    </div>
  );
}

export default EmployeeList;
