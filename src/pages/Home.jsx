import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Card from '../components/Card.jsx';
import Navbar from '../components/Navbar.jsx';
import { useSelector } from 'react-redux';

const Home = ({ searchValue, setSearchValue}) => {
  const [products, setProducts] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const indexofLastElement = currentPage * itemsPerPage;
  const indexOfFirstElement = indexofLastElement - itemsPerPage;
  const pageno = indexofLastElement / itemsPerPage;
  const filProducts= products
    .filter(product => !product.blocked)
    .filter((product) => {
      if (!searchValue) return true;

      const query = searchValue.toLowerCase();

      return (
        product.name?.toLowerCase().includes(query) ||
        product.category?.toLowerCase().includes(query) ||
        product.id?.toString().includes(query)
      );
    });
  const totalPages = Math.ceil(
    filProducts.length / itemsPerPage
  );

  const filteredProducts = filProducts.slice(indexOfFirstElement, indexofLastElement);

  const addedProduct = useSelector((state) => state.users.sellerProduct);


  useEffect(() => {
    setProducts(addedProduct);
  }, [addedProduct]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchValue]);



  return (
    <>
      <Navbar
        searchValue={searchValue}
        setSearchValue={setSearchValue}
      />

      <div style={{marginTop:"100px"}}>
        <div className="home">

        {filteredProducts.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            thumbnail={card.imageUrl}
            title={card.name}
            price={card.price}
          />

        ))}
      </div>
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
    </>
  );
};

export default Home;
