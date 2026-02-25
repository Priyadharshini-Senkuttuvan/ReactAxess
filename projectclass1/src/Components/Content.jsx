// rafce - React Arrow Function Component Export
// rcc - class component .....

import React, { useState } from 'react'
import styled from 'styled-components'
import Counter from './Counter';
import Shop from '../Compnents2/Shop';

 let Button = styled.button`background-color:blue;color:white;width:100px;height:50px`
 let NewButton = styled(Button)`background-color: red;box-shadow: 10px 10px 10px green`;


const Content = () => {

    let headingStyle ={
        background:"red",
        color:"white",
        padding:"10px",
        boxShadow: "10px 10px 5px gray",
        border: "2px solid black"
    }




//   function printBut(){
//     console.log("Hello");
//    }

// let user = "Priya"

let [user,setUser] = useState('Priya');
console.log(user);


function printBut(){
    //console.log(e.target.innerText);
    //console.log("Hello");
    //user = "Sandhiya";
    //console.log(user);
    setUser(()=>{
      return "Sandhiya"
    })
    
   }


//   function printNew(user){
//     console.log("hello " + user);
    
// }

  function printNew(event){
    // console.log(event.target.innerText);
    // console.log("hello ")
    // user = "Aruvii";
    // console.log(user);
    setUser(()=>{
      return "aruvii"
    })
    
}



  return (
    <main>
        {/* <h1 style={headingStyle}>Main Content - {user} </h1>
        
        <input type='text' placeholder='Enter Content' onKeyUp={(e)=>{e.target.value}}/>
        
        <Button onClick={printBut}>Click Me</Button>

        {/* <NewButton onClick={ ()=>{printNew("Muruga")}}>Duplicate</NewButton> */}

        {/* <NewButton onClick={ ()=>{printNew()}}>Duplicate</NewButton> */} 

          {/* <Counter /> */}
          <Shop/>
    </main>
    
  )
}

export default Content



