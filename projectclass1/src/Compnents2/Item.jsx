import React from 'react'
import ItemDetails from './ItemDetails'

const Item = () => {
  return (
    <section>
        <ItemDetails 
            pname="Laptop"
            price="45000"
            qty="10"
            seller="Lenova"
            color="white"
        
        />
    </section>
  )
}

export default Item