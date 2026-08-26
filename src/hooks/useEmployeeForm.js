

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  validateBasicInformation,
  validateEmployment,
  validateDocuments,
} from "../utils/employeeValidation";

import {
  getEmployees,
  addEmployee,
  updateEmployee,
} from "../utils/employeeStorage";
import { generateEmployeeId } from "../utils/employeeId";



function useEmployeeForm(){

    
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = Boolean(id);

  // -----------------------------
  // Form State
  // -----------------------------

  const [currentStep, setCurrentStep] = useState(1);

  const [errors, setErrors] = useState({});

  const [employee, setEmployee] = useState(() => ({
  employeeId: generateEmployeeId(),
  name: "",
  email: "",
  phone: "",
  gender: "",
  dateOfBirth: "",
  address: "",
  department: "",
  designation: "",
  employmentType: "",
  joiningDate: "",
  salary: "",
  attendance: "90",
  performance: "4.0",
  documents: [],
}));


  // -----------------------------
  // Load Employee For Edit
  // -----------------------------

  useEffect(() => {
    if (!isEditMode) return;

    const employees = getEmployees();

    const existingEmployee = employees.find(
      (emp) => String(emp.id) === String(id)
    );

    if (existingEmployee) {
      setEmployee(existingEmployee);
    }
  }, [id, isEditMode]);

  // -----------------------------
  // Handle Input Change
  // -----------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmployee((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // -----------------------------
  // Previous Step
  // -----------------------------

  const previousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // -----------------------------
  // Save Employee
  // -----------------------------

  const saveEmployee = () => {
    const isValid = validateDocuments(
      employee,
      setErrors
    );

    if (!isValid) return;

    if (isEditMode) {
      updateEmployee(
        Number(id),
        employee
      );

      alert("Employee Updated Successfully!");
    } else {
      addEmployee(employee);

      alert("Employee Added Successfully!");
    }

    navigate("/employees");
  };

  // -----------------------------
  // Next Step
  // -----------------------------

  const nextStep = () => {

    if (currentStep === 1) {
      const isValid = validateBasicInformation(
        employee,
        setErrors
      );

      if (!isValid) return;
    }

    if (currentStep === 2) {
      const isValid = validateEmployment(
        employee,
        setErrors
      );

      if (!isValid) return;
    }

    if (currentStep === 3) {
      saveEmployee();
      return;
    }

    setCurrentStep((prev) => prev + 1);
  };

  // -----------------------------
  // Return
  // -----------------------------

 
  return {
  employee,
  setEmployee,
  currentStep,
  errors,
  isEditMode,
  handleChange,
  nextStep,
  previousStep,


  
};


  
}


export default useEmployeeForm




