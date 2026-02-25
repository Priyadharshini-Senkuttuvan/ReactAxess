import React from 'react'
import {useParams} from "react-router-dom"


const UserProfile = () => {
    const params = useParams
  return (
    <div>
        <h2>User Profile Page</h2>
        <p>User ID : {params.id}</p>
    </div>
  )
}

export default UserProfile