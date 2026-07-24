import { useState } from "react";
import Navbar from "./Navbar";
import Empform from "./Empform";
import EmpTable from "./EmpTable";
import Footer from "./Footer";

function Dashbored() {
  const [employees, setEmployees] = useState([]);

  const addEmployee = (employee) => {
    setEmployees([...employees, employee]);
  };

  return (
    <div>
      <Navbar />

      <Empform addEmployee={addEmployee} />

      <EmpTable employees={employees} />

      <Footer />
    </div>
  );
}

export default Dashbored;