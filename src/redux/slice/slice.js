import { createSlice, nanoid } from '@reduxjs/toolkit';

export const userSlice = createSlice({
  name: 'user',
  initialState: {
    users: [{ email: 'admin@gmail.com', password: '12345678', role: 'admin', id: 'fsdfas' }, { email: 'kumar@gmail.com', password: '12345678', role: 'customer', id: 'fsdfass' }, { email: 'abc@gmail.com', password: '12345678', role: 'seller', id: 'fsdfasss' }],
    cart: [],
    sellerProduct: [
  {
    id: nanoid(),
    name: "Laptop",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    description: "A powerful 15-inch laptop with a high-resolution display, ideal for both work and gaming.",
    stock: 120,
    price: 750,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Smartphone",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    description: "Latest model smartphone with a 6.1-inch screen and 128GB storage.",
    stock: 50,
    price: 600,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Headphones",
    imageUrl: "https://images.unsplash.com/photo-1580894894512-2e274e9470df?w=500",
    description: "Noise-cancelling wireless headphones with 30 hours of battery life.",
    stock: 250,
    price: 120,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Keyboard",
    imageUrl: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500",
    description: "Mechanical keyboard with RGB backlighting and tactile switches.",
    stock: 85,
    price: 90,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Mouse",
    imageUrl: "https://images.unsplash.com/photo-1585079540012-44f51b13a4b5?w=500",
    description: "Ergonomic wireless mouse with adjustable DPI settings.",
    stock: 300,
    price: 45,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Monitor",
    imageUrl: "https://images.unsplash.com/photo-1587825140708-9b36b8ee0e1e?w=500",
    description: "27-inch 4K monitor with a thin bezel design.",
    stock: 65,
    price: 400,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Webcam",
    imageUrl: "https://images.unsplash.com/photo-1598514983038-1cde7b33be03?w=500",
    description: "Full HD webcam with built-in microphone.",
    stock: 150,
    price: 80,
    blocked: false
  },
  {
    id: nanoid(),
    name: "External Hard Drive",
    imageUrl: "https://images.unsplash.com/photo-1592555639511-6b8e2f2de9e7?w=500",
    description: "2TB USB 3.0 external hard drive.",
    stock: 90,
    price: 110,
    blocked: false
  },
  {
    id: nanoid(),
    name: "USB Flash Drive",
    imageUrl: "https://images.unsplash.com/photo-1602524818782-62f2392b8c2e?w=500",
    description: "128GB high-speed USB flash drive.",
    stock: 400,
    price: 25,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Router",
    imageUrl: "https://images.unsplash.com/photo-1581091215360-6b8f7d4de507?w=500",
    description: "Dual-band Wi-Fi 6 router.",
    stock: 45,
    price: 140,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Printer",
    imageUrl: "https://images.unsplash.com/photo-1581090700227-d8dc11c2474e?w=500",
    description: "All-in-one wireless inkjet printer.",
    stock: 30,
    price: 200,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Smartwatch",
    imageUrl: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=500",
    description: "Smartwatch with heart rate monitoring and GPS.",
    stock: 110,
    price: 180,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Tablet",
    imageUrl: "https://images.unsplash.com/photo-1542751110-97427bbecf20?w=500",
    description: "10-inch tablet with long battery life.",
    stock: 75,
    price: 320,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Camera",
    imageUrl: "https://images.unsplash.com/photo-1519183071298-a2962d3c59e4?w=500",
    description: "DSLR camera with 24.2 megapixels.",
    stock: 20,
    price: 850,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Gaming Console",
    imageUrl: "https://images.unsplash.com/photo-1606813903423-87e8d124073f?w=500",
    description: "Next-generation gaming console with 4K graphics.",
    stock: 5,
    price: 500,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Speaker",
    imageUrl: "https://images.unsplash.com/photo-1591035897816-4888d242ddf6?w=500",
    description: "Portable Bluetooth speaker.",
    stock: 180,
    price: 95,
    blocked: false
  },
  {
    id: nanoid(),
    name: "External SSD",
    imageUrl: "https://images.unsplash.com/photo-1592201763040-2d96aa0c9c42?w=500",
    description: "1TB external SSD for fast data transfer.",
    stock: 60,
    price: 160,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Microphone",
    imageUrl: "https://images.unsplash.com/photo-1580863479294-0e3d0b1d4d9a?w=500",
    description: "USB condenser microphone.",
    stock: 95,
    price: 130,
    blocked: false
  },
  {
    id: nanoid(),
    name: "Power Bank",
    imageUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=500",
    description: "20000mAh power bank.",
    stock: 350,
    price: 60,
    blocked: false
  },
  {
    id: nanoid(),
    name: "VR Headset",
    imageUrl: "https://images.unsplash.com/photo-1594922640759-27d8e0e5b0b8?w=500",
    description: "Virtual reality headset.",
    stock: 25,
    price: 420,
    blocked: false
  }
],
    currUser: null,
    isAuthenticated: false,
    isAdmin: false,
    isCustomer: false,
    isSeller: false,
    userDetails: null,
  },
  reducers: {
    register: (state, action) => {
      const currentUser = action.payload;
      const found = state.users.find(user => user.email === currentUser.email)
      if (!found) {
        state.users.push(currentUser);
        if (currentUser.role === 'admin') {
          state.isAdmin = true;
          state.isCustomer = false;
          state.isSeller = false;
        } else if (currentUser.role === 'customer') {
          state.isAdmin = false;
          state.isCustomer = true;
          state.isSeller = false;
        } else {
          state.isAdmin = false; true
          state.isCustomer = false;
          state.isSeller = true;
        }
      } else {
        console.log("User already exists");
      }
    },
    addItem: (state, action) => {
      const item = action.payload;
      item.id = nanoid();
      state.sellerProduct.push(item);
    },
    login: (state, action) => {
      const currentUser = action.payload;
      const found = state.users.find(user => user.email === currentUser.email && user.password === currentUser.password)
      if (found) {
        state.isAuthenticated = true;
        state.currUser = found;
        if (found.role === 'admin') {
          state.isAdmin = true;
          state.isCustomer = false;
          state.isSeller = false;
        } else if (found.role === 'customer') {
          state.isAdmin = false;
          state.isCustomer = true;
          state.isSeller = false;
        } else {
          state.isAdmin = false;
          state.isCustomer = false;
          state.isSeller = true;
        }
        console.log('User Logged In successfully');
      } else {
        state.isAuthenticated = false;
        console.log('Invalid Credentials')
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.currUser = null;
      state.isAdmin = false;
      state.isCustomer = false;
      state.isSeller = false;
      state.cart = [];
      state.userDetails = null;
    },
    clearCart: (state) => {
      state.cart = [];
    },
    setUserDetails: (state, action) => {
      state.userDetails = action.payload;
    },
    clearUserDetails: (state) => {
      state.userDetails = null;
    },
    addToCart(state, action) {
      const item = action.payload;
      const existingItem = state.cart.find(i => i.id === item.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...item, quantity: 1 });
      }
    },

    incrementQuantity(state, action) {
      const item = state.cart.find(i => i.id === action.payload);
      if (item) {
        item.quantity += 1;
      }
    },

    decrementQuantity(state, action) {
      const item = state.cart.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    removeFromCart(state, action) {
      state.cart = state.cart.filter(item => item.id !== action.payload);
    },

    updateItem: (state, action) => {
      const index = state.sellerProduct.findIndex(
        item => item.id === action.payload.id
      );

      if (index !== -1) {
        state.sellerProduct[index] = action.payload;
      }
    }, 
    toggleBlockProduct: (state, action) => {
      const product = state.sellerProduct.find(
        p => p.id === action.payload
      );
      if (product) {
        product.blocked = !product.blocked;
      }
    }

  }
})

export const {
  register, login, logout, addItem, clearCart, setUserDetails, clearUserDetails, addToCart, incrementQuantity, decrementQuantity, removeFromCart, updateItem, toggleBlockProduct
} = userSlice.actions;

export default userSlice.reducer