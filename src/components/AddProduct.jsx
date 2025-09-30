import React from 'react';

const AddProduct = () => {
    return (
        <div>
            {/* <h1>Add New Product!!</h1>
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
                <button className='btn btn-primary w-full bg-indigo-700' type='submit'>submit</button>
            </form> */}
        </div>
    );
};

export default AddProduct;