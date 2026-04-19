import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from "./routes/orderRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
dotenv.config();

connectDB();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));   // Allow frontend requests
app.use(express.json());

//This allows images to be accessed via URL
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
    res.send('Welcome to Ecommerce Backend');
});

// Routes
app.use("/auth/api", userRoutes);
app.use("/api/product", productRoutes);
app.use("/api/orders", orderRoutes);

const port = process.env.PORT || 4000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
