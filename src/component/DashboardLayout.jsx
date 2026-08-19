import React from "react";


import '../component/dashboard.css';

import '../component/Sidebar.css';
import Header from "./Header";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";




function DashboardLayout() {

  return (
   <>
      <Header />

      <div className="container-fluid">
        <div className="row">

          <Sidebar />

          <main className="col-md-10 p-4">
            <Outlet />
          </main>

        </div>
      </div>
    </>
    
  );
}

export default DashboardLayout;