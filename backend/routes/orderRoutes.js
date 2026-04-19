import express from "express";
import {
    createOrder,
    getOrderById,
    getCustomerOrders,
    updateOrderStatus,
    cancelOrder
} from "../controller/orderController.js";

import { requireSignIn } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes 
router.post("/create", createOrder);
router.get("/:id", getOrderById);
router.get("/customer/:email", getCustomerOrders);

//Seller Routes 
router.put("/:id/status",requireSignIn, updateOrderStatus); 
router.delete("/:id", cancelOrder);

export default router;
