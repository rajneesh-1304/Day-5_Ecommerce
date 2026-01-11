import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './dashboard.css';
import { useNavigate } from 'react-router-dom';
import { logout, toggleBlockProduct } from '../../redux/slice/slice';

const Dashboard = () => {
  const user = useSelector(state => state.users.currUser);
  const products = useSelector(state => state.users.sellerProduct);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentProducts = products.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const totalPages = Math.ceil(products.length / itemsPerPage);

  const logoutHandler = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="container">
      <div className="header">
        <h1 className="heading">Welcome Admin {user.email}</h1>
        <button className="logout_button" onClick={logoutHandler}>
          Logout
        </button>
      </div>

      <div className="admin_product_grid">
        {currentProducts.map(product => (
          <div key={product.id} className="admin_product_card">
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>

            <span className={product.blocked ? 'blocked' : 'active'}>
              {product.blocked ? '❌ Blocked' : '✅ Active'}
            </span>

            <button
              className={product.blocked ? 'unblock_btn' : 'block_btn'}
              onClick={() => dispatch(toggleBlockProduct(product.id))}
            >
              {product.blocked ? 'Unblock' : 'Block'}
            </button>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(prev => prev - 1)}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(prev => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
