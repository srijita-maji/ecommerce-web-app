import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import axios from 'axios';

//  PRODUCT DETAILS WITH IMAGE GALLERY
const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0); //  Track selected image
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`http://localhost:8000/api/product/${id}`);
            setProduct(response.data.product);
        } catch (err) {
            console.error('Error:', err);
            alert('Failed to load product');
        } finally {
            setLoading(false);
        }
    };

    const handleAddToCart = () => {
        if (!product) return;

        if (product.stock < quantity) {
            alert(`Only ${product.stock} items available!`);
            return;
        }

        addToCart(product, quantity);
        alert(`${product.name} added to cart!`);
    };

    const handleBuyNow = () => {
        if (!product) return;

        if (product.stock < quantity) {
            alert(`Only ${product.stock} items available!`);
            return;
        }

        addToCart(product, quantity);
        navigate('/cart');
    };

    // Loading state
    if (loading) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <h2>Loading...</h2>
            </div>
        );
    }

    // Product not found
    if (!product) {
        return (
            <div style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
                <h2>Product not found</h2>
                <Link to="/products" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                    Back to Products
                </Link>
            </div>
        );
    }

    const inStock = product.stock > 0;
    const hasImages = product.images && product.images.length > 0;

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Breadcrumb */}
            <div style={{ marginBottom: '20px', fontSize: '14px', color: '#666' }}>
                <Link to="/" style={{ color: '#007bff', textDecoration: 'none' }}>Home</Link>
                {' > '}
                <Link to="/products" style={{ color: '#007bff', textDecoration: 'none' }}>Products</Link>
                {' > '}
                <span>{product.name}</span>
            </div>

            {/* Product Details - 2 Column Layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '20px' }}>
                
                {/* LEFT - Image Gallery */}
                <div>
                    {/* Main Image Display */}
                    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#f9f9f9', textAlign: 'center', marginBottom: '15px' }}>
                        <img 
                            src={hasImages 
                                ? `http://localhost:8000${product.images[selectedImage]}`
                                : 'https://via.placeholder.com/400x400?text=No+Image'
                            }
                            alt={product.name}
                            style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
                        />
                    </div>

                    {/* Thumbnail Gallery (if multiple images) */}
                    {hasImages && product.images.length > 1 && (
                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                            {product.images.map((img, index) => (
                                <div
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    style={{
                                        border: selectedImage === index ? '2px solid #007bff' : '1px solid #ddd',
                                        borderRadius: '5px',
                                        padding: '5px',
                                        cursor: 'pointer',
                                        width: '80px',
                                        height: '80px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backgroundColor: '#f9f9f9',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => {
                                        if (selectedImage !== index) {
                                            e.currentTarget.style.borderColor = '#999';
                                        }
                                    }}
                                    onMouseLeave={(e) => {
                                        if (selectedImage !== index) {
                                            e.currentTarget.style.borderColor = '#ddd';
                                        }
                                    }}
                                >
                                    <img 
                                        src={`http://localhost:8000${img}`}
                                        alt={`${product.name} ${index + 1}`}
                                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* RIGHT - Product Info */}
                <div>
                    <h1 style={{ fontSize: '28px', marginBottom: '10px' }}>{product.name}</h1>
                    
                    <h2 style={{ color: '#B12704', fontSize: '32px', marginBottom: '15px' }}>
                        ₹{product.price}
                    </h2>

                    {/* Category */}
                    <div style={{ marginBottom: '15px' }}>
                        <strong>Category:</strong> 
                        <span style={{ marginLeft: '10px', padding: '5px 15px', backgroundColor: '#e7f3ff', borderRadius: '15px', fontSize: '14px' }}>
                            {product.category}
                        </span>
                    </div>

                    {/* Stock Status */}
                    <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: inStock ? '#d4edda' : '#f8d7da', borderRadius: '5px', color: inStock ? '#155724' : '#721c24' }}>
                        {inStock ? (
                            <strong>In Stock - {product.stock} units available</strong>
                        ) : (
                            <strong>Out of Stock</strong>
                        )}
                    </div>

                    {/* Description */}
                    <div style={{ marginBottom: '25px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px', border: '1px solid #e0e0e0' }}>
                        <h3 style={{ marginBottom: '10px' }}>About this product</h3>
                        <p style={{ lineHeight: '1.6', color: '#333' }}>{product.description}</p>
                    </div>

                    {/* Quantity Selector */}
                    {inStock && (
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Quantity:</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    style={{ padding: '8px 15px', fontSize: '18px', cursor: 'pointer', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white' }}
                                >
                                    -
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => {
                                        const val = parseInt(e.target.value) || 1;
                                        setQuantity(Math.min(Math.max(1, val), product.stock));
                                    }}
                                    min="1"
                                    max={product.stock}
                                    style={{ width: '60px', padding: '8px', textAlign: 'center', border: '1px solid #ddd', borderRadius: '5px', fontSize: '16px' }}
                                />
                                <button
                                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                    style={{ padding: '8px 15px', fontSize: '18px', cursor: 'pointer', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white' }}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
                        <button
                            onClick={handleAddToCart}
                            disabled={!inStock}
                            style={{
                                flex: 1,
                                padding: '15px 30px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                backgroundColor: inStock ? '#ffa41c' : '#ccc',
                                color: inStock ? '#000' : '#666',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: inStock ? 'pointer' : 'not-allowed'
                            }}
                        >
                            🛒 Add to Cart
                        </button>

                        <button
                            onClick={handleBuyNow}
                            disabled={!inStock}
                            style={{
                                flex: 1,
                                padding: '15px 30px',
                                fontSize: '16px',
                                fontWeight: 'bold',
                                backgroundColor: inStock ? '#ff6b35' : '#ccc',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: inStock ? 'pointer' : 'not-allowed'
                            }}
                        >
                            ⚡ Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
