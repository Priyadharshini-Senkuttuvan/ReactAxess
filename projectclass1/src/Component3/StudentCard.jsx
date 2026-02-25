import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const StudentCard = () => {

    const [status, setstatus] = useState("Present")

    // let statusColor;

    // if(status === "Present"){
    //     statusColor = "green";
    // }
    // else{
    //     statusColor="red";
    // }

    const pre=()=>{
        setstatus("Present")
    }
    const abs=()=>{
        setstatus("Absent")
    }

useEffect(()=>{
  console.log(`user is now ${status}`);
  
})

  return (
    <section>
        <h1>Student Name: Priya</h1>
        {/* <p><span style={{color:statusColor}}>{status}</span></p> */}
        <p>Status : 
        <span style={{color: status === "Present" ? "green" : "red"}}>{status}</span></p>     
        <button onClick={pre}>Present</button>
        <button onClick={abs}>Absent</button>
    </section>
  )
}

export default StudentCard