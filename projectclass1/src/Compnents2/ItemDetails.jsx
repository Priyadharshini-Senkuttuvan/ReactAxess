import React from 'react'

const ItemDetails = (info) => {

  return (
    <fieldset>
        <legend>{info.pname}</legend>
        <p>Cost - Rs.{info.price}</p>
        <p>Seller - {info.seller}</p>
        <p>Variant - {info.color}</p>
        <p>Quantity - {info.qty}</p>
    </fieldset>
  )
}

export default ItemDetails