export const validateBasicInformation = (
  employee,
  setErrors
) => {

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
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
      employee.email
    )
  ) {

    newErrors.email = "Enter a valid email";
  }


  // Phone

  if (!employee.phone.trim()) {

    newErrors.phone = "Phone number is required";

  } else if (!/^[6-9]\d{9}$/.test(employee.phone)) {

    newErrors.phone =
      "Enter a valid 10-digit mobile number";
  }


  // DOB

  if (!employee.dateOfBirth) {

    newErrors.dateOfBirth =
      "Date of Birth is required";
  }


  // Gender

  if (!employee.gender) {

    newErrors.gender =
      "Please select gender";
  }


  // Address

  if (!employee.address.trim()) {

    newErrors.address =
      "Address is required";
  }


  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


export const validateEmployment = (
  employee,
  setErrors
) => {

  const newErrors = {};


  if (!employee.department) {

    newErrors.department =
      "Department is required";
  }


  if (!employee.designation.trim()) {

    newErrors.designation =
      "Designation is required";
  }


  if (!employee.employmentType) {

    newErrors.employmentType =
      "Employment Type is required";
  }


  if (!employee.joiningDate) {

    newErrors.joiningDate =
      "Joining Date is required";
  }


  if (!employee.salary) {

    newErrors.salary =
      "Salary is required";

  } else if (Number(employee.salary) <= 0) {

    newErrors.salary =
      "Salary must be greater than 0";
  }


  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


export const validateDocuments = (
  employee,
  setErrors
) => {

  const newErrors = {};


  if (
    employee.attendance === "" ||
    employee.attendance === null
  ) {

    newErrors.attendance =
      "Attendance is required";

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