const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDb = require('./config/db');
const authRoutes = require('./route/authRoutes');
const noteRoutes = require('./route/noteRoutes'); // Notes routes

dotenv.config(); // Load environment variables

const app = express();

// Middleware
app.use(cors()); // Allow frontend to access backend
app.use(express.json()); // Parse JSON body

// Connect MongoDB
connectDb();

// Routes
app.use('/auth', authRoutes); // Auth (Register, Login, Update, Delete)
app.use('/notes', noteRoutes); // Notes (Create, Get, Update, Delete)

// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
