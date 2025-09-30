import { createSlice } from '@reduxjs/toolkit'

const initialState = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 79.99,
        category: "Electronics",
        image: "https://images.pexels.com/photos/7241360/pexels-photo-7241360.jpeg",
        date: "2024-01-15"
    },
    {
        id: 2,
        name: "Organic Cotton T-Shirt",
        price: 24.99,
        category: "Clothing",
        image: "https://images.pexels.com/photos/22441291/pexels-photo-22441291.jpeg",
        date: "2024-02-10"
    },
    {
        id: 3,
        name: "Stainless Steel Water Bottle",
        price: 29.95,
        category: "Kitchen",
        image: "https://images.pexels.com/photos/11031198/pexels-photo-11031198.png",
        date: "2024-01-28"
    },
    // {
    //     id: 4,
    //     name: "Smart Fitness Watch",
    //     price: 199.99,
    //     category: "Electronics",
    //     image: "https://images.pexels.com/photos/5081914/pexels-photo-5081914.jpeg",
    //     date: "2024-03-05"
    // },
    // {
    //     id: 5,
    //     name: "Leather Wallet",
    //     price: 45.50,
    //     category: "Accessories",
    //     image: "https://example.com/images/wallet.jpg",
    //     date: "2024-02-22"
    // },
    // {
    //     id: 6,
    //     name: "Ceramic Coffee Mug Set",
    //     price: 35.00,
    //     category: "Kitchen",
    //     image: "https://example.com/images/mugset.jpg",
    //     date: "2024-01-10"
    // },
];

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProducts: (state, action) => {
            state.push({
                id: state.length > 0 ? state[state.length-1].id: 1,
                ...action.payload
            })
        },
    },
})

export const { addProducts } = productSlice.actions

export default productSlice.reducer