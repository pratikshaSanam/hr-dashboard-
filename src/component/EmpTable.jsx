// import React from "react";

// function EmpTable({ employees }) {
//   return (
//     <div className="container mt-5">

//       <div className="card shadow p-4">

//         <h2 className="text-center mb-4">
//           Employee List
//         </h2>

//         <table className="table table-bordered table-hover">

//           <thead className="table-dark">

//             <tr>

//               <th>ID</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Designation</th>
//               <th>Department</th>
//               <th>Salary</th>
//               <th>Joining Date</th>
//               <th>Gender</th>
//               <th>Address</th>

//             </tr>

//           </thead>

//           <tbody>

//             {employees.length === 0 ? (

//               <tr>

//                 <td colSpan="10" className="text-center">

//                   No Employee Found

//                 </td>

//               </tr>

//             ) : (

//               employees.map((emp) => (

//                 <tr key={emp.id}>

//                   <td>{emp.id}</td>
//                   <td>{emp.name}</td>
//                   <td>{emp.email}</td>
//                   <td>{emp.phone}</td>
//                   <td>{emp.designation}</td>
//                   <td>{emp.department}</td>
//                   <td>₹{emp.salary}</td>
//                   <td>{emp.joiningDate}</td>
//                   <td>{emp.gender}</td>
//                   <td>{emp.address}</td>

//                 </tr>

//               ))

//             )}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// }

// export default EmpTable;



import React from "react";

function EmpTable({ employees, editEmployee, deleteEmployee, }) {
  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Employee List</h2>

        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Joining Date</th>
              <th>Gender</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="11" className="text-center">
                  No Employee Found
                </td>
              </tr>
            ) : (
              employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.id}</td>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.designation}</td>
                  <td>{emp.department}</td>
                  <td>₹{emp.salary}</td>
                  <td>{emp.joiningDate}</td>
                  <td>{emp.gender}</td>
                  <td>{emp.address}</td>

                  <td>
                    <button
  className="btn btn-warning btn-sm me-2"
  onClick={() => editEmployee(emp)}
>
  Edit
</button>

                   <button
  className="btn btn-danger btn-sm"
  onClick={() => deleteEmployee(emp.id)}
>
  Delete
</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmpTable;