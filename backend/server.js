import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/dg.js";
import foodRouter from "./routes/foodroutes.js";
import userRouter from "./routes/userroutes.js";
import cartRouter from "./routes/cartroutes.js";
import orderRouter from "./routes/orderroutes.js";


const app = express();
dotenv.config();

const PORT = process.env.PORT || 4000;

//middleware
app.use(cors()); //without this frontend won't be able to connect to backend
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
connectDB();

//API Routes

app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads")); // Serve static files from the 'uploads' directory(to access images on frontend)
app.use("/api/users", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order", orderRouter);


// Test route

app.get("/", (req, res) => {
  res.send("Hello from the backend server!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
