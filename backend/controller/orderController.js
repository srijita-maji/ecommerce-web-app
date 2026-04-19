import Order from "../model/orderModel.js";

// CREATE ORDER 
export const createOrder = async (req, res) => {
    try {
        const {
            customerName,
            customerEmail,
            customerPhone,
            shippingAddress,
            items,
            totalAmount,
            notes
        } = req.body;

        // check if required fields exist
        if (!customerName || !customerEmail || !customerPhone || !shippingAddress) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        if (!items || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Cart is empty! Please add items"
            });
        }

        // Create the order
        const order = await Order.create({
            customerName,
            customerEmail,
            customerPhone,
            shippingAddress,
            items,
            totalAmount,
            notes
        });

        // Send success response
        res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            orderId: order._id
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};

// Get order by id
export const getOrderById = async (req, res) => {
    try {
        const { id } = req.params;

        // Find order by ID
        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        // Send order details
        res.status(200).json({
            success: true,
            order
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Could not fetch order"
        });
    }
};

// Get all orders for customer
export const getCustomerOrders = async (req, res) => {
    try {
        const { email } = req.params;

        // Find all orders for this email
        const orders = await Order.find({ customerEmail: email })
            .sort({ createdAt: -1 }); 

        res.status(200).json({
            success: true,
            count: orders.length,
            orders
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Could not fetch orders"
        });
    }
};

// Update order status for seller
export const updateOrderStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Update the status
        const order = await Order.findByIdAndUpdate(
            id,
            { status },
            { new: true } // Return updated order
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Status updated successfully",
            order
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Could not update status"
        });
    }
};

// Cancel order
export const cancelOrder = async (req, res) => {
    try {
        const { id } = req.params;

        // Find order
        const order = await Order.findById(id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        // Check if already cancelled
        if (order.status === "cancelled") {
            return res.status(400).json({
                success: false,
                message: "Order already cancelled"
            });
        }

        // Update status to cancelled
        order.status = "cancelled";
        await order.save();

        res.status(200).json({
            success: true,
            message: "Order cancelled successfully"
        });

    } catch (error) {
        console.error("Error:", error);
        res.status(500).json({
            success: false,
            message: "Could not cancel order"
        });
    }
};