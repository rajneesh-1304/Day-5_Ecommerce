import React from 'react';
import './cart.css'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, decrementQuantity, incrementQuantity, removeFromCart } from '../redux/slice/slice';

const Cart = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.users.cart);
    const userDetails = useSelector(state => state.users.userDetails);
    const isAuthenticated = useSelector(state => state.users.isAuthenticated);
    const handleIncrement = (id) => {
        dispatch(incrementQuantity(id));
    };

    const handleDecrement = (id) => {
        dispatch(decrementQuantity(id));
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
    };

    const placeOrder = () => {
        if (isAuthenticated) {
            if (!userDetails) {
                navigate('/user-details');
            } else {
                dispatch(clearCart());
                navigate('/placeorder');
            }
        } else {
            navigate('/login')
        }
    }

    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className='cart'>
            <h1>Your Cart</h1>
            {cartItems.length === 0 ? <p>Cart is empty</p> :
                cartItems.map(item => (
                    <div key={item.id} className='cart_item'>
                        <img src={item.thumbnail} alt={item.title} width={50} />
                        <p>{item.title}</p>
                        <p>${item.price}</p>
                        <div >
                            <button onClick={() => handleDecrement(item.id)}>-</button>
                            <span>{item.quantity}</span>
                            <button onClick={() => handleIncrement(item.id)}>+</button>
                        </div>
                        <button className="remove_button" onClick={() => handleRemove(item.id)}>
                            Remove
                        </button>
                    </div>
                ))}
            <h2>Total: ${total}</h2>
            <div className="place_order_wrapper">
                <button className='place' onClick={placeOrder}>
                    Place Order
                </button>
            </div>

        </div>
    )
}

export default Cart;
