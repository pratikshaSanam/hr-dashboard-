
export const getEmployees = () => {
  try {
    const data = JSON.parse(localStorage.getItem("employees"));
    return Array.isArray(data) ? data : [];
  } catch (e) {
    console.error("Corrupted employees data in localStorage, resetting.", e);
    return [];
  }
};


export const saveEmployees = (employees) => {

  localStorage.setItem(
    "employees",
    JSON.stringify(employees)
  );

};


export const addEmployee = (employee) => {

  const employees = getEmployees();

  const newEmployee = {
    ...employee,
    id: Date.now(),
  };

  employees.push(newEmployee);

  saveEmployees(employees);

};


export const updateEmployee = (
  id,
  employee
) => {

  const employees = getEmployees();

  const updatedEmployees = employees.map(
    (emp) =>
      emp.id === id
        ? {
            ...employee,
            id,
          }
        : emp
  );

  saveEmployees(updatedEmployees);

};


export const deleteEmployee = (id) => {

  const employees = getEmployees();

  const updatedEmployees =
    employees.filter(
      (emp) => emp.id !== id
    );

  saveEmployees(updatedEmployees);

};