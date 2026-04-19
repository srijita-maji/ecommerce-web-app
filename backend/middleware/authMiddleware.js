import { verifyToken } from "../helper/authHelper.js";
import User from "../model/userModel.js";

export const requireSignIn = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: "Unauthorized access" });
        }

        // Remove "Bearer " from token
        const token = authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Token missing" });
        }

        const decoded = verifyToken(token);

        if (!decoded) {
            return res.status(401).json({ message: "Invalid Token" });
        }

        req.user = decoded; // Save user info
        next();

    } catch (error) {
        console.log("Auth Error:", error);
        res.status(401).json({ message: "Authentication failed" });
    }
};

// Middleware to check if user is a seller
export const requireSeller = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.role !== "seller") {
            return res.status(403).json({ 
                message: "Access denied. Only sellers can perform this action." 
            });
        }

        next();
    } catch (error) {
        console.log("Seller check error:", error);
        res.status(500).json({ message: "Error verifying seller status" });
    }
};

// Middleware to check if user is a customer
export const requireCustomer = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.role !== "customer") {
            return res.status(403).json({ 
                message: "Access denied. This action is for customers only." 
            });
        }

        next();
    } catch (error) {
        console.log("Customer check error:", error);
        res.status(500).json({ message: "Error verifying customer status" });
    }
};
