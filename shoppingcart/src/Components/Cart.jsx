import React from 'react'
import { useState } from 'react'

const Cart = () => {

    const products = [
        {id:1, name:"Laptop",price:22000},
        {id:2, name:"Mobile",price:10000},
        {id:3, name:"Earphones",price:4000},
        {id:4, name:"Powerbank",price:8000}
    ]

    const [cart,setCart] = useState([]);

    const addToCart = (product)=>{
        setCart([...cart, product])
    }


    const removeFrmCart = (index)=>{

        const updatedCart = cart.filter((_,i) => i!==index)
        setCart(updatedCart)

    }

  return (
    <div style={{padding:"20px"}}>
        <h1>Myntra</h1>
        <h2>Products</h2>
        {
            products.map((product)=>{
                return(
                    <div style={{marginBottom:"10px"}}>
                    <strong>{product.name}</strong> - Rs.{product.price}
                    <button style={{marginLeft:"20px"}} onClick={()=>addToCart(product)}>Add to cart</button>
                </div>
                )
            
            })
        }
            <hr />
            <h2>My Cart</h2>
            <h3>Total products in the Cart {cart.length}</h3>

            {
                cart.length === 0 && <p>My Cart is Empty </p>
            }
            {
                cart.map((item,index)=>{
                    return(
                        <div>{item.name} - Rs. {item.price}
                        
                        <button onClick={()=>{removeFrmCart(index)}}>Remove</button>
                        
                        </div>
                    )
                })
            }
            
            <div></div>
        
    </div>
  )
}

export default Cart