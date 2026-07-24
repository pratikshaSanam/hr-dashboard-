import React, { useState, useEffect } from "react";

function EmpForm({
  addEmployee,
  updateEmployee,
  editingEmployee,
  onClose,
}) {
  const initialState = {
    name: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
    salary: "",
    joiningDate: "",
    gender: "",
    address: "",
  };

  const [employee, setEmployee] = useState(initialState);

  // Fill form when editing an employee
  useEffect(() => {
    if (editingEmployee) {
      setEmployee(editingEmployee);
    } else {
      setEmployee(initialState);
    }
  }, [editingEmployee]);

  // Handle Input Change
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingEmployee) {
      updateEmployee(employee);
      alert("Employee Updated Successfully");
    } else {
      addEmployee({
        id: Date.now(),
        ...employee,
      });

      alert("Employee Added Successfully");
    }

    setEmployee(initialState);
    onClose();
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">
          {editingEmployee ? "Update Employee" : "Employee Form"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Name */}
            <div className="col-md-6 mb-3">
              <label>Employee Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={employee.name}
                onChange={handleChange}
                required
              />
            </div>

            {/* Email */}
            <div className="col-md-6 mb-3">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={employee.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Phone */}
            <div className="col-md-6 mb-3">
              <label>Phone</label>
              <input
                type="text"
                className="form-control"
                name="phone"
                value={employee.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* Designation */}
            <div className="col-md-6 mb-3">
              <label>Designation</label>
              <input
                type="text"
                className="form-control"
                name="designation"
                value={employee.designation}
                onChange={handleChange}
                required
              />
            </div>

            {/* Department */}
            <div className="col-md-6 mb-3">
              <label>Department</label>
              <select
                className="form-select"
                name="department"
                value={employee.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                <option>Development</option>
                <option>HR</option>
                <option>Testing</option>
                <option>Sales</option>
                <option>Marketing</option>
              </select>
            </div>

            {/* Salary */}
            <div className="col-md-6 mb-3">
              <label>Salary</label>
              <input
                type="number"
                className="form-control"
                name="salary"
                value={employee.salary}
                onChange={handleChange}
                required
              />
            </div>

            {/* Joining Date */}
            <div className="col-md-6 mb-3">
              <label>Joining Date</label>
              <input
                type="date"
                className="form-control"
                name="joiningDate"
                value={employee.joiningDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Gender */}
            <div className="col-md-6 mb-3">
              <label className="d-block">Gender</label>

              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={employee.gender === "Male"}
                  onChange={handleChange}
                />
                <label className="form-check-label">Male</label>
              </div>

              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={employee.gender === "Female"}
                  onChange={handleChange}
                />
                <label className="form-check-label">Female</label>
              </div>
            </div>

            {/* Address */}
            <div className="col-12 mb-3">
              <label>Address</label>
              <textarea
                rows="3"
                className="form-control"
                name="address"
                value={employee.address}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Buttons */}
            <div className="text-center">
              <button
                type="submit"
                className="btn btn-primary me-2"
              >
                {editingEmployee ? "Update Employee" : "Add Employee"}
              </button>

              <button
                type="reset"
                className="btn btn-secondary me-2"
                onClick={() => setEmployee(initialState)}
              >
                Reset
              </button>

              <button
                type="button"
                className="btn btn-danger"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmpForm;