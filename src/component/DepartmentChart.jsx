import React from "react";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function DepartmentChart({ employees }) {

  const departmentCount = {};

  employees.forEach((emp) => {
    if (departmentCount[emp.department]) {
      departmentCount[emp.department]++;
    } else {
      departmentCount[emp.department] = 1;
    }
  });

  const data = {
    labels: Object.keys(departmentCount),

    datasets: [
      {
        label: "Employees",

        data: Object.values(departmentCount),

        backgroundColor: [
          "#0d6efd",
          "#198754",
          "#ffc107",
          "#dc3545",
          "#6f42c1",
        ],

        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="card shadow h-100 ">
      <div className="card-body">
        <h5 className="text-center mb-3">
          Department Distribution
        </h5>

       <div style={{ height: "150px", width: "100%" }}>
  <Pie data={data}  />
</div>
      </div>
    </div>
  );
}

export default DepartmentChart;