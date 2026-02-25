import React from 'react'
import { useState } from 'react'
import { FaTrashAlt } from "react-icons/fa";

const Content = () => {
 let [items, setItems] = useState( [
    {id:1, label : "Html & CSS", checked: true},
    {id:2, label : "Javascript", checked: true},
    {id:3, label : "React Js", checked: false}
  ] )
  return (
    <main>
        <div>
            <input type='text'/>
            <button>ADD</button>
        </div>

          <ul>
                {
                  items.map((item)=>{
                    return(
                      <li key={item.id} className='item'>
                        <input type='checkbox' checked = {item.checked} />
                        <label > {item.label} </label>
                        <FaTrashAlt id='delete' role="button" />
                      </li>
                    )
                  })
                }
              </ul>
    </main>
    
  )
}

export default Content