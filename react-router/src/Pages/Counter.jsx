import React from 'react'
import { useReducer } from 'react'
import { useState } from 'react'

const Counter = () => {

    // let [Count, setCount] = useState(0)

    // const handleIncrese = ()=>{
    //     setCount(()=>Count+1)
    // }

    //  const handleDecrease = ()=>{
    //     setCount(()=>Count-1)
    // }

    const initialState = {count : 0}

    const reducer = (state,action)=>{
        switch(action.type){
            case "increment" : {
                return {count : state.count +1}
            }
            case "decrement" : {
                return {count : state.count -1}
            }
        }
    }

    const [state,dispatch] = useReducer(reducer, initialState)

  return (
    <div align="center">
        <h1>Count : {state.count} </h1>
        <div>
            <button onClick={()=>dispatch({type:'increment'})}>Increament +</button>
            <button onClick={()=>dispatch({type:'decrement'})}>Decreament -</button>
        </div>
    </div>
  )
}

export default Counter