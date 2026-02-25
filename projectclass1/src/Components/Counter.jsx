import React, { useState } from 'react'
import { useEffect } from 'react';



const Counter = () => {

    function fn(){
        return 100;
    }

    let [count, setCount] = useState(0)
    let [sample, setSample] = useState(fn)

function handleIncrease(){
    setCount((num)=>{return num+1})
    setCount((num)=>{return num+1})
    setCount((num)=>{return num+1})

}

function handleDecrease(){
    setCount(count-3)
}

useEffect(()=>{
    document.title = `Count is ${count}`
}, [count])

  return (
    <div>
        <h1>Counter - {count} -{sample}</h1>
        <button onClick={ handleIncrease }>Increase</button>
        <button onClick={ handleDecrease }>Decrease</button>

    </div>
  )
}

export default Counter