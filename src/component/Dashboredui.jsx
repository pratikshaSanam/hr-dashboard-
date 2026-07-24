import React from "react";
import EmpTable from "./EmpTable";
import  { useState, useEffect } from "react";
import EmpForm from "./Empform";
import DepartmentChart from "./DepartmentChart";
import SalaryDepartmentChart from "./SalaryDepartmentChart";
import TotalEmployeeChart from "./TotalEmployeeChart";



function Dashboredui() {
const [editingEmployee, setEditingEmployee] = useState(null);
const [showForm, setShowForm] = useState(false);
  const [employees, setEmployees] = useState(() => {
  const savedEmployees = localStorage.getItem("employees");

  return savedEmployees ? JSON.parse(savedEmployees) : [];
});

useEffect(() => {
  localStorage.setItem("employees", JSON.stringify(employees));
}, [employees]);
 

    
   const addEmployee = (employee) => {
  setEmployees([...employees, employee]);
};



const editEmployee = (employee) => {
  setEditingEmployee(employee);
  setShowForm(true);
};


  
const updateEmployee = (updatedEmployee) => {
  const updatedEmployees = employees.map((emp) =>
    emp.id === updatedEmployee.id ? updatedEmployee : emp
  );

  setEmployees(updatedEmployees);

  setEditingEmployee(null);
  setShowForm(false);
};

 const deleteEmployee = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this employee?"
  );

  if (confirmDelete) {
    const updatedEmployees = employees.filter(
      (emp) => emp.id !== id
    );

    setEmployees(updatedEmployees);

    alert("Employee Deleted Successfully");
  }

};
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-light bg-light shadow-sm">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1"> HR DASHBORED</span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container-fluid mt-3">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-2 bg-light p-3" style={{ minHeight: "100vh" }}>
            <ul className="nav flex-column">

  <li className="nav-item">
    <button className="nav-link btn text-start w-100">
      🏠 Dashboard
    </button>
  </li>

  <li className="nav-item">
    <button className="nav-link btn text-start w-100">
      👥 Employee List
    </button>
  </li>

  <li className="nav-item">
    <button
      className="nav-link btn text-start w-100"
      onClick={() => setShowForm(true)}
    >
      ➕ Add Employee
    </button>
  </li>

  <li className="nav-item">
    <button className="nav-link btn text-start w-100">
      📊 Reports
    </button>
  </li>

  <li className="nav-item">
    <button className="nav-link btn text-start w-100">
      📈 Analytics
    </button>
  </li>

  <li className="nav-item">
    <button className="nav-link btn text-start w-100">
      ⚙️ Settings
    </button>
  </li>

  <li className="nav-item mt-4">
    <button className="btn btn-danger w-100">
      🚪 Logout
    </button>
  </li>

</ul>
          </div>

          {/* Main Section */}
          <div className="col-md-10">
            <h2 className="mb-4">Dashboard</h2>

            {/* Cards */}
            <div className="row g-4 mb-5">
              <div className="col-md-4">
                <div className="card shadow">
                  
                  <div className="card-body">
                    
                    <TotalEmployeeChart employees={employees}/>
                      
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card shadow">
                 
                  <div className="card-body">
                    <SalaryDepartmentChart employees={employees}/>
                    
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card shadow">
                
                  <div className="card-body">
                    <DepartmentChart employees={employees}/>
                    
                  </div>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="table-responsive">
              <EmpTable
  employees={employees}
  editEmployee={editEmployee}
    deleteEmployee={deleteEmployee}
  
/>
            </div>

            {/* Button */}
            <div className="my-4">
             <button
  className="btn btn-primary"
  onClick={() => setShowForm(true)}
>
  Add User
</button>

{showForm && (
  <EmpForm
    addEmployee={addEmployee}
     updateEmployee={updateEmployee}
  editingEmployee={editingEmployee}
    onClose={() => setShowForm(false)}
  />
)}


            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="navbar navbar-dark bg-dark mt-4">
        <div className="container-fluid justify-content-center">
          <span className="navbar-brand mb-0 text-white">
            © 2026 HR Dashboard Footer
          </span>
        </div>
      </footer>
    </>
  );
}

export default Dashboredui;