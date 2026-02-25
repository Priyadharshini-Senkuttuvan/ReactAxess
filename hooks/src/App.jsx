// import { useEffect } from 'react';
// import { useState } from 'react'

import { useRef } from "react";
import { useState } from "react";

// const { createContext } = require("react");


// function App() {
 
// const [count, setCount] = useState(()=>0)

// const handleClick = ()=>{
//   // setCount(count+1);
//   setCount((prevState)=>prevState+1);
//   setCount((prevState)=>prevState+1);
// }

// useEffect(()=>{
//   console.log("Component rendered");
  
//   return ()=>{
//     console.log("Component unmounted");
    
//   }
  
// },[count])


//   return (
//     <>
//      <h1 onClick={handleClick}>Maya: {count} </h1>
//     </>
//   )
// }

// export default App

// =============================

// function App(){

//     const [count, setCount] = useState(0)
//     return(
//         <>
//             <h1>Priya: {count}</h1>
//             <button onClick={()=>setCount(count+1)}>Increment</button>
//             <button onClick={()=>setCount(count-1)}>Decrement</button>
//             <button onClick={()=>setCount(0)}>Reset</button>
//         </>
//     )
// }

// export default App;
// ===========================================

// import React, {useReducer} from "react";

// function reducer(state,action){
//     switch (action.type){
//         case 'INCREMENT':
//             return {count: state.count+1};
//          case 'DECREMENT':
//             return {count: state.count+1};
//          case 'RESET':
//             return {count: state.count+1};
//         default:
//             throw new Error('Invalid action type')
//     }
// }

// =================================
// useRef
// ==================================

function App(){

    const inputRef = useRef(null)
    return (
        <>
            <label htmlFor="name">Name: </label>
            <input type="text" name="name" id="name" />
            
            <h1 onClick={()=>{
                inputRef.current.focus()
            }}>Click me</h1>
            <input type="text" ref={inputRef}/>
        </>
    )
}

export default App;