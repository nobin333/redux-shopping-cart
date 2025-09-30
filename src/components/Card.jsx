import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/features/carts/cartSlice';

const Card = ({product}) => {
    const {name, image, price, } = product || {}
    const dispatch = useDispatch()

    const handleAddToCart = () =>{
        dispatch(addToCart(product))
    }
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-xl  ">
                <figure>
                    <img className='w-full h-48 object-cover'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body text-gray-600">
                    <h2 className="card-title">{name}</h2>
                    <p>{price}</p>
                    <div className="card-actions justify-end">
                        <button onClick={handleAddToCart} className="btn btn-primary">add to cart</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Card;