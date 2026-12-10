import express from "express";
import mongoose from "mongoose";
import connectDB from "./config/db";
import authRoutes from "./routes/authRoutes";
import dotenv from "dotenv";
// import authRoutes from "./routes/authRoutes";
const app = express();
const PORT = process.env.PORT || 5000;
dotenv.config();
// Connect to MongoDB
connectDB();
// Middleware
app.use(express.json());
app.use("/api/auth", authRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
