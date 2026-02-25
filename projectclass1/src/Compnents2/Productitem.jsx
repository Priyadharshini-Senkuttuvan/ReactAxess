import React from 'react'
import ProductDetails from './ProductDetails';

const Productitem = ({product}) => {
  return (
    <div>
        <h3> Displaying Productitem</h3>
          <section>
            <h3> {product.name} </h3>
            <p> {product.price} </p>
            <p> {product.description} </p>
        </section> 
        <ProductDetails 
                    Name = {product.name}
                    Price = {product.price}
                    Description = {product.description}
                
                />
    </div>
  )
}

export default Productitem