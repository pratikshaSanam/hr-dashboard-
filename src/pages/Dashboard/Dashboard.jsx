import React from "react";
import './Dashboard.css';

// import "../../components/layout/Sidebar.css";
import DashboardCards from "../../components/dashboard/DashboardCards";
import Dashboredcharts from "../../components/dashboard/Dashboredcharts";
import RecentEmployees from "../../components/dashboard/RecentEmployees";
import TopPerformers from "../../components/dashboard/TopPerformers";
import UpcomingBirthdays from "../../components/dashboard/UpcomingBirthdays";






function Dashboard() {

  return (
   <>
  

    <div className="dashboard-content">

      <h2 className="mb-4">Dashboard</h2>

      <DashboardCards />

      <div className="mt-4">
        <Dashboredcharts />
      </div>

      <div className="row mt-4 g-3">

        <div className="col-xl-9">
          <RecentEmployees />
        </div>

        <div className="col-xl-3">
          <TopPerformers />
          <div className="mt-3">
            <UpcomingBirthdays/>
          </div>
        </div>

      </div>

    </div>

  

     
     </> 
    
  );
}

export default Dashboard;