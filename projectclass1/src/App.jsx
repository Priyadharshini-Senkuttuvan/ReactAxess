
// import Header from './Components/Header'
// import Footer from './Components/Footer'

// import './App.css'
// import Content from './Components/Content'
// import User from './Compnents2/User'
// import Product from './Compnents2/Product'
// import Customer from './Compnents2/Customer'
// import Item from './Compnents2/Item'
// import { useEffect } from 'react';
// import StudentCard from './Component3/StudentCard'
// import Counter from './Components/Counter'
// import LoginTracker from './Component3/LoginTracker'
// import LoginTracker2 from './Component3/LoginTracker2'
// import SmartSearch from './Component3/SmartSearch'
// import Condition from './Components/Condition'
// import Shop from './Compnents2/Shop'

// function App() {

//   let user = "priya"

//   useEffect(()=>{
//   console.log("Components Loaded") 
// },[])

//   return (
//     <div className='App'>
//       {/* <Header user={user} />
//       <Content />
//       <Footer user="siva" /> */}
        
//         {/* <User /> */}

//         {/* <Product/> */}
//         {/* <Customer/> */}
//         {/* <StudentCard/>
//         {/* <Item/> */}
//         {/* <Counter/> */} 
//         {/* <LoginTracker/> */}
//         {/* <LoginTracker2/> */}
//         {/* <SmartSearch/> */}
//         {/* <Condition/> */}
//         {/* <Shop/> */}
//         <Content/>
//     </div>


    
//   )
// }

// export default App




import Header from './Components/Header'
import Footer from './Components/Footer'

import './App.css'
import { createContext, useState } from 'react'
import ProductDetails from './Compnents2/ProductDetails'


export const UserContext = createContext();


function App() {
let [user, setUser] = useState( { uName:"priya", age:35, email:"abc@gmail.com" })


   return (

    
      <UserContext.Provider value={{user}}>
        <div>
          
          <Header/>
          <ProductDetails/>
          <Footer/>
        </div>
       
      </UserContext.Provider>
      
    
  )
}

export default App

