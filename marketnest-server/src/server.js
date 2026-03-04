import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();   // 🔴 must be first

// Routes
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {

  console.log("✅ MongoDB Connected Successfully");

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });

})
.catch((err) => {

  console.error("❌ MongoDB Connection Failed:");
  console.error(err.message);

});