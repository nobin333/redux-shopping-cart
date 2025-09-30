import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'carts',
    initialState: [],
    reducers: {
        addToCart: (state, action) => {
            console.log(action.payload)
            const existingProduct = state.find((product)=> product.productId === action.payload.id)
            if(existingProduct){
                alert("Product already added!!")
            }else{
                state.push({
                    ...action.payload,
                    id: Date.now(),
                    productId :action.payload.id,
                    quantity : 1,

                })
            }
        },
        decreaseQuantity:(state, action) => {
          const product = state.find((product) => product.id === action.payload)
          if(product && product.quantity > 1){
            product.quantity--
          }  
        },
        increaseQuantity:(state, action) => {
            const product = state.find((product) => product.id === action.payload)
          if(product){
            product.quantity++
          }
        },
        removeFromCart:(state, action) => {
            return state.filter((product)=> product.id !== action.payload)
        }

    },
})

export const { addToCart, decreaseQuantity, increaseQuantity,removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;