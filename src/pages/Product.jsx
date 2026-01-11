import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import '../index.css'
import { useSelector } from 'react-redux';

const Product = () => {
  const { id } = useParams();
  const product = useSelector(state=> state.users.sellerProduct);
  const detail = product.find(p => p.id === id);

  if (!product) {
    return <div>Loading product details...</div>;
  }

  return (
    <div>
    <div className='detail'>
      <div className='detail_left'><img className='detail_img' src={detail.imageUrl} alt="" /></div>
      <div className='detail_right'>
        {console.log(detail)}
        <p className='detail_title'>{detail.title}</p>
        <p className='detail_description'>{detail.description}</p>
        <p className='detail_price'>Price : ${detail.price}</p>
        <p className='detail_price'>Stock : {detail.stock}</p>
      </div>
    </div>
    </div>
  );
};

export default Product;
