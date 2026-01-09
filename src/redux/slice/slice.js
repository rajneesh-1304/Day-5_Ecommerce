import { createSlice, nanoid } from '@reduxjs/toolkit';

export const userSlice = createSlice({
    name: 'user',
    initialState: {
        users: [{ email: 'admin@gmail.com', password: '12345678', role: 'admin', id: 'fsdfas' }, { email: 'kumar@gmail.com', password: '12345678', role: 'customer', id: 'fsdfass' }, { email: 'abc@gmail.com', password: '12345678', role: 'seller', id: 'fsdfasss' }],
        sellerProduct:[
  
  {
    "name": "Laptop",
    "imageUrl": "https://media.istockphoto.com/id/453186515/vector/computer-case-with-monitor-keyboard-and-mouse.jpg?s=612x612&w=0&k=20&c=YjfM_PKYCKt5Ay4L4FqrC2fqh02w3zPUk3O3vpxog20=",
    "description": "A powerful 15-inch laptop with a high-resolution display, ideal for both work and gaming.",
    "stock": 120
  },
  {
    "name": "Smartphone",
    "imageUrl": "https://example.com/images/smartphone.jpg",
    "description": "Latest model smartphone with a 6.1-inch screen and 128GB storage.",
    "stock": 50
  },
  {
    "name": "Headphones",
    "imageUrl": "https://example.com/images/headphones.jpg",
    "description": "Noise-cancelling wireless headphones with 30 hours of battery life.",
    "stock": 250
  },
  {
    "name": "Keyboard",
    "imageUrl": "https://example.com/images/keyboard.jpg",
    "description": "Mechanical keyboard with RGB backlighting and tactile switches.",
    "stock": 85
  },
  {
    "name": "Mouse",
    "imageUrl": "https://example.com/images/mouse.jpg",
    "description": "Ergonomic wireless mouse with adjustable DPI settings.",
    "stock": 300
  },
  {
    "name": "Monitor",
    "imageUrl": "https://example.com/images/monitor.jpg",
    "description": "27-inch 4K monitor with a thin bezel design, perfect for professional use.",
    "stock": 65
  },
  {
    "name": "Webcam",
    "imageUrl": "https://example.com/images/webcam.jpg",
    "description": "Full HD 1080p webcam with built-in microphone for clear video calls.",
    "stock": 150
  },
  {
    "name": "External Hard Drive",
    "imageUrl": "https://example.com/images/harddrive.jpg",
    "description": "2TB USB 3.0 external hard drive for ample storage expansion.",
    "stock": 90
  },
  {
    "name": "USB Flash Drive",
    "imageUrl": "https://example.com/images/flashdrive.jpg",
    "description": "128GB high-speed USB 3.0 flash drive.",
    "stock": 400
  },
  {
    "name": "Router",
    "imageUrl": "https://example.com/images/router.jpg",
    "description": "Dual-band Wi-Fi 6 router for fast and reliable internet connection.",
    "stock": 45
  },
  {
    "name": "Printer",
    "imageUrl": "https://example.com/images/printer.jpg",
    "description": "All-in-one wireless inkjet printer with scanning and copying features.",
    "stock": 30
  },
  {
    "name": "Smartwatch",
    "imageUrl": "https://example.com/images/smartwatch.jpg",
    "description": "Fitness tracker and smartwatch with heart rate monitoring and GPS.",
    "stock": 110
  },
  {
    "name": "Tablet",
    "imageUrl": "https://example.com/images/tablet.jpg",
    "description": "10-inch Android tablet with a vibrant display and long battery life.",
    "stock": 75
  },
  {
    "name": "Camera",
    "imageUrl": "https://example.com/images/camera.jpg",
    "description": "DSLR camera with 24.2 megapixels and a standard zoom lens.",
    "stock": 20
  },
  {
    "name": "Gaming Console",
    "imageUrl": "https://example.com/images/gamingconsole.jpg",
    "description": "Next-generation gaming console with stunning 4K graphics.",
    "stock": 5
  },
  {
    "name": "Speaker",
    "imageUrl": "https://example.com/images/speaker.jpg",
    "description": "Portable Bluetooth speaker with powerful sound and waterproof design.",
    "stock": 180
  },
  {
    "name": "External SSD",
    "imageUrl": "https://example.com/images/externalssd.jpg",
    "description": "1TB external solid-state drive for ultra-fast data transfer.",
    "stock": 60
  },
  {
    "name": "Microphone",
    "imageUrl": "https://example.com/images/microphone.jpg",
    "description": "Professional USB condenser microphone for podcasting and streaming.",
    "stock": 95
  },
  {
    "name": "Power Bank",
    "imageUrl": "https://example.com/images/powerbank.jpg",
    "description": "20000mAh portable power bank with dual USB ports for charging devices on the go.",
    "stock": 350
  },
  {
    "name": "VR Headset",
    "imageUrl": "https://example.com/images/vrheadset.jpg",
    "description": "Virtual reality headset for an immersive gaming experience.",
    "stock": 25
  },
  {
    "name": "E-Reader",
    "imageUrl": "https://example.com/images/ereader.jpg",
    "description": "Lightweight e-reader with an e-ink display and built-in adjustable front light.",
    "stock": 70
  },
  {
    "name": "Drone",
    "imageUrl": "https://example.com/images/drone.jpg",
    "description": "Quadcopter drone with a 4K camera and GPS auto-return home function.",
    "stock": 15
  },
  {
    "name": "Graphics Card",
    "imageUrl": "https://example.com/images/graphicscard.jpg",
    "description": "High-performance graphics card with 12GB of GDDR6 memory.",
    "stock": 10
  },
  {
    "name": "Smart Light Bulb",
    "imageUrl": "https://example.com/images/lightbulb.jpg",
    "description": "Wi-Fi enabled smart LED light bulb, dimmable and color-changing.",
    "stock": 200
  },
  {
    "name": "Fitness Watch",
    "imageUrl": "https://example.com/images/fitnesswatch.jpg",
    "description": "Durable fitness watch with multi-sport tracking and sleep monitoring.",
    "stock": 130
  }


],
        currUser: null,
        isAuthenticated: false,
        isAdmin: false,
        isCustomer: false,
        isSeller: false,
    },
    reducers: {
        register: (state, action) => {
            const currentUser = action.payload;
            const found = state.users.find(user => user.email === currentUser.email)
            if (!found) {
                state.users.push(currentUser);
            } else {
                console.log("User already exists");
            }
        },
        addItem: (state, action) => {
            // const id = nanoid();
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
                    state.isAdmin = false; true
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
        }
    }
})

export const {
    register, login, logout, addItem
} = userSlice.actions;

export default userSlice.reducer