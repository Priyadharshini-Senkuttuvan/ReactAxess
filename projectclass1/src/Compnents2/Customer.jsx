import React from 'react'

const Customer = () => {

    let allcustomer = [
        {city: "Madurai", userlist: ['divya', 'vidya', 'ram', 'Ragu']},
        {city: "Madurai", userlist: ['divya', 'vidya', 'ram', 'Ragu']},
        {city: "Madurai", userlist: ['divya', 'vidya', 'ram', 'Ragu']},
        {city: "Madurai", userlist: ['divya', 'vidya', 'ram', 'Ragu']},
        {city: "Madurai", userlist: ['divya', 'vidya', 'ram', 'Ragu']}
    ]
  return (
    <section>
        <h1>Customers : {allcustomer.length}</h1>

        {
            allcustomer.map((info,index)=>{
                return(
                    <fieldset>
                        <legend>{info.city} : {info.userlist.length}</legend>

                        {
                            info.userlist.map((name, index2)=>{
                                return(
                                    <p>{name}</p>
                                )
                            })
                        }
                    </fieldset>
                )
            })
        }
    </section>
  )
}

export default Customer