import React from 'react'
import { useMemo,useState} from 'react'


const HookUeMemo = () => {

    const [number,setNumber] = useState(0)
    const [count,setCount] = useState(0)

    function cubenum(num){
        // console.log("useMemo");
        
        return Math.pow(num,3)
    }
    const result = useMemo(()=>{return cubenum(number)},[number])
  return (
    <div align="center">
        <input type='number' value={number} onChange={(e)=>setNumber(e.target.value)}/>

        <h1>Cube value of the number {result}</h1>

        <button onClick={()=>{setCount(count+1)}}>Count</button>
        <p>My Count is : {count}</p>
    </div>
  )
}

export default HookUeMemo