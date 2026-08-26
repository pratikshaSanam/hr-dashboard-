
import React from "react";

function BasicInformation({ employee, handleChange, errors }) {
 console.log("EMPLOYEE PROP RECEIVED:", employee);
  console.log("Is employee undefined?", employee === undefined);
  console.log("EMPLOYEE PROP RECEIVED:", JSON.stringify(employee));

 
  return (
    <div className="card border-0 shadow-sm rounded-4 p-4">

      <div className="mb-4">
        <h4 className="fw-bold">Basic Information</h4>
        <p className="text-muted">
          Enter the employee's personal information.
        </p>
      </div>

      <div className="row">

        {/* Profile Photo */}

        <div className="col-12 mb-4 text-center">

          <div
            className="mx-auto rounded-circle border d-flex justify-content-center align-items-center"
            style={{
              width: "120px",
              height: "120px",
              background: "#f8f9fa",
            }}
          >
            <i className="bi bi-person fs-1 text-secondary"></i>
          </div>

          <button
            type="button"
            className="btn btn-outline-primary btn-sm mt-3"
          >
            Upload Photo
          </button>

        </div>

        {/* Name */}

        <div className="col-md-6 mb-3">

          <label className="form-label fw-semibold">
            Full Name
             <span className="text-danger">*</span>
          </label>

          <input
    type="text"
    name="name"
    value={employee.name}
    onChange={handleChange}
    className={`form-control ${errors.name ? "is-invalid" : ""}`}
    placeholder="Enter employee name"
/>

<div className="invalid-feedback">
    {errors.name}
</div>

        </div>

        {/* Email */}

        <div className="col-md-6 mb-3">

          <label className="form-label fw-semibold">
            Email
            <span className="text-danger">*</span>
          </label>

          <input
    type="email"
    name="email"
    value={employee.email}
    onChange={handleChange}
    className={`form-control ${errors.email ? "is-invalid" : ""}`}
    placeholder="Enter email"
/>

<div className="invalid-feedback">
    {errors.email}
</div>

        </div>

        {/* Phone */}

        <div className="col-md-6 mb-3">

          <label className="form-label fw-semibold">
            Phone
            <span className="text-danger">*</span>
          </label>

          <input
    type="text"
    name="phone"
    value={employee.phone}
    onChange={handleChange}
    className={`form-control ${errors.phone ? "is-invalid" : ""}`}
    placeholder="9876543210"
/>

<div className="invalid-feedback">
    {errors.phone}
</div>

        </div>
<div className="col-md-6 mb-3">

<label className="form-label fw-semibold">
Date of Birth
<span className="text-danger">*</span>

</label>

<input
    type="date"
    name="dateOfBirth"
    value={employee.dateOfBirth}
    onChange={handleChange}
    className={`form-control ${
        errors.dateOfBirth ? "is-invalid" : ""
    }`}
/>

<div className="invalid-feedback">
    {errors.dateOfBirth}
</div>

</div>

        {/* Gender */}

        <div className="col-md-6 mb-3">

          <label className="form-label fw-semibold">
            Gender
            <span className="text-danger">*</span>
          </label>

         <select
    name="gender"
    value={employee.gender}
    onChange={handleChange}
    className={`form-select ${
        errors.gender ? "is-invalid" : ""
    }`}
>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <div className="invalid-feedback">
    {errors.gender}
</div>

        </div>

        {/* Address */}

        <div className="col-12 mb-3">

          <label className="form-label">
            Address
            <span className="text-danger">*</span>
          </label>

         <textarea
    rows="3"
    name="address"
    value={employee.address}
    onChange={handleChange}
    className={`form-control ${
        errors.address ? "is-invalid" : ""
    }`}
></textarea>

<div className="invalid-feedback">
    {errors.address}
</div>

        </div>

      </div>

    </div>
  );
}

export default BasicInformation;


