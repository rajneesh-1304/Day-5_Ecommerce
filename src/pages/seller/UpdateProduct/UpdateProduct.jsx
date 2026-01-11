import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../../../redux/slice/slice.js';
import { useParams } from 'react-router-dom';
import { updateItem } from '../../../redux/slice/slice.js';
import './updateproduct.css';

const productSchema = z.object({
  name: z.string().min(1, 'Product name required'),
  stock: z.string().min(1, 'Stock required'),
  price: z.string().min(1, 'Price required'),
  imageUrl: z.string().url('Enter valid image URL'),
  description: z.string().min(1, 'Description required'),
});

export default function UpdateProduct() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector(state => state.users.sellerProduct);
  const product = products.find(p => p.id === id);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: product,
  });

  const onSubmit = (data) => {
      dispatch(updateItem({...data, id}));
      setSnackbarMessage('Product Updated Successfully!');
      setSnackbarOpen(true);
      setTimeout(() => {
        navigate('/seller')
      }, 1200);
    } 

 

  return (
    <div className='add_product_container'>
      <form onSubmit={handleSubmit(onSubmit)} className='add_product_form'>
        <h2>Update Product</h2>

        <TextField
          label="Product Name"
          {...register('name')}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          label="Stock"
          {...register('stock')}
          error={!!errors.stock}
          helperText={errors.stock?.message}
        />

        <TextField
          label="Price"
          {...register('price')}
          error={!!errors.price}
          helperText={errors.price?.message}
        />

        <TextField
          label="Image URL"
          {...register('imageUrl')}
          error={!!errors.imageUrl}
          helperText={errors.imageUrl?.message}
        />

        <TextField
          label="Description"
          multiline
          rows={3}
          {...register('description')}
          error={!!errors.description}
          helperText={errors.description?.message}
        />

        <Button variant="contained" type="submit">
          Update Product
        </Button>
      </form>


      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={handleClose}
        message={snackbarMessage}
      />
    </div>
  );

};