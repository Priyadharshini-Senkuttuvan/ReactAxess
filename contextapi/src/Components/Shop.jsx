import React, { useState } from 'react'
import Productitem from './Productitem'


const Shop = () => {

    let [product, setproduct] = useState( { name: "iphone7", price: 100000, description: "8GB RAM with 128GB" } )
  return (
    <div>
        <h1>Welcome to my Shop</h1>
        <Productitem product = {product}/>
    </div>
  )
}

export default Shop