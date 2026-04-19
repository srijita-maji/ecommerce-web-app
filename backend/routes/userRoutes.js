import express from 'express';
import { signin, signup, logout, deleteAccount } from '../controller/userController.js';
import { requireSignIn } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/signup", signup);
router.post("/signin", signin);
router.post("/logout", logout);

// Protected routes (require authentication)
router.get("/profile", requireSignIn);
router.delete("/delete-account", requireSignIn, deleteAccount);

export default router;
