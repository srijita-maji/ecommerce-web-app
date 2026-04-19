import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from 'axios';

const Checkout = () => {
    const navigate = useNavigate();
    const { cart, getTotalPrice, clearCart } = useCart();

    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        shippingAddress: '',
        notes: ''
    });

    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const totalAmount = getTotalPrice();
    const API_URL = 'http://localhost:8000';

    if (cart.length === 0) {
        return (
            <div style={{
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '20px'
            }}>
                <h2>Your cart is empty!</h2>
                <p>Please add items to cart before checkout.</p>
                <Link 
                    to="/products"
                    style={{
                        padding: '12px 30px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px'
                    }}
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.customerName.trim()) {
            newErrors.customerName = 'Name is required';
        }

        if (!formData.customerEmail.trim()) {
            newErrors.customerEmail = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
            newErrors.customerEmail = 'Email is invalid';
        }

        if (!formData.customerPhone.trim()) {
            newErrors.customerPhone = 'Phone is required';
        } else if (!/^\d{10}$/.test(formData.customerPhone.replace(/\s/g, ''))) {
            newErrors.customerPhone = 'Phone must be 10 digits';
        }

        if (!formData.shippingAddress.trim()) {
            newErrors.shippingAddress = 'Address is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            // Prepare order data
            const orderData = {
                customerName: formData.customerName,
                customerEmail: formData.customerEmail,
                customerPhone: formData.customerPhone,
                shippingAddress: formData.shippingAddress,
                notes: formData.notes,
                items: cart.map(item => ({
                    productId: item._id,
                    productName: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    image: item.images && item.images.length > 0 
                        ? item.images[0]  // Use first image from array
                        : (item.image || '') 
                })),
                totalAmount: totalAmount
            };

            const response = await axios.post(
                `${API_URL}/api/orders/create`,
                orderData
            );

            if (response.data.success) {
                clearCart();
                alert(`Order placed successfully! Order ID: ${response.data.orderId}`);
                navigate('/');
            } else {
                alert('Failed to place order. Please try again.');
            }

        } catch (error) {
            console.error('Error placing order:', error);
            alert(error.response?.data?.message || 'Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            padding: '50px',
            maxWidth: '1200px',
            margin: '0 auto'
        }}>
            <h1 style={{ 
                marginBottom: '30px',
                fontSize: '28px',
                borderBottom: '2px solid #ddd',
                paddingBottom: '15px'
            }}>
                Checkout
            </h1>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: '30px'
            }}>
                {/* Checkout Form */}
                <div style={{
                    padding: '30px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    backgroundColor: 'white'
                }}>
                    <h2 style={{ marginBottom: '25px', fontSize: '22px' }}>
                        Shipping Information
                    </h2>

                    <form onSubmit={handleSubmit}>
                        {/* Name */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                fontSize: '14px'
                            }}>
                                Full Name *
                            </label>
                            <input
                                type="text"
                                name="customerName"
                                value={formData.customerName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: errors.customerName ? '2px solid #dc3545' : '1px solid #ddd',
                                    borderRadius: '5px',
                                    boxSizing: 'border-box'
                                }}
                            />
                            {errors.customerName && (
                                <span style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                                    {errors.customerName}
                                </span>
                            )}
                        </div>

                        {/* Email */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                fontSize: '14px'
                            }}>
                                Email Address *
                            </label>
                            <input
                                type="email"
                                name="customerEmail"
                                value={formData.customerEmail}
                                onChange={handleChange}
                                placeholder="your.email@example.com"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: errors.customerEmail ? '2px solid #dc3545' : '1px solid #ddd',
                                    borderRadius: '5px',
                                    boxSizing: 'border-box'
                                }}
                            />
                            {errors.customerEmail && (
                                <span style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                                    {errors.customerEmail}
                                </span>
                            )}
                        </div>

                        {/* Phone */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                fontSize: '14px'
                            }}>
                                Phone Number *
                            </label>
                            <input
                                type="tel"
                                name="customerPhone"
                                value={formData.customerPhone}
                                onChange={handleChange}
                                placeholder="10-digit phone number"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: errors.customerPhone ? '2px solid #dc3545' : '1px solid #ddd',
                                    borderRadius: '5px',
                                    boxSizing: 'border-box'
                                }}
                            />
                            {errors.customerPhone && (
                                <span style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                                    {errors.customerPhone}
                                </span>
                            )}
                        </div>

                        {/* Address */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                fontSize: '14px'
                            }}>
                                Shipping Address *
                            </label>
                            <textarea
                                name="shippingAddress"
                                value={formData.shippingAddress}
                                onChange={handleChange}
                                placeholder="Enter your complete shipping address"
                                rows="4"
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: errors.shippingAddress ? '2px solid #dc3545' : '1px solid #ddd',
                                    borderRadius: '5px',
                                    boxSizing: 'border-box',
                                    resize: 'vertical',
                                    fontFamily: 'inherit'
                                }}
                            />
                            {errors.shippingAddress && (
                                <span style={{ color: '#dc3545', fontSize: '14px', marginTop: '5px', display: 'block' }}>
                                    {errors.shippingAddress}
                                </span>
                            )}
                        </div>

                       

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                padding: '15px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                backgroundColor: loading ? '#ccc' : '#28a745',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'all 0.3s'
                            }}
                            onMouseOver={(e) => {
                                if (!loading) e.target.style.backgroundColor = '#218838';
                            }}
                            onMouseOut={(e) => {
                                if (!loading) e.target.style.backgroundColor = '#28a745';
                            }}
                        >
                            {loading ? 'Processing...' : `Place Order - ₹${totalAmount.toLocaleString()}`}
                        </button>
                    </form>
                </div>

                {/* Order Summary */}
                <div>
                    <div style={{
                        padding: '25px',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        backgroundColor: 'white',
                        position: 'sticky',
                        top: '20px'
                    }}>
                        <h2 style={{ 
                            marginBottom: '20px',
                            fontSize: '20px',
                            borderBottom: '2px solid #eee',
                            paddingBottom: '15px'
                        }}>
                            Order Summary
                        </h2>

                        {/* Cart Items - Using images[0] */}
                        <div style={{
                            maxHeight: '300px',
                            overflowY: 'auto',
                            marginBottom: '20px'
                        }}>
                            {cart.map((item) => (
                                <div
                                    key={item._id}
                                    style={{
                                        display: 'flex',
                                        gap: '15px',
                                        marginBottom: '15px',
                                        paddingBottom: '15px',
                                        borderBottom: '1px solid #eee'
                                    }}
                                >
                                    <img
                                        src={item.images && item.images.length > 0
                                            ? `${API_URL}${item.images[0]}`
                                            : 'https://via.placeholder.com/60?text=No+Image'
                                        }
                                        alt={item.name}
                                        style={{
                                            width: '60px',
                                            height: '60px',
                                            objectFit: 'contain',
                                            border: '1px solid #eee',
                                            borderRadius: '5px'
                                        }}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/60?text=No+Image';
                                        }}
                                    />
                                    <div style={{ flex: 1 }}>
                                        <div style={{
                                            fontSize: '14px',
                                            marginBottom: '5px',
                                            fontWeight: '500'
                                        }}>
                                            {item.name}
                                        </div>
                                        <div style={{
                                            fontSize: '13px',
                                            color: '#666'
                                        }}>
                                            Qty: {item.quantity}
                                        </div>
                                        <div style={{
                                            fontSize: '14px',
                                            fontWeight: 'bold',
                                            color: '#B12704',
                                            marginTop: '5px'
                                        }}>
                                            ₹{(item.price * item.quantity).toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pricing Details */}
                        <div style={{
                            borderTop: '2px solid #eee',
                            paddingTop: '15px'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: '10px',
                                fontSize: '15px'
                            }}>
                                <span>Subtotal:</span>
                                <span>₹{totalAmount.toLocaleString()}</span>
                            </div>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: '15px',
                                fontSize: '15px',
                                color: '#666'
                            }}>
                                <span>Shipping:</span>
                                <span style={{ color: '#28a745', fontWeight: 'bold' }}>FREE</span>
                            </div>
                            <div style={{
                                borderTop: '2px solid #eee',
                                paddingTop: '15px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: '20px',
                                fontWeight: 'bold'
                            }}>
                                <span>Total:</span>
                                <span style={{ color: '#B12704' }}>
                                    ₹{totalAmount.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        {/* Payment Info */}
                        <div style={{
                            marginTop: '20px',
                            padding: '15px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '5px',
                            fontSize: '14px'
                        }}>
                            <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
                                Payment Method
                            </div>
                            <div style={{ color: '#666' }}>
                                Cash on Delivery (COD)
                            </div>
                        </div>

                        {/* Back to Cart Link */}
                        <Link
                            to="/cart"
                            style={{
                                display: 'block',
                                textAlign: 'center',
                                marginTop: '20px',
                                padding: '10px',
                                color: '#007bff',
                                textDecoration: 'none',
                                border: '1px solid #007bff',
                                borderRadius: '5px'
                            }}
                        >
                            ← Back to Cart
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
