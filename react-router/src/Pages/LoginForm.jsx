import React from 'react'
import useInput from '../Hooks/useInput'

const LoginForm = () => {


    const username = useInput("")
    const password = useInput("")

    const handleSubmit = (e)=>{
        e.preventDefault()
        alert(`Username : ${username.value}`)
        username.reset()
        password.reset()

    }
  return (
    <form onSubmit={handleSubmit}>
        <div>
            <input type='text' placeholder='Username' value={username.value} onChange={username.handleChange}/>

        </div>

        <div>
            <input type='password' placeholder='Password' value={password.value} onChange={password.handleChange}/>

        </div>

        <button type='submit'>Login</button>
    </form>
  )
}

export default LoginForm