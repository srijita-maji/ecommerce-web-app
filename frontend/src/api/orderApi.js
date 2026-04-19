import axios from 'axios';

// Base URL for backend API
const API_BASE_URL = 'http://localhost:8000/api/orders';


// Create a new order
export const createOrder = async (orderData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/create`, orderData);
        return response.data;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error.response?.data || error;
    }
};

// Get order by ID
export const getOrderById = async (orderId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/${orderId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching order:', error);
        throw error.response?.data || error;
    }
};

// Get all orders for a customer by email
export const getCustomerOrders = async (email) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/customer/${email}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching customer orders:', error);
        throw error.response?.data || error;
    }
};

// Update order status (for seller)
export const updateOrderStatus = async (orderId, status) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${orderId}/status`, { status });
        return response.data;
    } catch (error) {
        console.error('Error updating order status:', error);
        throw error.response?.data || error;
    }
};

// Cancel an order
export const cancelOrder = async (orderId) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/${orderId}`);
        return response.data;
    } catch (error) {
        console.error('Error cancelling order:', error);
        throw error.response?.data || error;
    }
};

// Export all API functions
export default {
    createOrder,
    getOrderById,
    getCustomerOrders,
    updateOrderStatus,
    cancelOrder
};
