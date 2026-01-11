import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../../redux/slice/slice';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const UserDetailsSchema = z.object({
  name: z.string().min(3, { message: 'Name must be at least 3 characters' }),
  phone: z.string().regex(/^[0-9]{10}$/, { message: 'Phone must be 10 digits' }),
  address: z.string().min(5, { message: 'Address is required' }),
  city: z.string().min(2, { message: 'City is required' }),
  pincode: z.string().regex(/^[0-9]{6}$/, { message: 'Pincode must be 6 digits' }),
});

export default function UserDetails() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(UserDetailsSchema),
    defaultValues: {
      name: '',
      phone: '',
      address: '',
      city: '',
      pincode: '',
    },
  });

  const onSubmit = (data) => {
    dispatch(setUserDetails(data));
    setSnackbarMessage('Details saved successfully');
    setSnackbarOpen(true);

    setTimeout(() => {
      navigate('/placeorder');
    }, 1200);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div style={{textAlign:"center", fontSize:"20px", fontWeight:"700"}}>User Details : </div>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: 350,
            gap: 2,
            margin: 'auto',
            mt: 4,
          }}
        >
          <TextField
            label="Full Name"
            {...register('name')}
            error={!!errors.name}
            helperText={errors.name?.message}
          />

          <TextField
            label="Phone Number"
            {...register('phone')}
            error={!!errors.phone}
            helperText={errors.phone?.message}
          />

          <TextField
            label="Address"
            multiline
            rows={3}
            {...register('address')}
            error={!!errors.address}
            helperText={errors.address?.message}
          />

          <TextField
            label="City"
            {...register('city')}
            error={!!errors.city}
            helperText={errors.city?.message}
          />

          <TextField
            label="Pincode"
            {...register('pincode')}
            error={!!errors.pincode}
            helperText={errors.pincode?.message}
          />

          <Button variant="contained" type="submit">
            Continue to Order
          </Button>
        </Box>
      </form>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={2000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </div>
  );
}
