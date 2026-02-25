// // rafce - React Arrow Function Component Export
// // rcc - class component .....

// import React from 'react'
// import styled from 'styled-components'
// import CounterApp from './CounterApp';

//  let Button = styled.button`background-color:blue;color:white;width:100px;height:50px`
//  let NewButton = styled(Button)`background-color: red;box-shadow: 10px 10px 10px green`;


// const Content = () => {

//     let headingStyle ={
//         background:"red",
//         color:"white",
//         padding:"10px",
//         boxShadow: "10px 10px 5px gray",
//         border: "2px solid black"
//     }




// //   function printBut(){
// //     console.log("Hello");
// //    }

// let user = "Priya"

// function printBut(e){
//     console.log(e.target.innerText);
//     console.log("Hello");
//     user = "Sandhiya";
//     console.log(user);
    
//    }


// //   function printNew(user){
// //     console.log("hello " + user);
    
// // }

//   function printNew(event){
//     console.log(event.target.innerText);
//     console.log("hello ")
//     user = "Aruvii";
//     console.log(user);
    
// }



//   return (
//     <main>
//         <h1 style={headingStyle}>Main Content - {user} </h1>
        
//         <input type='text' onKeyUp={(e)=>{printBut(e.target)}}/>
        
//         <Button onClick={printBut}>Click Me</Button>

//         {/* <NewButton onClick={ ()=>{printNew("Muruga")}}>Duplicate</NewButton> */}

//         <NewButton onClick={ (e)=>{printNew(e)}}>Duplicate</NewButton>

//         <CounterApp /> 

//     </main>
    
//   )
// }

// export default Content



// ========================================




// rafce - React Arrow Function Component Export
// rcc - class component .....

import React from 'react'
import Shop from './Shop'
import { useState } from 'react'
import { FaTrashAlt } from "react-icons/fa";
import { FaRegEdit } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import { IoIosAddCircle } from "react-icons/io";

const Content = () => {

  let [items, setItems] = useState( [
    {id:1, label : "Html & CSS", checked: true},
    {id:2, label : "Javascript", checked: true},
    {id:3, label : "React Js", checked: false}
  ] )


  let [newItem, setNewItem] = useState("")
  let [isEditing, setIsEditing] = useState(false)
  let [currentEleId, setCurrentEleId] = useState(null)

  let handleChecked = (id)=>{
    let newListItem = items.map((item)=>{
      return item.id === id ? { ...item, checked: !item.checked} : item })
      setItems(newListItem)
  }

  let handleUpdate = (id)=>{
    let listItem = items.find(item=> item.id ===id)
    setNewItem(listItem.label)
    setIsEditing(true);
    setCurrentEleId(id)
  }
let handleAddorSaveItem = ()=>{

   if (newItem.trim() === "") {
    alert("Please enter an item!")   // stop empty add
    return
  }

  if(isEditing){
    let newListItems = items.map((item)=>{
      return  item.id === currentEleId ? {...item, label:newItem} : item
    })
    setItems(newListItems)
    setCurrentEleId(null)
    setNewItem("")
    setIsEditing(false)

  }
  else{
    setItems([...items,{id:items.length+1,label:newItem, checked:false}])
    setNewItem("")
  }

  
}
  


  let handleDelete = (id)=>{
    let newItems = items.filter(item => item.id !==id ).map((item, index)=>{
      return {...item, id:index+1}
    })
    setItems(newItems)
  }

  return (

    <main className='todo-app'>
       {/* <Shop/> */}

      <div>
        <input type='text' value={newItem}  placeholder='Add New Item'
        onChange={(e)=>{setNewItem(e.target.value) ;
        }}/>
        <button onClick={handleAddorSaveItem}> {isEditing ? <CiSaveDown2  color='green'/> : <IoIosAddCircle color='blue'/>} </button>
      </div>

      <ul>
        {
          items.map((item)=>{
            return(
              <li key={item.id} className='item'>
                <input type='checkbox' checked = {item.checked} onChange={()=> handleChecked(item.id)}/>
                <label style={{
                  textDecoration: item.checked ? "line-through" : "none",
                  color: item.checked ? "gray" : "black"
                }}> {item.label} </label>
                <FaRegEdit id='edit' role="button" tabIndex={0} onClick={()=>handleUpdate(item.id)}/>
                <FaTrashAlt id='delete' role="button" tabIndex={0} onClick={()=> handleDelete(item.id)}/>
              </li>
            )
          })
        }
      </ul>

    </main>
    
  )
}

export default Content







