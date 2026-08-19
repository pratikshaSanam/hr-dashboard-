import React, { useEffect, useState } from "react";

import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Doughnut, Line } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

function Dashboredcharts() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {

    const loadEmployees = () => {
      const data =
        JSON.parse(localStorage.getItem("employees")) || [];

      setEmployees(data);
    };

    loadEmployees();

    // Listen for changes from other components/tabs
    window.addEventListener("storage", loadEmployees);

    return () => {
      window.removeEventListener("storage", loadEmployees);
    };

  }, []);


  // ==============================
  // DEPARTMENT DISTRIBUTION
  // ==============================

  const departmentCounts = employees.reduce((acc, employee) => {

    const department = employee.department;

    if (department) {
      acc[department] = (acc[department] || 0) + 1;
    }

    return acc;

  }, {});


  const departmentLabels =
    Object.keys(departmentCounts);

  const departmentValues =
    Object.values(departmentCounts);


  const departmentData = {

    labels: departmentLabels,

    datasets: [
      {
        data: departmentValues,

        backgroundColor: [
          "#2563eb",
          "#7c3aed",
          "#14b8a6",
          "#f59e0b",
          "#ef4444",
          "#06b6d4",
          "#ec4899",
          "#84cc16",
        ],

        borderWidth: 0,
      },
    ],
  };


  // ==============================
  // ATTENDANCE DATA
  // ==============================

  const attendanceData = {

    labels: [
      "Dec 2024",
      "Jan 2025",
      "Feb 2025",
      "Mar 2025",
      "Apr 2025",
      "May 2025",
    ],

    datasets: [
      {
        label: "Attendance %",

        data: [
          92,
          93,
          90,
          95,
          94,
          96,
        ],

        borderColor: "#22c55e",

        backgroundColor:
          "rgba(34,197,94,0.15)",

        fill: true,

        tension: 0.4,

        pointRadius: 5,

        pointBackgroundColor: "#22c55e",
      },
    ],
  };


  const attendanceOptions = {

    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {
        display: false,
      },

    },

    scales: {

      y: {
        min: 0,
        max: 100,
      },

    },

  };


  return (

    <div className="container mt-4">

      <div className="row g-4">


        {/* =====================
            Department Chart
        ====================== */}

        <div className="col-lg-4">

          <div className="card shadow-sm border-0 rounded-4">

            <div className="card-body">

              <h5 className="mb-3">
                Department Distribution
              </h5>


              {employees.length === 0 ? (

                <div
                  className="text-center text-muted"
                  style={{
                    height: "250px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  No employee data available
                </div>

              ) : (

                <div
                  style={{
                    height: "250px",
                    width: "250px",
                    margin: "auto",
                  }}
                >

                  <Doughnut
                    data={departmentData}
                    options={{

                      responsive: true,

                      maintainAspectRatio: false,

                      cutout: "60%",

                      plugins: {

                        legend: {
                          position: "right",
                        },

                      },

                    }}
                  />

                </div>

              )}

            </div>

          </div>

        </div>


        {/* =====================
            Attendance Chart
        ====================== */}

        <div className="col-lg-8">

          <div className="card shadow-sm border-0 rounded-4">

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h5>
                  Attendance Trends (Last 6 Months)
                </h5>

                <select className="form-select w-auto">

                  <option>
                    Last 6 Months
                  </option>

                </select>

              </div>


              <div
                style={{
                  height: "250px",
                  width: "100%",
                }}
              >

                <Line
                  data={attendanceData}
                  options={attendanceOptions}
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Dashboredcharts;