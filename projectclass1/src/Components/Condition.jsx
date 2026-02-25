import React, { useState } from 'react'
import styled from 'styled-components'


const Button = styled.button
`
width:100px;
height:50px;
background-color:blue;
color:white`

const Condition = () => {

    let [count, setCount] = useState(0)


    function handleIncrease(){
        setCount((prevcount)=>prevcount+1)
    }


    let msge;
    const remaingClick = 10-count
    if(count<10){
        msge=(
        <div><h2>you clicked {count} times</h2>
        <p>{remaingClick}click to reach discount</p></div>
        )      
    }else if(count===10){
        msge=(
            <div>
                <h2>you clicked {count} times</h2>
                <p>you unlocked a 10% discount</p>
            </div>
        )
    }
    else{
         message =(
            <div>
                <h3>You Clicked {count} times</h3>
                <p>You're reach a top rewards you are a click Master💖✨</p>
            </div>
         )

    }


  return (

    <div>
        <h1>Counter Application- {count}</h1>
        <Button onClick={handleIncrease}>Click</Button>
        {msge}
        
        {
            count>=10 ? <p>you unlocked a 10% discount</p>:<p>click 10 times to unloack</p>
        }
        {
            count>=20 && <p>you are a Master😎</p>
        }
    </div>
    
  )
}

export default Condition