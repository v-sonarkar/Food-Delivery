import express from "express";

import { registerUser, loginUser } from "../controllers/usercontroller.js";
import jwt from "jsonwebtoken";
import { authMiddleware } from "../middleware/auth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

export default userRouter;
