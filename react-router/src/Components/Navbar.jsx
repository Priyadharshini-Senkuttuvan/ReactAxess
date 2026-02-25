import React from 'react'
import logo from "../assets/logo.jpeg"
import {Link, NavLink,useNavigate} from 'react-router-dom'

const Navbar = () => {

  const navigate = useNavigate()

  return (
    <div className='navbar'>
        <img src={logo} alt='logo image' height={"60px"} width={"100px"}></img>
        <ul>
            <NavLink to="/"><li>Home</li></NavLink>
            {/* <NavLink to="/products"><li>Product</li></NavLink> */}
            {/* <NavLink to="/about"><li>About</li></NavLink> */}
            <NavLink to="/contact"><li>Contact</li></NavLink>
            <NavLink to="/counter"><li>Counter</li></NavLink>
            <NavLink to="/foodorder"><li>FoodOrder</li></NavLink>
           <NavLink to="/hookusememo"><li>HookUeMemo</li></NavLink>

           <NavLink to="/toggle"><li>Toggle</li></NavLink>
            <NavLink to="/loginform"><li>Login</li></NavLink>
            <NavLink to="/user/:id"><li>User</li></NavLink>
        </ul> 

        <button onClick={()=>navigate('/about',{replace:true})}>Get Started</button>
    </div>
  )
}

export default Navbar 