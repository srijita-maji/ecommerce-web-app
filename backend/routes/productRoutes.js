import express from 'express';
import {
    createProduct,
    getSellerProducts,
    updateProduct,
    deleteProduct,
    getAllProducts,
    getProductById,
    getCategories,
} from '../controller/productController.js';
import { requireSignIn, requireSeller } from '../middleware/authMiddleware.js';
import upload from '../config/multerConfig.js';

const router = express.Router();

// Public routes (accessible to all users)
router.get("/all", getAllProducts);
router.get("/categories", getCategories);
router.get("/:id", getProductById);

// Seller routes (protected - only for sellers)
router.post("/create", requireSignIn, requireSeller, upload.array('images', 5), createProduct);
router.get("/seller/my-products", requireSignIn, requireSeller, getSellerProducts);
router.put("/update/:id", requireSignIn, requireSeller, upload.array('images', 5), updateProduct);
router.delete("/delete/:id", requireSignIn, requireSeller, deleteProduct);

export default router;
