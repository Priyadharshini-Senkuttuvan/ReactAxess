import {createSlice} from '@reduxjs/toolkit'


const initialState = [
    {
        id : "1",
        title : "Learning Redux Toolkit",
        content : "gjhgkh yiwjd jhkjd"
    },
     {
        id : "2",
        title : "Toolkit",
        content : "yiwjd jhkjd"
    }
]

const postsSlice = createSlice({
    name: "posts",
    initialState,
    reducers:{}
})

export  default postsSlice.reducer