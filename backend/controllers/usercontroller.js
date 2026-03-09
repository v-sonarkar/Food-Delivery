import dotenv from "dotenv";
import User from "../models/usermodel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";

dotenv.config();

const createToken = (userId) => {
  const jwtSecret = process.env.JWT_SECRET || "dev_secret_fallback";
  if (!process.env.JWT_SECRET) {
    console.warn("JWT_SECRET is not set. Using fallback dev secret.");
  }
  return jwt.sign({ id: userId }, jwtSecret);
};
// Controller to register a new user
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  // Validate input fields
  if (!name || !email || !password) {
    return res.json({ success: false, message: "All fields are required" });
  }
  // Validate email format and password strength
  if (!validator.isEmail(email)) {
    return res.json({ success: false, message: "Invalid email format" });
  }
  if (password.length < 8) {
    return res.json({
      success: false,
      message: "Password must be at least 8 characters long",
    });
  }
  try {
    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ success: false, message: "Email already in use" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });
    const user = await newUser.save();
    const token = createToken(user._id);
    res.json({ success: true, token, message: "User registered successfully" });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
};

// Controller to login a user
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "Invalid email or password" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.json({ success: false, message: "Invalid email or password" });
    }
    const token = createToken(user._id);
    res.json({ success: true, token, message: "Login successful" });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ success: false, message: error.message || "Server error" });
  }
};

// Controller to get user details
