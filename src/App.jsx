import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import Dashboard from './pages/Admin/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import Product from './pages/Product'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'

import Cart from './pages/Cart'
import Home from './pages/Home'
import Seller from './pages/seller/Seller'
import AddProduct from './pages/seller/AddProduct/AddProduct'
import UserDetails from './pages/UserDetail/UserDetails'
import UpdateProduct from './pages/seller/UpdateProduct/UpdateProduct'


const App = () => {
  const [searchValue, setSearchValue] = useState('');
  return (
    <BrowserRouter>
      
      <Routes>
        <Route
          path='/'
          element={<Home
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />}
        />
        <Route path='/product/:id' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>} />
        <Route path='/placeorder' element={<ProtectedRoute>
          <PlaceOrder />
        </ProtectedRoute>} />
        <Route path='/user-details' element={<ProtectedRoute>
          <UserDetails />
        </ProtectedRoute>} />
        <Route path='/update-product/:id' element={<ProtectedRoute>
          <UpdateProduct />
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
