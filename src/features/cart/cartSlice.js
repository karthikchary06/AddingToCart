import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: []
}

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const productId = action.payload;
            const item = state.items.find(
                (i) => i.productId === productId
            )
            if (item) {
                item.quantity += 1
            } else {
                state.items.push({ productId, quantity: 1 })
            }
        },

        removeFromCart(state, action) {
            state.items = state.items.filter(
                (i) => i.productId != action.payload)
        },

        increaseQty(state, action) {
            const item = state.items.find(
                (i) => i.productId === action.payload
            )
            if (item) {
                item.quantity += 1
            }
        },

        decreaseQty(state, action) {
            const item = state.items.find(
                (i) => i.productId === action.payload
            );
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },
    }
})

export const {
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
} = cartSlice.actions

export default cartSlice.reducer

