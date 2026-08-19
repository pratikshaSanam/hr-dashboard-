

import React, { useState,useEffect } from "react";
import "../component/AddEmployee.css";

import StepIndicator from "../component/StepIndicator";
import BasicInformation from "./BasicInformation";
import EmploymentInformation from "./EmploymentInformation";
import DocumentsInformation from "./DocumentsInformation";
import { useNavigate, useParams  } from "react-router-dom";

function AddEmployee() {
    const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  
const { id } = useParams();


const isEditMode = Boolean(id);
const generateEmployeeId = () => {
  const employees =
    JSON.parse(localStorage.getItem("employees")) || [];

  // First employee
  if (employees.length === 0) {
    return "EMP001";
  }

  const lastEmployee = employees[employees.length - 1];

  // If employeeId doesn't exist
  if (!lastEmployee.employeeId) {
    return `EMP${String(employees.length + 1).padStart(3, "0")}`;
  }

  const lastNumber = parseInt(
    lastEmployee.employeeId.replace("EMP", ""),
    10
  );

  return `EMP${String(lastNumber + 1).padStart(3, "0")}`;
};
  const [employee, setEmployee] = useState({
     employeeId: generateEmployeeId(),
    // Basic Information
    name: "",
    email: "",
    phone: "",
    gender: "",
    dateOfBirth: "",
    address: "",

    // Employment Information
    
    department: "",
    designation: "",
    employmentType: "",
    joiningDate: "",
    salary: "",

      attendance: "90",
  performance: "4.0",

  documents: [],
  });

 const handleChange = (e) => {
  const { name, value } = e.target;

  setEmployee((prev) => ({
    ...prev,
    [name]: value,
  }));

 

  // Remove error when user starts typing
  setErrors((prev) => ({
    ...prev,
    [name]: "",
  }));
};


const nextStep = () => {

  if (currentStep === 1) {
    if (!validateBasicInformation()) return;
  }

  if (currentStep === 2) {
    if (!validateEmployment()) return;
  }

  if (currentStep === 3) {
    saveEmployee();

    alert("Employee Saved Successfully!");

    return;
  }

  setCurrentStep((prev) => prev + 1);
};

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);

    reader.onerror = reject;

    reader.readAsDataURL(file);
  });
}

const handleFiles = async (e) => {

  const files = Array.from(e.target.files || []);

  if (!files.length) return;

  const uploaded = await Promise.all(
    files.map(async (file) => ({
      name: file.name,
      type: file.type,
      size: file.size,
      dataUrl: await readFileAsDataUrl(file),
    }))
  );

  setEmployee((prev) => ({
    ...prev,
    documents: [...prev.documents, ...uploaded],
  }));

  e.target.value = "";
};

const removeDocument = (name) => {

  setEmployee((prev) => ({
    ...prev,
    documents: prev.documents.filter((doc) => doc.name !== name),
  }));

};




