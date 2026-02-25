import React from 'react'

import { useContext } from 'react'
import { UserContext } from '../App'


function Header() {
   
    let {user} = useContext(UserContext)
  return (
    <header>
        <h2>Header</h2>
        <p style={{
          backgroundColor:"black",width:"30px",height:"30px",textAlign:"center",borderRadius:"50%"
        }}> {user.uName.slice(0,1)} </p>
    </header>
  )
}

export default Header