import express from "express";

import {
  placeOrder,
  getMyOrders,
} from "../controllers/orderController.js";

const router = express.Router();

// Place Order
router.post("/place", placeOrder);

// My Orders
router.get("/my-orders/:userId", getMyOrders);

export default router;