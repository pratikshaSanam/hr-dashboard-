
import {  Routes, Route } from "react-router-dom";




import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import AddEmployee from "./pages/Employees/AddEmployee";
import EmployeeList from "./pages/Employees/EmployeeList";



function App() {
  return (
   

      <Routes>

        <Route path="/" element={<DashboardLayout />}>

          <Route index element={<Dashboard />} />

          <Route
            path="employees"
            element={<EmployeeList />}
          />

          <Route
            path="employees/add"
            element={<AddEmployee />}
          />

          <Route
      path="employees/edit/:id"
      element={<AddEmployee />}
    />

        </Route>

      </Routes>

   
  );
}

export default App;
