import React from "react";
import '../component/dashboard.css';
import Cardsdata from "./Cardsdata";
import Dashboredcharts from "./Dashboredcharts";
import Recentsemp from "./Recentsemp";
import TopPerformers from "./TopPerformers";
import UpcomingBirthdays from "./UpcomingBirthdays";
import '../component/Sidebar.css';





function Dashboredui() {

  return (
   <>
  

    <div className="dashboard-content">

      <h2 className="mb-4">Dashboard</h2>

      <Cardsdata />

      <div className="mt-4">
        <Dashboredcharts />
      </div>

      <div className="row mt-4 g-3">

        <div className="col-xl-9">
          <Recentsemp />
        </div>

        <div className="col-xl-3">
          <TopPerformers />
          <div className="mt-3">
            <UpcomingBirthdays />
          </div>
        </div>

      </div>

    </div>

  

     
     </> 
    
  );
}

export default Dashboredui;