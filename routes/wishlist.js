import express from "express";

import {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from "../controllers/wishlistController.js";

const router = express.Router();

// Add product
router.post("/add", addToWishlist);

// Remove product
router.post("/remove", removeFromWishlist);

// Get user's wishlist
router.get("/:userId", getWishlist);

export default router;