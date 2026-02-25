
import './App.css'
import Content from './Components/Content'
import Home from './Components/Home'
import Login from './Components/Login'
import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom"
import Product from './Components/Product'
import SignUp from './Components/SignUp'
import ProductList from './Components/ProductList'
import ProductDetails from './Components/ProductDetails'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NavBar from './Components/NavBar'
import NotFound from './Components/NotFound'
import NewProduct from './Components/NewProduct'

function App() {

   let user = "Murugar"

  return (

      <div className='App'>
          
        
        <Router>
          {/* <ol>
            <li> <Link to="/">Home</Link> </li>
            <li> <Link to="/products">Product</Link> </li>
            <li> <Link to={`/login/${user}`}>Login</Link> </li>
            <li> <Link to="/sign-up">Sign-Up</Link> </li>
            <li> <Link to="/content">Content</Link> </li>
          </ol> */}

          <NavBar/>
          <Routes>
            <Route path='/' element={ <Home/> }/>
            <Route path='/products' element={ <Product/> } >
              <Route index element={<ProductList/>}/>
              <Route path='list' element={ <ProductList/> }/>
              <Route path='details' element={ <ProductDetails/> } />
            </Route>
            <Route path='/login/:user' element={ <Login/> }/>
            <Route path='/sign-up' element={ <SignUp/> }/>
            <Route path='/content' element={ <Content/> }/>
            <Route path='/newProduct' element={<NewProduct/>}/>
            <Route path='*' element={<NotFound/>}/> 
          </Routes>
        </Router>
      </div>
    
    
  )
}

export default App







