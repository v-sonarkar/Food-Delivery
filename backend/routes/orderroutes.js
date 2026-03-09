import { placeOrder, placeOrderCod,verifyOrder,userOrders,listOrders,updateStatus } from "../controllers/ordercontroller.js";
import express from "express";
import { authMiddleware } from "../middleware/auth.js";

const orderRouter = express.Router();



orderRouter.get("/list",listOrders);
orderRouter.post("/userorders",authMiddleware,userOrders);
orderRouter.post("/place",authMiddleware,placeOrder);
orderRouter.post("/status",updateStatus);
orderRouter.post("/verify",verifyOrder);
orderRouter.post("/placecod",authMiddleware,placeOrderCod);

export default orderRouter;