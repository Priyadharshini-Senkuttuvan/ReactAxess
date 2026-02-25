// // rafce - React Arrow Function Component Export
// // rcc - class component .....

// import React from 'react'
// import styled from 'styled-components'
// import CounterApp from './CounterApp';

//  let Button = styled.button`background-color:blue;color:white;width:100px;height:50px`
//  let NewButton = styled(Button)`background-color: red;box-shadow: 10px 10px 10px green`;


// const Content = () => {

//     let headingStyle ={
//         background:"red",
//         color:"white",
//         padding:"10px",
//         boxShadow: "10px 10px 5px gray",
//         border: "2px solid black"
//     }




// //   function printBut(){
// //     console.log("Hello");
// //    }

// let user = "Priya"

// function printBut(e){
//     console.log(e.target.innerText);
//     console.log("Hello");
//     user = "Sandhiya";
//     console.log(user);
    
//    }


// //   function printNew(user){
// //     console.log("hello " + user);
    
// // }

//   function printNew(event){
//     console.log(event.target.innerText);
//     console.log("hello ")
//     user = "Aruvii";
//     console.log(user);
    
// }



//   return (
//     <main>
//         <h1 style={headingStyle}>Main Content - {user} </h1>
        
//         <input type='text' onKeyUp={(e)=>{printBut(e.target)}}/>
        
//         <Button onClick={printBut}>Click Me</Button>

//         {/* <NewButton onClick={ ()=>{printNew("Muruga")}}>Duplicate</NewButton> */}

//         <NewButton onClick={ (e)=>{printNew(e)}}>Duplicate</NewButton>

//         <CounterApp /> 

//     </main>
    
//   )
// }

// export default Content



// ========================================




// rafce - React Arrow Function Component Export
// rcc - class component .....

import React from 'react'
import styled from 'styled-components'
import CounterApp from './CounterApp';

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

let user = "Priya"

function printBut(e){
    console.log(e.target.innerText);
    console.log("Hello");
    user = "Sandhiya";
    console.log(user);
    
   }


//   function printNew(user){
//     console.log("hello " + user);
    
// }

  function printNew(event){
    console.log(event.target.innerText);
    console.log("hello ")
    user = "Aruvii";
    console.log(user);
    
}

  return (
    <main>
       <CounterApp /> 
    </main>
    
  )
}

export default Content







