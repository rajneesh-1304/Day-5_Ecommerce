import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../redux/slice/slice';

const Card = ({ id, title, thumbnail, price, stock}) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.users.cart);
    const isSeller=useSelector(state => state.users.isSeller);
    const added = cartItems.some(item => item.id === id);

    const handleClick = () => {
        navigate(`/product/${id}`)
    }

    const handleAddToCart = () => {
        if (!added) {
            dispatch(addToCart({ id, title, thumbnail, price, stock }));
        }
    }

    const handleUpdateProduct = () => {
  navigate(`/update-product/${id}`); 
};


    return (
        <div className='card'>
            <div className='card_image'><img className='card_img' src={thumbnail} alt="" /></div>
            <div className='property'>{title}</div>
            <div>
                <button className='product_detail' onClick={handleClick}>Product Detail</button>
            </div>
            <div className='price'>
                {isSeller ? <p className='amount'>Stock: {stock}</p> :
                <p className='amount'>Price: ${price}</p> 
                }
                
                 {isSeller ? 
          <button className='cart_button' onClick={handleUpdateProduct}>
            ✏️ Update
          </button>:
          <button className='cart_button' onClick={handleAddToCart}>
            {added ? '✅ Added' : '🛒 Add'}
          </button>
        }
            </div>
        </div>
    )
}

export default Card;
