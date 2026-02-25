import React from 'react'
import { useContext } from 'react'
import { UserContext } from '../App'

function Header(props) {
   // console.log(props);
    

  let {user : {uName}} = useContext(UserContext)
  return (
    <header>
        <h2>ToDo List </h2>
        <p style={{
          backgroundColor:"black",width:"30px",height:"30px",textAlign:"center",borderRadius:"50%"
        }}> {uName.slice(0,1)} </p>
    </header>
  )
}

export default Header