import React from "react";
// import { DEPARTMENT_LIST } from "../data/seedEmployees";

function EmploymentInformation({ employee, handleChange , errors}) {

    const DEPARTMENT_LIST = [
  "IT",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
  "Operations",
  "Admin",
];


  return (
    <div className="card border-0 shadow-sm rounded-4 p-4">

      <div className="mb-4">
        <h4 className="fw-bold">
          Employment Information
          <h5>{employee.employeeId}</h5>
        </h4>

        <p className="text-muted">
          Enter employee job details.
        </p>
      </div>

      <div className="row">

       <div className="col-md-6 mb-3">
  <label className="form-label fw-semibold">
    Employee ID
  </label>

  <input
    type="text"
    className="form-control bg-light"
    name="employeeId"
    value={employee.employeeId}
    readOnly
  />
</div>

        <div className="col-md-6 mb-3">
          <label className="form-label">Department</label>

          <select
            className={`form-select ${
errors.department ? "is-invalid" : ""
}`}
name="department"
value={employee.department}
onChange={handleChange}
          >
            <option value="">
              Select Department
              <span className="text-danger">*</span>
            </option>

            {DEPARTMENT_LIST.map((d) => (
              <option key={d}>
                {d}
              </option>
            ))}

          </select>
          <div className="invalid-feedback">
{errors.department}
</div>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label fw-semibold">
Designation
<span className="text-danger">*</span>
</label>

<input
type="text"
className={`form-control ${
errors.designation ? "is-invalid" : ""
}`}
name="designation"
value={employee.designation}
onChange={handleChange}
/>

<div className="invalid-feedback">
{errors.designation}
</div>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label">
            Employment Type
            <span className="text-danger">*</span>
          </label>

          <select
           className={`form-select ${
errors.employmentType ? "is-invalid" : ""
}`}
name="employmentType"
value={employee.employmentType}
onChange={handleChange}
          >
            <option value="">
              Select Type
            </option>

            <option>Full Time</option>
            <option>Part Time</option>
            <option>Intern</option>
            <option>Contract</option>

          </select>
          <div className="invalid-feedback">
{errors.employmentType}
</div>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label fw-semibold">
Joining Date
<span className="text-danger">*</span>
</label>

<input
type="date"
className={`form-control ${
errors.joiningDate ? "is-invalid" : ""
}`}
name="joiningDate"
value={employee.joiningDate}
onChange={handleChange}
/>

<div className="invalid-feedback">
{errors.joiningDate}
</div>
        </div>

        <div className="col-md-6 mb-3">
          <label className="form-label fw-semibold">
Salary
<span className="text-danger">*</span>
</label>

<input
type="number"
className={`form-control ${
errors.salary ? "is-invalid" : ""
}`}
name="salary"
value={employee.salary}
onChange={handleChange}
/>

<div className="invalid-feedback">
{errors.salary}
</div>
        </div>

      </div>

    </div>
  );
}

export default EmploymentInformation;