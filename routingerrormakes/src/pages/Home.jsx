import React from 'react'
import { useNavigate } from 'react-router-dom'



const Home = ({user, setUser}) => {

  const navigator = useNavigate();
  const handleSubmit = (e)=>{
    e.preventDefault();
    navigator("/quiz")
  }

  return (
    <div>
        <h1>Welcome to Quiz App</h1>
        <form onSubmit={handleSubmit}> 
          <section>
            <label htmlFor='name'>Name</label>
            <input type='text' id='name' name='name' required onChange={(e) => setUser(e.target.value)}
            />
          </section>
          <br/>
          <button disabled={user.length === 0} type='submit'>Submit</button>
        </form>

        {/* <a href='/quiz'>
            <button>Start Quiz</button>
        </a> */}
    </div>
  )
}

export default Home