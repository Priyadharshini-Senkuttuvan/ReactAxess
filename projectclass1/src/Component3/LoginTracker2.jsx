import React, { useEffect } from 'react'
import { useState } from 'react'
import { useRef } from 'react'


const LoginTracker2 = () => {
    const userRef = useRef(null)
    const passRef = useRef(null)
    const attemptRef = useRef(null)

    const [message,setMessage] = useState("")
    const [isLoggedIn, setIsLoggedIn] = useState(false)


    useEffect(()=>{
        if(isLoggedIn){
            setMessage("Login Successfull")
        }
    },[isLoggedIn])

    const handleLogin = ()=>{
       
        const username = userRef.current.value;
        const password = passRef.current.value;

        if(username === "admin" && password ==="1234"){
            setIsLoggedIn(true);
            attemptRef.current = 0;   // reset attempts
            return;
        }

        attemptRef.current +=1;

        if(attemptRef.current >=5){
            setMessage("Account Locked! Too Many Attempts 🧧")
        }else{
            setMessage(`Invalid Login: Attempt ${attemptRef.current}`)
        }
    }

  return (
    <div style={{width:"300px", margin:"40px auto"}}>
        <h2>Login Tracker</h2>
        <input type='text' placeholder='Enter UserName' ref={userRef}/>
        <br/>
        <br/>
        <input type='password' placeholder='Enter Password' ref={passRef}/>

        <br/>
        <br/>
        <button onClick={handleLogin}>Login</button>
        <p>{message}</p>
    </div>
  )
}

export default LoginTracker2