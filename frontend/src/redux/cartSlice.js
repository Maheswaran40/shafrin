import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name : "cart",
    initialState : [],
    reducers : {
        addItem(state ,action){
            console.log(action.payload);
            state.push(action.payload)
            
        },
        removerItem(state,action){
            let newProduct = state.filter((v)=> v.id !== action.payload)
            return newProduct
        }
    }
})

export default cartSlice.reducer

export let {addItem,removerItem} = cartSlice.actions