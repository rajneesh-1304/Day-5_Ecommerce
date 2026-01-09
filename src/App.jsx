import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Dashboard from './pages/Admin/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Product from './pages/Product'

import Cart from './pages/Cart'
import Home from './pages/Home'
import Seller from './pages/seller/Seller'
import AddProduct from './pages/seller/AddProduct'


const App = () => {
  const [searchValue, setSearchValue] = useState('');
  const [cartItems, setCartItems] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cartItems');
      if (!savedCart) return [];
      return JSON.parse(savedCart);
    } catch (error) {
      console.error("Invalid cartItems in localStorage. Resetting...");
      localStorage.removeItem('cartItems');
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);
  return (
    <BrowserRouter>
      
      <Routes>
        <Route
          path='/'
          element={<Home
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            cartItems={cartItems}
            setCartItems={setCartItems}
          />}
        />
        <Route path='/product/:id' element={<Product />} />
        <Route path='/cart' element={<Cart cartItems={cartItems} setCartItems={setCartItems} />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>} />
        <Route path='/additem' element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />
        <Route path='/seller' element={<ProtectedRoute>
          <Seller />
        </ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
