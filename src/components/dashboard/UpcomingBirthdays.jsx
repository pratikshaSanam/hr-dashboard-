import React from "react";

function UpcomingBirthdays(){

const birthdays=[
{name:"Sneha Patel",date:"16 May"},
{name:"Dev Kumar",date:"18 May"},
{name:"Neha Singh",date:"21 May"},
]

return(

<div className="card shadow-sm border-0 rounded-4">

<div className="card-body">

<h5 className="mb-3">
🎂 Upcoming Birthdays
</h5>

{
birthdays.map((emp,index)=>(

<div
key={index}
className="d-flex justify-content-between mb-3"
>

<div>{emp.name}</div>

<div>{emp.date}</div>

</div>

))
}

</div>

</div>

)

}

export default UpcomingBirthdays;