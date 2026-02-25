// import React from 'react'
// import { useState } from 'react'

// const CounterApp = () => {

//     //let count = 0

//     //destructuring
//     // let arr1 = [ 1, ()=>{} ]
//     // // console.log( arr1[0], arr1[1] );
//     // let [a, b] = arr1
//     // console.log(a,b);
    
    

//     let [count, setCount] =  useState(0) // setCount - component ta Rerender pannum

//     function returnState(){
//         return 100
//     }

//     let [sample, setSample] = useState(returnState)
//    // let [sample, setSample] = useState( ()=>{return returnState()} )


//     function handleIncrease(){
//         setCount((prevCount)=> prevCount+1);
//         setCount((prevCount)=> prevCount+1);
//         setCount((prevCount)=> prevCount+1);
//         //setCount( count+1 )
//         //{  count +=1
//         //console.log( count );  }
        
//     }
//     function handleDecrease(){
//         setCount((prevCount)=>{return prevCount-1});
//         //setCount( count-1 )
//         //{  count -=1
//         //console.log( count );  }
//     }

//   return (
//     <div>
//         <h1>Click to unloack rewards ❤</h1>
//         {/* <h1>Counter Application - {count} - {sample} </h1> */}
//         <button onClick={ handleIncrease }>Increase</button>
//         <button onClick={ handleDecrease }>Decrease</button>
//     </div>
//   )
// }

// export default CounterApp


// ========================================



import React, { useState } from 'react';
import styled from 'styled-components'


const Button = styled.button
`
width : 150px;
height : 50px;
background-color : blue;
color : white;

`

const CounterApp = () => {

    const [count, setCount] =  useState(0) // setCount - component ta Rerender pannum
    const [data, setData] = useState("Success")


    let message;
    let remainingClick = 10 - count

    function handleIncrease(){
        setCount((prevCount)=> prevCount+1);
    }

    if( count < 10 ){
        message = (
            <div>
                <h3>You Clicked {count} times</h3>
                <p>Still {remainingClick} more times to reach a 10% discount</p>
            </div>
        )
    }

    else if( count === 10 ){
        message =(
            <div>
                <h3>You Clicked {count} times</h3>
                <p>You Unlocked a 10% discount</p>
            </div>
        )
    }

       else if( count < 20){
        message =(
            <div>
                <h3>You Clicked {count} times</h3>
                <p>You're on the way to get more rewards! keep click for 20% discount</p>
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

    let displayComp = () =>{
        switch(data){
            case "Loading" : return <LoadingComp/>;
            break;
            case "Success" : return <SuccessComp/>;
            break;
            case "Error" : return <ErrorComp/>
            break;
        }
    }


   
  return (
    <div>
        {/* <h1>Click to unloack rewards❤ {count}</h1> */}

        <h1>Click to unloack rewards❤ {count}</h1>

        <Button onClick={handleIncrease}>Click Me</Button>
        {message}

        {/* // Ternary Operator
        { count>=10 ? (<p> You unloacked a 10% Discount </p> ) : ( <p> Click 10 timed to unlock Reward</p>)}

        //Logical AND
        {count >= 20 && <p>You're a Click Master</p>} */}

        {displayComp()}
    </div>
  )
}

export default CounterApp


function LoadingComp(){
    return (
        <h6>Loading...👀</h6>
    )
}

function SuccessComp(){
    return (
        <h6>Success...💖</h6>
    )
}

function ErrorComp(){
    return (
        <h6>Error...🤔</h6>
    )
}