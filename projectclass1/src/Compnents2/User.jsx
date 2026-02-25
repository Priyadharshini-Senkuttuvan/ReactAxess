import React from 'react'

const User = () => {
let oneuser = "priya";

let alluser = ["jeevi","aruvi","deepa"]

  return (
    <section>
        <h1>Manage User: {oneuser}</h1>
        {
            alluser.map((fullname, index)=>{
                return (
                    <p>{index +1}.{fullname}</p>
                )
            })
        }
    </section>
  )
}

export default User