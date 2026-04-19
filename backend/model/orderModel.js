import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    productName: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1,
    },
    image: {
        type: String, // Store first product image
    }
});

const orderSchema = new mongoose.Schema({
    // Customer Information
    customerName: {
        type: String,
        required: [true, "Customer name is required"],
        trim: true,
    },
    customerEmail: {
        type: String,
        required: [true, "Customer email is required"],
        trim: true,
        lowercase: true,
    },
    customerPhone: {
        type: String,
        required: [true, "Customer phone is required"],
        trim: true,
    },
    
    // Shipping Address
    shippingAddress: {
        type: String,
        required: [true, "Shipping address is required"],
        trim: true,
    },
    
    // Order Items
    items: [orderItemSchema],
    
    // Pricing
    totalAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    
    // Order Status
    status: {
        type: String,
        enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
        default: "pending",
    },
    
    // Payment Info (for future enhancement)
    paymentMethod: {
        type: String,
        default: "Cash on Delivery",
    },
    isPaid: {
        type: Boolean,
        default: false,
    },
    paidAt: {
        type: Date,
    },
    
    // Delivery Info
    isDelivered: {
        type: Boolean,
        default: false,
    },
    deliveredAt: {
        type: Date,
    },
}, {
    timestamps: true, // Adds createdAt and updatedAt
});

// Index for faster queries
orderSchema.index({ customerEmail: 1, createdAt: -1 });
orderSchema.index({ status: 1 });

export default mongoose.model("Order", orderSchema);
