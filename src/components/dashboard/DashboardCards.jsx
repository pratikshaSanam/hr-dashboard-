import React, { useEffect, useState } from "react";
import "./DashboardCards.css";

function DashboardCards() {

  const [employees, setEmployees] = useState([]);

  // Load employees from localStorage
  const loadEmployees = () => {
    const data =
      JSON.parse(localStorage.getItem("employees")) || [];

    setEmployees(data);
  };

  useEffect(() => {
    loadEmployees();

    // Listen for changes from other components/tabs
    window.addEventListener("storage", loadEmployees);

    return () => {
      window.removeEventListener("storage", loadEmployees);
    };
  }, []);


  // ==========================
  // TOTAL EMPLOYEES
  // ==========================

  const totalEmployees = employees.length;


  // ==========================
  // TOTAL DEPARTMENTS
  // ==========================

  const departments = [
    ...new Set(
      employees
        .map((emp) => emp.department)
        .filter(Boolean)
    ),
  ];

  const totalDepartments = departments.length;


  // ==========================
  // NEW JOINERS
  // Current month
  // ==========================

  const currentDate = new Date();

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const newJoiners = employees.filter((emp) => {

    if (!emp.joiningDate) return false;

    const joiningDate = new Date(emp.joiningDate);

    return (
      joiningDate.getMonth() === currentMonth &&
      joiningDate.getFullYear() === currentYear
    );

  }).length;


  // ==========================
  // AVERAGE SALARY
  // ==========================

  const totalSalary = employees.reduce(
    (total, emp) =>
      total + Number(emp.salary || 0),
    0
  );

  const averageSalary =
    employees.length > 0
      ? Math.round(totalSalary / employees.length)
      : 0;


  // ==========================
  // AVERAGE PERFORMANCE
  // ==========================

  const totalPerformance = employees.reduce(
    (total, emp) =>
      total + Number(emp.performance || 0),
    0
  );

  const averagePerformance =
    employees.length > 0
      ? (
          totalPerformance / employees.length
        ).toFixed(1)
      : "0.0";


  return (

    <div className="row g-3">

      {/* TOTAL EMPLOYEES */}

      <div className="col-lg-2 col-md-4 col-sm-6">

        <div className="card dashboard-card p-3">

          <div className="d-flex align-items-center">

            <div className="icon-box purple">
              <i className="bi bi-people-fill"></i>
            </div>

            <div className="ms-3">

              <div className="title">
                Total Employees
              </div>

              <div className="value">
                {totalEmployees}
              </div>

            </div>

          </div>

          <div className="status text-success mt-3">
            <i className="bi bi-people"></i>{" "}
            Current employees
          </div>

        </div>

      </div>


      {/* DEPARTMENTS */}

      <div className="col-lg-2 col-md-4 col-sm-6">

        <div className="card dashboard-card p-3">

          <div className="d-flex align-items-center">

            <div className="icon-box blue">
              <i className="bi bi-building"></i>
            </div>

            <div className="ms-3">

              <div className="title">
                Departments
              </div>

              <div className="value">
                {totalDepartments}
              </div>

            </div>

          </div>

          <div className="status text-secondary mt-3">
            Unique departments
          </div>

        </div>

      </div>


      {/* PRESENT TODAY */}

      <div className="col-lg-2 col-md-4 col-sm-6">

        <div className="card dashboard-card p-3">

          <div className="d-flex align-items-center">

            <div className="icon-box green">
              <i className="bi bi-person-check-fill"></i>
            </div>

            <div className="ms-3">

              <div className="title">
                Present Today
              </div>

              <div className="value">
                -
              </div>

            </div>

          </div>

          <div className="status text-secondary mt-3">
            Attendance data required
          </div>

        </div>

      </div>


      {/* NEW JOINERS */}

      <div className="col-lg-2 col-md-4 col-sm-6">

        <div className="card dashboard-card p-3">

          <div className="d-flex align-items-center">

            <div className="icon-box orange">
              <i className="bi bi-person-plus-fill"></i>
            </div>

            <div className="ms-3">

              <div className="title">
                New Joiners
              </div>

              <div className="value">
                {newJoiners}
              </div>

            </div>

          </div>

          <div className="status text-success mt-3">
            This month
          </div>

        </div>

      </div>


      {/* AVERAGE SALARY */}

      <div className="col-lg-2 col-md-4 col-sm-6">

        <div className="card dashboard-card p-3">

          <div className="d-flex align-items-center">

            <div className="icon-box pink">
              <i className="bi bi-currency-rupee"></i>
            </div>

            <div className="ms-3">

              <div className="title">
                Avg. Salary
              </div>

              <div className="value fs-4">

                ₹{averageSalary.toLocaleString("en-IN")}

              </div>

            </div>

          </div>

          <div className="status text-success mt-3">
            Based on employees
          </div>

        </div>

      </div>


      {/* PERFORMANCE */}

      <div className="col-lg-2 col-md-4 col-sm-6">

        <div className="card dashboard-card p-3">

          <div className="d-flex align-items-center">

            <div className="icon-box indigo">
              <i className="bi bi-star-fill"></i>
            </div>

            <div className="ms-3">

              <div className="title">
                Performance
              </div>

              <div className="value fs-4">
                {averagePerformance} / 5
              </div>

            </div>

          </div>

          <div className="status text-success mt-3">
            Average rating
          </div>

        </div>

      </div>

    </div>

  );
}

export default DashboardCards;