import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const navigate = useNavigate();
    const {
        cart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        getTotalPrice,
        getTotalItems,
        clearCart
    } = useCart();

    const totalItems = getTotalItems();
    const totalPrice = getTotalPrice();
    const API_URL = 'http://localhost:8000';

    const handleCheckout = () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <div style={{
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '20px',
                padding: '40px'
            }}>
                <div style={{ fontSize: '80px' }}>🛒</div>
                <h2>Your Cart is Empty</h2>
                <p style={{ color: '#666', textAlign: 'center' }}>
                    Looks like you haven't added anything to your cart yet.
                </p>
                <Link 
                    to="/products"
                    style={{
                        padding: '12px 30px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                        fontWeight: 'bold',
                        fontSize: '16px'
                    }}
                >
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div style={{ 
            padding: '50px',
            maxWidth: '1200px',
            margin: '0 auto'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '40px',
                paddingBottom: '15px',
                borderBottom: '2px solid #ddd'
            }}>
                <h1>Shopping Cart ({totalItems} items)</h1>
                <button
                    onClick={clearCart}
                    style={{
                        padding: '15px 20px',
                        top: '20px',
                        backgroundColor: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        fontSize: '14px'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#c82333'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#dc3545'}
                >
                    Clear Cart
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: '30px'
            }}>
                {/* Cart Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {cart.map((item) => (
                        <div
                            key={item._id}
                            style={{
                                display: 'flex',
                                gap: '20px',
                                padding: '20px',
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                backgroundColor: 'white',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}
                        >
                            {/*Product Image - using images[0] */}
                            <Link 
                                to={`/product/${item._id}`}
                                style={{ flexShrink: 0 }}
                            >
                                <img
                                    src={item.images && item.images.length > 0 
                                        ? `${API_URL}${item.images[0]}`
                                        : 'https://via.placeholder.com/150?text=No+Image'
                                    }
                                    alt={item.name}
                                    style={{
                                        width: '150px',
                                        height: '150px',
                                        objectFit: 'contain',
                                        border: '1px solid #eee',
                                        borderRadius: '5px',
                                        padding: '10px'
                                    }}
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                                    }}
                                />
                            </Link>

                            {/* Product Details */}
                            <div style={{ flex: 1 }}>
                                <Link 
                                    to={`/product/${item._id}`}
                                    style={{
                                        textDecoration: 'none',
                                        color: '#333'
                                    }}
                                >
                                    <h3 style={{ 
                                        marginBottom: '10px',
                                        fontSize: '18px',
                                        cursor: 'pointer'
                                    }}>
                                        {item.name}
                                    </h3>
                                </Link>

                                {item.category && (
                                    <p style={{
                                        color: '#666',
                                        fontSize: '14px',
                                        marginBottom: '10px'
                                    }}>
                                        Category: {item.category}
                                    </p>
                                )}

                                {/* Price */}
                                <div style={{ 
                                    fontSize: '22px',
                                    color: '#B12704',
                                    fontWeight: 'bold',
                                    marginBottom: '15px'
                                }}>
                                    ₹{item.price.toLocaleString()}
                                </div>

                                {/* Stock Warning */}
                                {item.stock && item.quantity > item.stock && (
                                    <div style={{
                                        padding: '8px 12px',
                                        backgroundColor: '#fff3cd',
                                        color: '#856404',
                                        borderRadius: '5px',
                                        fontSize: '14px',
                                        marginBottom: '10px'
                                    }}>
                                        ⚠️ Only {item.stock} units available
                                    </div>
                                )}

                                {/* Quantity Controls */}
                                <div style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    marginTop: '15px'
                                }}>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        border: '1px solid #ddd',
                                        borderRadius: '5px',
                                        padding: '5px'
                                    }}>
                                        <button
                                            onClick={() => decreaseQuantity(item._id)}
                                            style={{
                                                padding: '5px 12px',
                                                fontSize: '16px',
                                                cursor: 'pointer',
                                                border: 'none',
                                                backgroundColor: 'transparent',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            -
                                        </button>
                                        <span style={{
                                            minWidth: '40px',
                                            textAlign: 'center',
                                            fontSize: '16px',
                                            fontWeight: 'bold'
                                        }}>
                                            {item.quantity}
                                        </span>
                                        <button
                                            onClick={() => increaseQuantity(item._id)}
                                            style={{
                                                padding: '5px 12px',
                                                fontSize: '16px',
                                                cursor: 'pointer',
                                                border: 'none',
                                                backgroundColor: 'transparent',
                                                fontWeight: 'bold'
                                            }}
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Remove Button */}
                                    <button
                                        onClick={() => {
                                            if (window.confirm(`Remove ${item.name} from cart?`)) {
                                                removeFromCart(item._id);
                                            }
                                        }}
                                        style={{
                                            padding: '8px 15px',
                                            backgroundColor: 'transparent',
                                            color: '#dc3545',
                                            border: '1px solid #dc3545',
                                            borderRadius: '5px',
                                            cursor: 'pointer',
                                            fontSize: '14px'
                                        }}
                                        onMouseOver={(e) => {
                                            e.target.style.backgroundColor = '#dc3545';
                                            e.target.style.color = 'white';
                                        }}
                                        onMouseOut={(e) => {
                                            e.target.style.backgroundColor = 'transparent';
                                            e.target.style.color = '#dc3545';
                                        }}
                                    >
                                        Remove
                                    </button>
                                </div>

                                {/* Subtotal for this item */}
                                <div style={{
                                    marginTop: '15px',
                                    fontSize: '16px',
                                    color: '#333'
                                }}>
                                    Subtotal: <strong>₹{(item.price * item.quantity).toLocaleString()}</strong>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary */}
                <div style={{ height: 'fit-content' }}>
                    <div style={{
                        padding: '25px',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        backgroundColor: 'white',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                        position: 'sticky',
                        top: '20px'
                    }}>
                        <h2 style={{ 
                            marginBottom: '20px',
                            fontSize: '22px',
                            borderBottom: '2px solid #eee',
                            paddingBottom: '15px'
                        }}>
                            Order Summary
                        </h2>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            marginBottom: '20px'
                        }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: '16px'
                            }}>
                                <span>Items ({totalItems}):</span>
                                <span>₹{totalPrice.toLocaleString()}</span>
                            </div>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: '16px',
                                color: '#666'
                            }}>
                                <span>Shipping:</span>
                                <span style={{ color: '#28a745', fontWeight: 'bold' }}>FREE</span>
                            </div>

                            <div style={{
                                borderTop: '2px solid #eee',
                                paddingTop: '15px',
                                marginTop: '10px'
                            }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    fontSize: '20px',
                                    fontWeight: 'bold'
                                }}>
                                    <span>Total:</span>
                                    <span style={{ color: '#B12704' }}>
                                        ₹{totalPrice.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            style={{
                                width: '100%',
                                padding: '15px',
                                fontSize: '18px',
                                fontWeight: 'bold',
                                backgroundColor: '#ffa41c',
                                color: '#000',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                marginBottom: '15px'
                            }}
                            onMouseOver={(e) => e.target.style.backgroundColor = '#ff8800'}
                            onMouseOut={(e) => e.target.style.backgroundColor = '#ffa41c'}
                        >
                            Proceed to Checkout
                        </button>

                        <Link
                            to="/products"
                            style={{
                                display: 'block',
                                textAlign: 'center',
                                padding: '12px',
                                color: '#007bff',
                                textDecoration: 'none',
                                border: '1px solid #007bff',
                                borderRadius: '8px',
                                fontSize: '16px'
                            }}
                        >
                            Continue Shopping
                        </Link>

                        {/* Additional Info */}
                        <div style={{
                            marginTop: '25px',
                            padding: '15px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '5px',
                            fontSize: '14px',
                            color: '#666'
                        }}>
                            <p style={{ marginBottom: '8px' }}>✓ Free shipping on all orders</p>
                            <p style={{ marginBottom: '8px' }}>✓ 30-day return policy</p>
                            <p>✓ Secure checkout</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
