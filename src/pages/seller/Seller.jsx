import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../../redux/slice/slice.js'
import './seller.css'
import { useNavigate } from 'react-router-dom'
import Card from '@mui/material/Card'
import axios from 'axios'

const Seller = () => {
    const user = useSelector(state => state.users.currUser)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const indexofLastElement = currentPage * itemsPerPage;
    const indexOfFirstElement = indexofLastElement - itemsPerPage;
    const totalPages = Math.ceil(products.length / itemsPerPage);
    const filteredProducts = products.slice(indexOfFirstElement, indexofLastElement);
    const pageno=indexofLastElement/itemsPerPage;
    const addedProduct = useSelector((state) => state.users.sellerProduct);

    const handleAddProduct = ()=>{
        navigate('/additem')
    }

    useEffect(() => {
        if (products.length === 0) {
            setProducts(addedProduct)
        }
    }, []);

    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            setCurrentPage(pageno);
        }, 2000);
        return () => clearTimeout(debounceTimer);
    }, []);
    const logoutHandler = () => {
        dispatch(logout());
        navigate('/');
    };

    return (
        <div className='container'>
            <div><h1 className='heading'>Welcome {user.email}</h1>
                <button className='logout_button' onClick={logoutHandler}>
                    Logout
                </button>
            </div>
            <div>
                <button onClick={handleAddProduct}>Add Product</button>
            </div>
            <div className="home">
                {filteredProducts.map((item) => (
        <div key={item.id} className="item-card">
          <p><strong>Name:</strong> {item.name}</p>
          <p><strong>Stock:</strong> {item.stock}</p>
          <p><strong>Description:</strong> {item.description}</p>
        </div>
      ))}
<div>{console.log(addedProduct)}</div>
                
            </div>

            <div className="pagination">
                <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(prev => prev - 1)}>
                    Prev
                </button>

                <span> Page {currentPage} of {totalPages}</span>

                <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(prev => prev + 1)}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default Seller;
