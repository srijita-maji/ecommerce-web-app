import { createContext, useContext, useState, useEffect } from 'react';

// Create Cart Context
const CartContext = createContext();

// Custom hook to use Cart Context
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

// Cart Provider Component
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
                setCart([]);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        if (cart.length > 0) {
            localStorage.setItem('cart', JSON.stringify(cart));
        } else {
            localStorage.removeItem('cart');
        }
    }, [cart]);

    // Add item to cart
    const addToCart = (product, quantity = 1) => {
        setCart(prevCart => {
            // Check if item already exists in cart
            const existingItemIndex = prevCart.findIndex(
                item => item._id === product._id
            );

            if (existingItemIndex > -1) {
                // Item exists, update quantity
                const updatedCart = [...prevCart];
                updatedCart[existingItemIndex].quantity += quantity;
                return updatedCart;
            } else {
                // Item doesn't exist, add new item
                return [...prevCart, { ...product, quantity }];
            }
        });
    };

    // Remove item from cart
    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item._id !== productId));
    };

    // Update item quantity
    const updateQuantity = (productId, quantity) => {
        if (quantity < 1) {
            removeFromCart(productId);
            return;
        }

        setCart(prevCart => {
            const updatedCart = prevCart.map(item =>
                item._id === productId
                    ? { ...item, quantity: Math.min(quantity, item.stock || 999) }
                    : item
            );
            return updatedCart;
        });
    };

    // Increase quantity by 1
    const increaseQuantity = (productId) => {
        setCart(prevCart => {
            const updatedCart = prevCart.map(item => {
                if (item._id === productId) {
                    const newQuantity = item.quantity + 1;
                    // Check stock limit
                    if (item.stock && newQuantity > item.stock) {
                        alert(`Cannot add more. Only ${item.stock} items available in stock.`);
                        return item;
                    }
                    return { ...item, quantity: newQuantity };
                }
                return item;
            });
            return updatedCart;
        });
    };

    // Decrease quantity by 1
    const decreaseQuantity = (productId) => {
        setCart(prevCart => {
            const updatedCart = prevCart.map(item =>
                item._id === productId
                    ? { ...item, quantity: Math.max(1, item.quantity - 1) }
                    : item
            );
            return updatedCart;
        });
    };

    // Clear entire cart
    const clearCart = () => {
        setCart([]);
        localStorage.removeItem('cart');
    };

    // Get total items count
    const getTotalItems = () => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    };

    // Get total price
    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    // Check if product is in cart
    const isInCart = (productId) => {
        return cart.some(item => item._id === productId);
    };

    // Get item quantity from cart
    const getItemQuantity = (productId) => {
        const item = cart.find(item => item._id === productId);
        return item ? item.quantity : 0;
    };

    const value = {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getTotalItems,
        getTotalPrice,
        isInCart,
        getItemQuantity
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};
