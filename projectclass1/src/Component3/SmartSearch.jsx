import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { useRef } from 'react'


const SmartSearch = () => {

    const [search, setSearch] = useState("")
    const [history, setHistory] = useState([])

    const inputRef = useRef(null) //input box heighlight pantrathukaga
    const prevSearchRef = useRef("")

     useEffect(()=>{
        inputRef.current.focus()
    },[])

    useEffect(()=>{
        if(search !== ""){
            prevSearchRef.current = search;
            setHistory((prev)=> [...prev, search])
        }
    }, [search])

    const searchclear = () => {
    setSearch("")                   
    inputRef.current.focus()       
  }

  const clearHistory = ()=>{
    setHistory([]);
  }

  return (
    <div align="center">
        <h1>Smart Search</h1>
        <input type='text' value={search} placeholder='Type t Search' onChange={(e)=>setSearch(e.target.value)} ref={inputRef}/>

        <p><h3>Searching For :</h3> {search}</p>
        <p>Previus Search: {prevSearchRef.current}</p>

    <h4>Search Histort: </h4>

    <ul>
    {
        history.map((item,index)=>{
            return(
                 <li key={index}>{item}</li>
            )
           
        })
    }
    </ul>

        <button onClick={searchclear}>Clear</button>
        <button onClick={clearHistory}>Clear History</button>
    </div>
  )
}

export default SmartSearch