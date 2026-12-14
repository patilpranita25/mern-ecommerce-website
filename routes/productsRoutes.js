import express from 'express';

import {
  createProduct,
  getProducts,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';

const router = express.Router();

// Create product
router.post('/add', createProduct);

// Get all products
router.get('/', getProducts);

// Update product
router.put('/update/:id', updateProduct);

// Delete product
router.delete('/delete/:id', deleteProduct);

export default router;