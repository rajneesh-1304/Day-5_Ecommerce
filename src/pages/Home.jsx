import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Card from '../components/Card.jsx';
import Navbar from '../components/Navbar.jsx';
import { useSelector } from 'react-redux';

const Home = ({ searchValue, setSearchValue, cartItems, setCartItems }) => {
  const [products, setProducts] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage=10;
  const indexofLastElement = currentPage* itemsPerPage;
  const indexOfFirstElement = indexofLastElement - itemsPerPage;
  const pageno=indexofLastElement/itemsPerPage;
  const totalPages=Math.ceil(products.length/itemsPerPage);
  const filteredProducts = products.slice(indexOfFirstElement, indexofLastElement);
  const addedProduct = useSelector((state) => state.users.sellerProduct);


  const fetchProducts = async (query) => {
    try {
      setProducts(addedProduct)
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // useEffect(() => {
  //   if (products.length === 0) {
  //     productPerPage();
  //   }
  // }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setCurrentPage(pageno);
      fetchProducts(searchValue);
    }, 2000);
    return () => clearTimeout(debounceTimer);
  }, [searchValue]);


  return (
    <>
    <Navbar
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />
      
      <div className="home">

         {filteredProducts.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            thumbnail={card.imageUrl}
            title={card.name}
            price={card.stock}
            // cartItems={cartItems}
            // setCartItems={setCartItems}
          />
        ))} 
      </div>

      <div className="pagination">
        <button
        disabled={currentPage===1}
        onClick={()=> setCurrentPage(prev => prev-1)}>
          Prev
        </button>

        <span> Page {currentPage} of {totalPages}</span>

        <button
        disabled={currentPage===totalPages}
        onClick={()=> setCurrentPage(prev => prev+1)}>
          Next
        </button>
      </div>
    </>
  );
};

export default Home;
