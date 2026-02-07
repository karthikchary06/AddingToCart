import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    products: [
        { id: 1, name: "Laptop", price: 50000 },
        { id: 2, name: "Phone", price: 30000 },
        { id: 3, name: "Headset", price: 5000 },
    ]
}


const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {}
})

export default productSlice.reducer