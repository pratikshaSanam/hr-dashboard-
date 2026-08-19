// import logo from './logo.svg';

// import Dashboredui from './component/Dashboredui';
// import { Route,Routes } from 'react-router-dom';
// import AddEmployee from './component/AddEmployee';

// function App() {
//   return (
//     <div className="App">
     
//      {/* <Dashbored/> */}

//      {/* <Dashboredui/> */}
  
//   <Routes>

//       <Route path="/" element={<Dashboredui/>} />

//       <Route
//         path="/employees/add"
//         element={<AddEmployee />}
//       />

//     </Routes>
    
//     </div>
//   );
// }

// export default App;



import {  Routes, Route } from "react-router-dom";


import DashboardLayout from "./component/DashboardLayout";
import Dashboredui from "./component/Dashboredui";
import EmployeeList from "./component/EmployeeList";
import AddEmployee from "./component/AddEmployee";


function App() {
  return (
   

      <Routes>

        <Route path="/" element={<DashboardLayout />}>

          <Route index element={<Dashboredui />} />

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
