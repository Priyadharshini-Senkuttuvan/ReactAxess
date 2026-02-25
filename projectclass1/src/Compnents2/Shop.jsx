import React, { useState } from 'react'
import Productitem from './Productitem'

const Shop = () => {

    let [product, setproduct] = useState( { name: "iphone7", price: 1000, description: "New Model" } )
  return (
    <div>
        <h1>Welcome to my Shop</h1>
        <Productitem product = {product}/>
    </div>
  )
}

export default Shop