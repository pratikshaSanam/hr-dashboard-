import React from "react";

function TopPerformers() {

const data=[
{name:"Aarav Sharma",score:"4.8"},
{name:"Ishita Verma",score:"4.7"},
{name:"Neha Singh",score:"4.6"},
{name:"Rohan Mehta",score:"4.5"},
{name:"Priya Nair",score:"4.4"},
]

return(

<div className="card shadow-sm border-0 rounded-4 mb-3">

<div className="card-body">

<h5 className="mb-3">
🏆 Top Performers
</h5>

{
data.map((emp,index)=>(
<div
key={index}
className="d-flex justify-content-between mb-3"
>

<div>
<strong>{index+1}.</strong> {emp.name}
</div>

<div>{emp.score} ⭐</div>

</div>
))
}

</div>

</div>

)

}

export default TopPerformers;