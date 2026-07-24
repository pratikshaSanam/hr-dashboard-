import React from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function SalaryDepartmentChart({ employees }) {

  const salaryData = {};

  employees.forEach((emp) => {
    const dept = emp.department;
    const salary = Number(emp.salary);

    if (salaryData[dept]) {
      salaryData[dept] += salary;
    } else {
      salaryData[dept] = salary;
    }
  });

  const data = {
    labels: Object.keys(salaryData),

    datasets: [
      {
        label: "Total Salary (₹)",

        data: Object.values(salaryData),

        backgroundColor: [
          "#0d6efd",
          "#198754",
          "#ffc107",
          "#dc3545",
          "#6f42c1",
        ],

        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        display: false,
      },

      title: {
        display: true,
        text: "Salary by Department",
      },
    },

    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="card shadow h-100">
      <div className="card-body">

        <Bar
          data={data}
          options={options}
        />

      </div>
    </div>
  );
}

export default SalaryDepartmentChart;