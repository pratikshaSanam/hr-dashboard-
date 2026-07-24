import React from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function TotalEmployeeChart({ employees }) {

  const data = {
    labels: ["Employees"],

    datasets: [
      {
        label: "Total Employees",
        data: [employees.length],
        backgroundColor: "#0d6efd",
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,

    plugins: {
      legend: {
        display: false,
      },
    },

    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="card shadow">
      <div className="card-body">
        <h5 className="text-center mb-3">
          Total Employees
        </h5>

        <Bar
          data={data}
          options={options}
        />
      </div>
    </div>
  );
}

export default TotalEmployeeChart;