const validateBasicInformation = () => {
  const newErrors = {};

  // Name
  if (!employee.name.trim()) {
    newErrors.name = "Full Name is required";
  } else if (!/^[A-Za-z ]+$/.test(employee.name)) {
    newErrors.name = "Only alphabets are allowed";
  }

  // Email
  if (!employee.email.trim()) {
    newErrors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(employee.email)
  ) {
    newErrors.email = "Enter a valid email";
  }

  // Phone
  if (!employee.phone.trim()) {
    newErrors.phone = "Phone number is required";
  } else if (!/^[6-9]\d{9}$/.test(employee.phone)) {
    newErrors.phone = "Enter a valid 10-digit mobile number";
  }

  // Date of Birth
  if (!employee.dateOfBirth) {
    newErrors.dateOfBirth = "Date of Birth is required";
  }

  // Gender
  if (!employee.gender) {
    newErrors.gender = "Please select gender";
  }

  // Address
  if (!employee.address.trim()) {
    newErrors.address = "Address is required";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


const validateEmployment = () => {
  const newErrors = {};

  if (!employee.department) {
    newErrors.department = "Department is required";
  }

  if (!employee.designation.trim()) {
    newErrors.designation = "Designation is required";
  }

  if (!employee.employmentType) {
    newErrors.employmentType = "Employment Type is required";
  }

  if (!employee.joiningDate) {
    newErrors.joiningDate = "Joining Date is required";
  }

  if (!employee.salary) {
    newErrors.salary = "Salary is required";
  } else if (Number(employee.salary) <= 0) {
    newErrors.salary = "Salary must be greater than 0";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const validateDocuments = () => {
  const newErrors = {};

  if (
    employee.attendance === "" ||
    employee.attendance === null
  ) {
    newErrors.attendance = "Attendance is required";
  } else if (
    Number(employee.attendance) < 0 ||
    Number(employee.attendance) > 100
  ) {
    newErrors.attendance =
      "Attendance must be between 0 and 100";
  }

  if (!employee.performance) {
    newErrors.performance =
      "Performance Rating is required";
  }

  if (employee.documents.length === 0) {
    newErrors.documents =
      "Please upload at least one document";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

const saveEmployee = () => {

  if (!validateDocuments()) return;

  const employees =
    JSON.parse(localStorage.getItem("employees")) || [];

  if (isEditMode) {

    // UPDATE EXISTING EMPLOYEE
    const updatedEmployees = employees.map((emp) =>
      emp.id === Number(id)
        ? employee
        : emp
    );

    localStorage.setItem(
      "employees",
      JSON.stringify(updatedEmployees)
    );

    alert("Employee Updated Successfully!");

  } else {

    // ADD NEW EMPLOYEE
    const newEmployee = {
      ...employee,
      id: Date.now(),
    };

    employees.push(newEmployee);

    localStorage.setItem(
      "employees",
      JSON.stringify(employees)
    );

    alert("Employee Added Successfully!");
  }

  navigate("/employees");
};
useEffect(() => {

  if (!isEditMode) return;

  const employees =
    JSON.parse(localStorage.getItem("employees")) || [];

  const existingEmployee = employees.find(
    (emp) => String(emp.id) === String(id)
  );

  if (existingEmployee) {
    setEmployee(existingEmployee);
  }

}, [id, isEditMode]);

  return (
    <div className="container-fluid p-4 add-employee-page">

      {/* Breadcrumb */}

      <div className="mb-4">
        <small className="text-muted">
          Dashboard / Employees / Add Employee
        </small>

        
        <h2 className="fw-bold mt-2">
  {isEditMode ? "Edit Employee" : "Add Employee"}
</h2>
      </div>


<div className="card border-0 shadow-sm rounded-4 p-4 mb-4">

    <div className="progress-wrapper">

<div className="step active">
         <div className="circle">1</div>
        <p>Basic Information</p>
       </div>

        <div className="line"></div>

       <div className="step">         <div className="circle">2</div>
          <p>Employment</p>
         </div>

        <div className="line"></div>

     <div className="step">
          <div className="circle">3</div>
          <p>Performance & Documents</p>
        </div>

       </div>

       

   </div>
      {/* Step Indicator */}

    

      {/* Form */}

      <div className="card border-0 shadow-sm rounded-4 p-5">

        <div className="text-center mb-5">
          <h3 className="fw-bold">Employee Details</h3>

          <p className="text-muted">
            Enter employee details to add an employee
          </p>
        </div>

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

        {/* Remaining steps */}

       {currentStep === 3 && (
  <DocumentsInformation
    employee={employee}
    handleChange={handleChange}
    handleFiles={handleFiles}
    removeDocument={removeDocument}
     errors={errors}
  />
)}

       

        {/* Buttons */}

        <div className="d-flex justify-content-between mt-5">

          <button
            className="btn btn-outline-secondary px-4"
            onClick={previousStep}
            disabled={currentStep === 1}
          >
            Back
          </button>

          <button
            className="btn btn-primary px-4"
            onClick={nextStep}
          >
           {currentStep === 3
  ? isEditMode
    ? "Update Employee"
    : "Save Employee"
  : "Next"
}
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddEmployee;