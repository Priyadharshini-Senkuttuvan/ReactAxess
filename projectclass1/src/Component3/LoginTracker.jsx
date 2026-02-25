import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useRef } from 'react'

const LoginTracker = () => {

    const [message,setmessage] = useState("")
    const inputRef = useRef(null);
    const attemptRef = useRef(0);

    useEffect(()=>{
        inputRef.current.focus()
    })

    const handleLogin = ()=>{
        attemptRef.current +=1;

        if(attemptRef.current >=3){
            setmessage("Too many login ttems, please wait")
        }
        else{
            setmessage(`Attempt ${attemptRef.current} : Invalid Login`)
        }
    }
  return (
    <div>
        <h2>Login</h2>
        <input type='text' placeholder='Enter username' ref={inputRef}/>
        <br/>
        <br/>
        <button onClick={handleLogin}>Log in</button>


        <p>{message}</p>
    </div>
  )
}

export default LoginTracker