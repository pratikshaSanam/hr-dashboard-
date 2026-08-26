import "./AddEmployee.css";

import BasicInformation from "../../forms/employee/BasicInformation";
import EmploymentInformation from "../../forms/employee/EmploymentInformation";
import DocumentsInformation from "../../forms/employee/DocumentsInformation";

 import useEmployeeForm from "../../hooks/useEmployeeForm";

import useEmployeeDocuments from "../../hooks/useEmployeeDocuments";

function AddEmployee() {

 const {
  employee,
  setEmployee,
  currentStep,
  errors,
  isEditMode,
  handleChange,
  nextStep,
  previousStep,
} = useEmployeeForm();

console.log("employee is:", JSON.stringify(employee));

 

  
const { handleFiles, removeDocument } = useEmployeeDocuments(employee, setEmployee); 

  return (
    <div className="container-fluid p-4 add-employee-page">

      <h2 className="fw-bold">
        {isEditMode
          ? "Edit Employee"
          : "Add Employee"}
      </h2>

      {currentStep === 1 && (
      
        <BasicInformation
        
         employee={employee}
          handleChange={handleChange}
          errors={errors}
/>
      )}
      

      {currentStep === 2 && (
        <EmploymentInformation
          employee={employee}
          handleChange={handleChange}
          errors={errors}
        />
      )}

      {currentStep === 3 && (
        <DocumentsInformation
          employee={employee}
          handleChange={handleChange}
          handleFiles={handleFiles}
          removeDocument={removeDocument}
          errors={errors}
        />
      )}

      <div className="d-flex justify-content-between mt-5">

        <button
          className="btn btn-outline-secondary"
          onClick={previousStep}
          disabled={currentStep === 1}
        >
          Back
        </button>

        <button
          className="btn btn-primary"
          onClick={nextStep}
        >
          {currentStep === 3
            ? isEditMode
              ? "Update Employee"
              : "Save Employee"
            : "Next"}
        </button>

      </div>

    </div>
  );
}

export default AddEmployee;