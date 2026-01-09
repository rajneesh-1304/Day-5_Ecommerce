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
import { addItem } from '../../redux/slice/slice.js';

const productSchema = z.object({
  name: z.string(),
  stock: z.string(),
  description: z.string()
});

export default function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const addedProduct = useSelector((state) => state.users.sellerProduct);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const handleClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(productSchema),
    defaultValues: { name:"", stock:"", description:"" },
  });

    const name = watch('name');
  const stock = watch('stock');
  const description =watch('description')
  const isDisabled = !name || !stock || !description;


  const onSubmit = (data) => {
      dispatch(addItem(data));
      setSnackbarMessage('Item Added Successfully!');
      console.log(addedProduct)
      setSnackbarOpen(true);
    } 

 

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ display: 'flex', flexDirection: 'column', width: 300, gap: 2 }}>
          <FormControl variant="standard">
            <TextField
              label="Product name"
              variant="outlined"
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name ? errors.name.message : ''}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Stock"
              type="text"
              variant="outlined"
              {...register('stock')}
              error={!!errors.stock}
              helperText={errors.stock ? errors.stock.message : ''}
            />
          </FormControl>

          <FormControl variant="standard">
            <TextField
              label="Description"
              type="text"
              variant="outlined"
              {...register('description')}
              error={!!errors.description}
              helperText={errors.description ? errors.description.message : ''}
            />
          </FormControl>

          <Button variant="contained" sx={{ mt: 2 }} type="submit" disabled={isDisabled}>
            Add Product
          </Button>
        </Box>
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