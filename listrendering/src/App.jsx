
import Header from './Components/Header'
 import Footer from './Components/Footer'
import Content from './Components/Content'
import './App.css'
// import Content from './Component2/Content'
import { useState } from 'react'
import { createContext } from 'react'

export const UserContext = createContext();

function App() {

let [user, setUser] = useState( { uName:"priya", age:35, email:"abc@gmail.com" })
  

// console.log(UserContext);


  return (

    <UserContext.Provider value={{user}}>
        <div className='App'>
           <Header/> 
          <Content />  
           <Footer />   

          {/* <Content/>  */}
    </div>
      </UserContext.Provider>
    
  )
}

export default App

