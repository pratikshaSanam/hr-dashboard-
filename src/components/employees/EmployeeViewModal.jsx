import React from "react";

function EmployeeViewModal({
  employee,
  show,
  onClose,
}) {
  if (!employee) return null;

  return (
    <div
      className={`modal fade ${show ? "show d-block" : ""}`}
      tabIndex="-1"
      style={{
        backgroundColor: show
          ? "rgba(0,0,0,0.5)"
          : "transparent",
      }}
    >
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">

        <div className="modal-content rounded-4 border-0 shadow">

          {/* Header */}

          <div className="modal-header">

            <div>
              <h4 className="modal-title fw-bold">
                Employee Details
              </h4>

              <small className="text-muted">
                Complete employee information
              </small>
            </div>

            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>

          </div>


          {/* Body */}

          <div className="modal-body">

            {/* Employee Header */}

            <div className="card border-0 bg-light rounded-4 mb-4">

              <div className="card-body">

                <div className="row align-items-center">

                  <div className="col-md-2 text-center">

                    <div
                      className="rounded-circle bg-white border d-flex align-items-center justify-content-center mx-auto"
                      style={{
                        width: "90px",
                        height: "90px",
                      }}
                    >
                      <i className="bi bi-person fs-1 text-secondary"></i>
                    </div>

                  </div>


                  <div className="col-md-7">

                    <h4 className="fw-bold mb-1">
                      {employee.name}
                    </h4>

                    <p className="text-muted mb-1">
                      {employee.designation}
                    </p>

                    <span className="badge bg-primary">
                      {employee.employeeId}
                    </span>

                  </div>


                  <div className="col-md-3 text-md-end">

                    <div className="text-muted">
                      Department
                    </div>

                    <strong>
                      {employee.department || "-"}
                    </strong>

                  </div>

                </div>

              </div>

            </div>


            {/* Basic Information */}

            <div className="card border-0 shadow-sm rounded-4 mb-4">

              <div className="card-body">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-person me-2"></i>
                  Basic Information
                </h5>

                <div className="row g-4">

                  <Info
                    label="Full Name"
                    value={employee.name}
                  />

                  <Info
                    label="Email"
                    value={employee.email}
                  />

                  <Info
                    label="Phone"
                    value={employee.phone}
                  />

                  <Info
                    label="Date of Birth"
                    value={employee.dateOfBirth}
                  />

                  <Info
                    label="Gender"
                    value={employee.gender}
                  />

                  <div className="col-12">

                    <small className="text-muted">
                      Address
                    </small>

                    <div className="fw-semibold">
                      {employee.address || "-"}
                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* Employment Information */}

            <div className="card border-0 shadow-sm rounded-4 mb-4">

              <div className="card-body">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-briefcase me-2"></i>
                  Employment Information
                </h5>

                <div className="row g-4">

                  <Info
                    label="Department"
                    value={employee.department}
                  />

                  <Info
                    label="Designation"
                    value={employee.designation}
                  />

                  <Info
                    label="Employment Type"
                    value={employee.employmentType}
                  />

                  <Info
                    label="Joining Date"
                    value={employee.joiningDate}
                  />

                  <Info
                    label="Salary"
                    value={`₹${employee.salary || "0"}`}
                  />

                </div>

              </div>

            </div>


            {/* Performance */}

            <div className="card border-0 shadow-sm rounded-4 mb-4">

              <div className="card-body">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-bar-chart me-2"></i>
                  Performance & Attendance
                </h5>

                <div className="row g-4">

                  <div className="col-md-6">

                    <small className="text-muted">
                      Attendance
                    </small>

                    <div className="mt-2">

                      <span className="badge bg-success fs-6">
                        {employee.attendance || 0}%
                      </span>

                    </div>

                  </div>


                  <div className="col-md-6">

                    <small className="text-muted">
                      Performance Rating
                    </small>

                    <div className="mt-2">

                      <span className="badge bg-warning text-dark fs-6">
                        {employee.performance || 0} ⭐
                      </span>

                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* Documents */}

            <div className="card border-0 shadow-sm rounded-4">

              <div className="card-body">

                <h5 className="fw-bold mb-4">
                  <i className="bi bi-folder2-open me-2"></i>
                  Documents
                </h5>


                {employee.documents &&
                employee.documents.length > 0 ? (

                  <div className="list-group">

                    {employee.documents.map(
                      (doc, index) => (

                        <div
                          key={index}
                          className="list-group-item d-flex justify-content-between align-items-center"
                        >

                          <div>

                            <i className="bi bi-file-earmark me-2"></i>

                            {doc.name}

                          </div>


                          <a
                            href={doc.dataUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-primary"
                          >
                            <i className="bi bi-eye me-1"></i>
                            View
                          </a>

                        </div>

                      )
                    )}

                  </div>

                ) : (

                  <p className="text-muted mb-0">
                    No documents uploaded.
                  </p>

                )}

              </div>

            </div>

          </div>


          {/* Footer */}

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={onClose}
            >
              Close
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}


/* Reusable information field */

function Info({ label, value }) {

  return (
    <div className="col-md-6">

      <small className="text-muted">
        {label}
      </small>

      <div className="fw-semibold">
        {value || "-"}
      </div>

    </div>
  );
}


export default EmployeeViewModal;