import React from 'react'
// import Navbar from './Components/Navbar'
import {Route,RouterProvider} from 'react-router-dom'
import { createBrowserRouter,createRoutesFromElements} from "react-router-dom"

import Home from './Pages/Home'
import Products from './Pages/Products'
import About from './Pages/About'
import Contact from './Pages/Contact'
import RootLayout from './layout/RootLayout'
import ContactLayout from './layout/ContactLayout'
import Contactinfo from './Components/Contactinfo'
import ContactForm from './Components/ContactForm'
import Counter from './Pages/Counter'
import FoodOrder from './Pages/FoodOrder'
import HookUeMemo from './Pages/HookUeMemo'
import ThemeSwitcher from './Pages/ThemeSwitcher'
import LoginForm from './Pages/LoginForm'
import UserProfile from './Pages/UserProfile'

 
 

const App = () => {

  const router = createBrowserRouter(

    createRoutesFromElements(
      <Route path='/' element={<RootLayout/>}>

          <Route index element = {<Home/>}/>

          <Route path='products' element = {<Products/>}/>

          <Route path='about' element = {<About/>}/>
          <Route path='hookusememo' element={<HookUeMemo/>}/>
           <Route path='toggle' element={<ThemeSwitcher/>}/>

          <Route path='loginform' element={<LoginForm/>}/>

          {/* <Route path='contact' element = {<Contact/>}/> */}

          <Route path='contact' element = {<ContactLayout/>}>

              <Route path='info' element = {<Contactinfo/>}/>
              <Route path='form' element = {<ContactForm/>}/>
          </Route>

          <Route path='counter' element={<Counter/>}/>
          <Route path='foodorder' element={<FoodOrder/>}/>
         
         <Route path='user/:id' element={<UserProfile/>}/>

      </Route>
    )
  )


  return (
   
    <RouterProvider router={router} />
  )
}

export default App