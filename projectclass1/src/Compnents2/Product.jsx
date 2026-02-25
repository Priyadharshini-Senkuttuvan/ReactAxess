import React from 'react'

const Product = () => {

    let allproduct = [
        {pname: "Printer", cost: 20000, color: "white", seller: "HP"},
        {pname: "Laptop", cost: 5000, color: "white", seller: "HP"},
        {pname: "Mobile", cost: 12000, color: "white", seller: "HP"},
        {pname: "Charger", cost: 1000, color: "white", seller: "HP"}
    ]
  return (
   <section>
    <h1>Products Details: </h1>
    <table>
        <thead>
            <tr>
                <th>SI NO</th>
                <th>Product_Name</th>
                <th>Price</th>
                <th>Color</th>
                <th>Seller</th>
            </tr>
        </thead>
        <tbody>

            {
                allproduct.map((Product, index)=>{
                    return(
                        <tr>
                            <td>{index +1}</td>
                            <td>{Product.pname}</td>
                            <td>{Product.cost}</td>
                            <td>{Product.color}</td>
                            <td>{Product.seller}</td>
                        </tr>
                    )
                })
            }
        </tbody>
    </table>

   </section>
  )
}

export default Product