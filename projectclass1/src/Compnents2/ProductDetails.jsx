import React, { useContext } from 'react'
import PropTypes from 'prop-types'
import { UserContext } from '../App'



// const ProductDetails = ({Name,Price,Description}) => {
const ProductDetails = () => {

  let {user} = useContext(UserContext)
  return (
    <section>
        {/* <h3> {Name} </h3>
        <h6> {Price} </h6> */}
       {/*  */}

       <h1>User : {user.uName}</h1>
       <h1>Email: {user.email}</h1>
    </section>
  )
}

export default ProductDetails

// ProductDetails.defaultProps = {
//     Name : "SAMSUNG", 
//     Price : 2000,
//     Description : "12GB RAM with 240GB"
//  }

// ProductDetails.PropTypes = {
//     Name : PropTypes.string.isRequired,
//     Price : PropTypes.number.isRequired,
//     Description : PropTypes.string.isRequired
// }

