import React from 'react'
import '../index.css'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../redux/slice/slice';

const Navbar = ({ searchValue, setSearchValue }) => {
const navigate = useNavigate();
  const dispatch = useDispatch();

  const { isAuthenticated, isCustomer } = useSelector(
    (state) => state.users
  );
  const cartt = ()=>{
    navigate('/cart')
  }

  const handleLogin= ()=>{
    navigate('/login')
  }
  const handleLogout = () => {
    dispatch(logout()); 
    navigate('/login');
  };
  return (
    <div className='navbar'>
      <h1 className='heading'>ShopHub</h1>
      <input
        className='search_bar'
        placeholder='Search...'
        type="text"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <div className='login_space_on_front'>
        <button className='cart_button' onClick={cartt}>🛒 Cart</button>
      {isAuthenticated && isCustomer ? (
          <button className='cart_button' onClick={handleLogout}>
            Logout
          </button>
        ) : (
          <button className='cart_button' onClick={handleLogin}>
            Login
          </button>
        )}
        </div>
    </div>
  );
};

export default Navbar;
