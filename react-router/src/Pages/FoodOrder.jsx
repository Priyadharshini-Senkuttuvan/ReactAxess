import React from 'react'
import { act } from 'react'
import { useReducer } from 'react'



const initialState = {status:"reset"}

const reducer = (state, action)=>{
    switch (action.type){
        case "COOK":
            return{status : "Cooking"}
        case "ORDER-TAKEN":
            return {status : "Oredred"}
        case "DELIVER":
            return {status:"Delivered"}
        case "CANCEL":
            return {status:"Canceled"}
    }
}

const FoodOrder = () => {

    const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <div align="center">
        <h1>Order Status: {state.status}</h1>
        <button onClick={() => dispatch({ type: "COOK" })}>Cook</button>
        <button onClick={() => dispatch({ type: "ORDER-TAKEN" })}>Order</button>
        <button onClick={() => dispatch({ type: "DELIVER" })}>Deliver</button>
        <button onClick={() => dispatch({ type: "CANCEL" })}>Cancel</button>
    </div>
  )
}

export default FoodOrder