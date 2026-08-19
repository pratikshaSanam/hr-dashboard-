import React from "react";
import { useNavigate } from "react-router-dom";
import "../component/Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  return (
   
    <nav
      id="sidebarMenu"
      className="col-md-2 col-lg-2 bg-dark sidebar collapse d-md-block position-sticky"
      style={{ top: "48px", height: "calc(100vh - 56px)" }}
    >
      <ul className="nav flex-column mt-3">

        <li className="nav-item mb-2">
          <button
            className="btn w-100 text-start text-white active-menu"
            onClick={() => navigate("/")}
          >
            <i className="bi bi-grid me-2"></i>
            Dashboard
          </button>
        </li>

        <small className="text-secondary px-3 mb-2">
          EMPLOYEE
        </small>

        <li className="nav-item">

          <button
            className="btn w-100 text-start text-white d-flex justify-content-between align-items-center"
            data-bs-toggle="collapse"
            data-bs-target="#employeeMenu"
          >
            <span>
              <i className="bi bi-people me-2"></i>
              Employees
            </span>

            <i className="bi bi-chevron-down"></i>
          </button>

          <div className="collapse show" id="employeeMenu">

            <button
              className="btn w-100 text-start text-light ps-5 py-2"
             onClick={() => navigate("/employees")}
            >
              <i className="bi bi-list-ul me-2"></i>
              Employee List
            </button>

            <button
              className="btn w-100 text-start text-light ps-5 py-2"
              onClick={() => navigate("/employees/add")}
            >
              <i className="bi bi-plus-lg me-2"></i>
              Add Employee
            </button>

          </div>

        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white">
            <i className="bi bi-building me-2"></i>
            Departments
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white">
            <i className="bi bi-person-badge me-2"></i>
            Designations
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white d-flex justify-content-between">
            <span>
              <i className="bi bi-clock me-2"></i>
              Attendance
            </span>

            <i className="bi bi-chevron-right"></i>
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white d-flex justify-content-between">
            <span>
              <i className="bi bi-bar-chart me-2"></i>
              Performance
            </span>

            <i className="bi bi-chevron-right"></i>
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white">
            <i className="bi bi-folder2-open me-2"></i>
            Documents
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white d-flex justify-content-between">
            <span>
              <i className="bi bi-file-earmark-text me-2"></i>
              Reports
            </span>

            <i className="bi bi-chevron-right"></i>
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white">
            <i className="bi bi-gear me-2"></i>
            Settings
          </button>
        </li>

        <li className="nav-item">
          <button className="btn w-100 text-start text-white">
            <i className="bi bi-person me-2"></i>
            Users
          </button>
        </li>

      </ul>
    </nav>
  );
}

export default Sidebar;