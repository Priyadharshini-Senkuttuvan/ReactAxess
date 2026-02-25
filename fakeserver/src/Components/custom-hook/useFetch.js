import { useState } from "react";
import { useEffect } from "react";
import axios from "axios"

function useFetch(url) {
  let [products, setProducts] = useState([]);
  let [error, setError] = useState("");
  let [isLoading, setIsLoading] = useState(true);

  useEffect(()=>{
    let fetchApi = async()=>{
        try{

            // let response = await fetch(URL)

            let response = await axios.get(url)

            // if(response.ok){
            //     let data = await response.json()
            //     setProducts(data)
            // }
            // else{
            //     throw new Error("Data Not Found")
            // }

            setProducts(response.data)

        }
        catch(error){
            setError(error.message)
        }finally{
            setIsLoading(false)
        }
    }
    fetchApi()
  },[])

  return {products,error,isLoading}
}

export default useFetch;
