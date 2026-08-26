import React from "react";

function DocumentsInformation({ employee, handleChange, handleFiles, removeDocument,errors }) {
  
  return (
    <div>

      <div className="text-center mb-5">
        <h3 className="fw-bold">Performance & Documents</h3>
        <p className="text-muted">
          Enter performance details and upload employee documents.
        </p>
      </div>

      <div className="row g-4">

        {/* Attendance */}

        <label className="form-label fw-semibold">
Attendance (%)
<span className="text-danger">*</span>
</label>

<input
type="number"
name="attendance"
min="0"
max="100"
value={employee.attendance}
onChange={handleChange}
className={`form-control ${
errors.attendance ? "is-invalid" : ""
}`}
/>

<div className="invalid-feedback">
{errors.attendance}


</div>

        {/* Performance */}

        <div className="col-md-6">
          <label className="form-label fw-semibold">
            Performance Rating
            <span className="text-danger">*</span>
          </label>

          <select
           name="performance"
value={employee.performance}
onChange={handleChange}
className={`form-select ${
errors.performance ? "is-invalid" : ""
}`}
          >
            <option value="5.0">5.0 - Excellent</option>
            <option value="4.5">4.5 - Very Good</option>
            <option value="4.0">4.0 - Good</option>
            <option value="3.5">3.5 - Average</option>
            <option value="3.0">3.0 - Needs Improvement</option>
          </select>
          <div className="invalid-feedback">
{errors.performance}
</div>
        </div>

        {/* Upload */}

        <div className="col-12">
          <label className="form-label fw-semibold">
            Upload Documents
            <span className="text-danger">*</span>
          </label>

          <input
           type="file"
multiple
accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
className={`form-control ${
errors.documents ? "is-invalid" : ""
}`}
onChange={handleFiles}
          />

          <small className="text-muted">
            Upload Resume, Aadhaar, PAN, Offer Letter, Certificates etc.
          </small>
          <div className="invalid-feedback">
{errors.documents}
</div>
        </div>

        {/* Uploaded Files */}

        {employee.documents.length > 0 && (
          <div className="col-12">

            <div className="card border-0 bg-light mt-3">

              <div className="card-body">

                <h6 className="fw-bold mb-3">
                  Uploaded Documents
                </h6>

                {employee.documents.map((doc, index) => (
                  <div
                    key={index}
                    className="d-flex justify-content-between align-items-center border rounded p-2 mb-2"
                  >

                    <div>
                      📄 {doc.name}
                    </div>

                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => removeDocument(doc.name)}
                    >
                      Remove
                    </button>

                  </div>
                ))}

              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default DocumentsInformation;