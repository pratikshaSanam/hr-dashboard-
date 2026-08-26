
import { getEmployees } from "./employeeStorage";


export const generateEmployeeId = () => {


  

  const employees = getEmployees();


  if (employees.length === 0) {
    return "EMP001";
  }


  const lastEmployee =
    employees[employees.length - 1];


  if (!lastEmployee.employeeId) {

    return `EMP${String(
      employees.length + 1
    ).padStart(3, "0")}`;
  }


  const lastNumber = parseInt(
    lastEmployee.employeeId.replace("EMP", ""),
    10
  );


  return `EMP${String(
    lastNumber + 1
  ).padStart(3, "0")}`;

};