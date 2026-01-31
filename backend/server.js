import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

// Import Routes
import authRoutes from './routes/authRoutes.js';
import medicineRoutes from './routes/medicineRoutes.js';

// --- Configuration ---
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

// --- Middleware ---
// Enable Cross-Origin Resource Sharing
app.use(cors()); 
// Allow the server to accept JSON data in request bodies
app.use(express.json()); 

// --- Database Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB successfully connected.'))
  .catch(err => console.error('MongoDB connection error:', err));

// --- API Routes ---
app.get('/api', (req, res) => {
  res.send('MediConnect API is running...');
});

app.use('/api/auth', authRoutes);
app.use('/api/medicines', medicineRoutes);

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});