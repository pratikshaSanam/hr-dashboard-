import React from "react";

function TotalEmploye({ employees }) {
  return (
    <div className="card shadow h-100">
      <div className="card-body text-center">
        <h5 className="card-title">👨‍💼 Total Employees</h5>

         <div style={{ height: "150px", width: "100%" }}>
            {employees.length}
        </div>

        <p className="text-muted mb-0">
          Total Registered Employees
        </p>
      </div>
    </div>
  );
}

export default TotalEmploye;