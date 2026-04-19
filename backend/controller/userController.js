import User from "../model/userModel.js";
import userModel from "../model/userModel.js";
import { generateToken, hashPassword } from "../helper/authHelper.js";
import bcrypt from "bcrypt";

//handles user registration
export const signup = async (req, res) => {
    try {
        const { firstname, lastname, phoneno, email, password, role } = req.body;
        
        if (!firstname || !lastname || !phoneno || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }

        // Validate role if provided
        if (role && !["customer", "seller"].includes(role)) {
            return res.status(400).json({ message: "Invalid role. Must be 'customer' or 'seller'" });
        }

        const user = await User.findOne({ $or: [{ email }, { phoneno }] });

        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await hashPassword(password);

        const newUser = new userModel({
            firstname,
            lastname,
            phoneno,
            email,
            password: hashedPassword,
            role: role || "customer", // Default to customer if not provided
        });
        
        await newUser.save();
        
        return res.status(201).json({ 
            message: "Signup is successfully complete",
            role: newUser.role,
        });
    } catch (err) {
        console.log("Error in signup", err);
        return res.status(500).json({ errors: "Error in signup" });
    }
};

export const signin = async (req, res) => {
    try {
        const { email, phoneno, password } = req.body;

        if ((!email && !phoneno) || !password) {
            return res.status(400).json({ message: "Email/Phone and Password are required." });
        }
        
        const user = await User.findOne({ $or: [{ email: email }, { phoneno: phoneno }] });
        
        if (!user) {
            return res.status(404).json({ message: "User not found." });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid password." });
        }

        const token = generateToken(user._id);

        const cookieOptions = {
            expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "Strict",
        };
        
        res.cookie("jwt", token, cookieOptions);
        
        res.status(200).json({
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.firstname,
                email: user.email,
                phoneno: user.phoneno,
                role: user.role, // Include role in response
            },
        });
    } catch (error) {
        console.error("SignIn Error:", error);
        res.status(500).json({ message: "Error in signin" });
    }
};

export const logout = (req, res) => {
    try {
        res.clearCookie("jwt");
        res.status(200).json({ message: "Logout successfully" });
    } catch (err) {
        console.log("Error in logout:", err);
        res.status(500).json({ message: "error in logout" });
    }
};

export const deleteAccount = async (req, res) => {
    try {
        const userId = req.user.id; // from token
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ message: "Password is required" });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Incorrect password" });
        }

        await User.findByIdAndDelete(userId);

        res.status(200).json({ message: "Account deleted successfully" });

    } catch (error) {
        console.log("Delete Error:", error);
        res.status(500).json({ message: "Error deleting account" });
    }
};


