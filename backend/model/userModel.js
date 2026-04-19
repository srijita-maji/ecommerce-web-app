import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: [true, "First name is required"],
        trim: true,
        minlength: [3, "At least 3 characters"],
    },
    lastname: {
        type: String,
        required: [true, "Lastname is required"],
        trim: true,
    },
    phoneno: {
        type: String,
        required: [true, "Phone number is required"],
        trim: true,
        unique: true,
        match: [/^[0-9]{10}$/, "Phone number must be exactly 10 digits"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        unique: true,
        lowercase: true,
        match: [/\S@\S+\.\S+/, "Enter valid email address"],
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [6, "Password must be at least 6 characters long"],
    },
    role: {
        type: String,
        enum: ["customer", "seller"],
        default: "customer",
        required: true,
    },
    status: {
        type: Number,
        enum: [0, 1], // 0= inactive, 1= active
        default: 1,
    },
}, {
    timestamps: true, // Adds createdAt and updatedAt
});

export default mongoose.model("User", userSchema);
