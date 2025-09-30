import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Card from '../components/Card';
import { useForm } from "react-hook-form"
import { addProducts } from '../redux/features/products/productSlice';
// import { type } from './../../node_modules/react-hook-form/dist/types/errors.d';

const Home = () => {
    const products = useSelector((state) =>
        state.products
    )
    // console.log(products)
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        // watch,
        // formState: { errors },
    } = useForm()
    const onSubmit = (data) => dispatch(addProducts(data))

    return (
        <div className=' grid lg:grid-cols-3 grid-cols-1 p-8'>
            <div className=' col-span-2'>
                <div className='grid lg:grid-cols-2 grid-cols-1 gap-8'>
                    {
                        products.length ? products.map((product, index) => (<Card key={index} product={product}></Card>)) : <p>No product found!</p>
                    }
                </div>
            </div>
            <div>
                <h1>Add New Product!!</h1>
                <form onSubmit={handleSubmit(onSubmit)} className='h-48'>
                    <input type="text" {...register("name", { required: true })} name='name' placeholder="Product Name" className="input input-primary w-full" />
                    <select defaultValue="Pick a category" {...register("category", { required: true })} name='category' className="select w-full bg-primary-content">
                        <option disabled={true}>Pick a category</option>
                        <option>Electronics</option>
                        <option>Fashion</option>
                        <option>Bottle</option>
                        <option>Watch</option>
                    </select>
                    <input type="text" {...register("image", { required: true })} name='image' placeholder="Image Url" className="input input-primary w-full" />
                    <div className='flex'>
                        <input type="text" {...register("price", { required: true })} name='price' placeholder="Price" className="input input-primary " />
                        <input type="date" {...register("date", { required: true })} name='date' className="input input-primary" />
                    </div>
                    <button className='btn btn-primary w-full bg-indigo-700' type='submit'>Add Product</button>
                </form>
            </div>
        </div>
    );
};

export default Home;