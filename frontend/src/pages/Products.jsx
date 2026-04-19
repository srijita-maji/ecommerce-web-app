import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    const { addToCart } = useCart();

    const API_URL = 'http://localhost:8000';

    useEffect(() => {
        const urlCategory = searchParams.get('category');
        if (urlCategory) {
            console.log('Category from URL:', urlCategory);
            setSelectedCategory(urlCategory);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [selectedCategory, searchTerm]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const params = {};
            
            if (selectedCategory) {
                params.category = selectedCategory;
                console.log('Fetching with category:', selectedCategory);
            }
            if (searchTerm) {
                params.search = searchTerm;
            }

            console.log('API Request params:', params);
            
            const response = await axios.get(`${API_URL}/api/product/all`, { params });
            
            console.log('Products received:', response.data.products.length);
            console.log('Products:', response.data.products);
            setProducts(response.data.products);
        } catch (error) {
            console.error('Error fetching products:', error);
            alert('Failed to fetch products. Make sure backend is running!');
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${API_URL}/api/product/categories`);
            setCategories(response.data.categories);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const handleCategoryChange = (e) => {
        const newCategory = e.target.value;
        setSelectedCategory(newCategory);
        
        if (newCategory) {
            setSearchParams({ category: newCategory });
        } else {
            setSearchParams({});
        }
    };

    const clearFilter = () => {
        setSelectedCategory('');
        setSearchParams({});
    };

    const handleAddToCart = (e, product) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (product.stock > 0) {
            addToCart(product, 1);
            alert(`${product.name} added to cart!`);
        }
    };

    return (
        <div style={{ padding: '50px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1>Products</h1>

            {/* Search and Filter Section */}
            <div style={{ 
                backgroundColor: '#f5f5f5', 
                padding: '20px', 
                borderRadius: '8px',
                marginBottom: '30px'
            }}>
                <form onSubmit={handleSearch} style={{ marginBottom: '15px' }}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: '5px',
                            border: '1px solid #ddd'
                        }}
                    />
                </form>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <label style={{ marginRight: '10px' }}>Filter by Category:</label>
                    <select
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                        style={{
                            padding: '8px',
                            borderRadius: '5px',
                            border: '1px solid #ddd',
                            minWidth: '200px'
                        }}
                    >
                        <option value="">All Categories</option>
                        <option value="Mobiles">Mobiles</option>
                        <option value="Laptops">Laptops</option>
                        <option value="Headphones">Headphones</option>
                        <option value="Printers">Printers</option>
                        <option value="Cameras">Cameras</option>
                        <option value="Computer Accessories">Computer Accessories</option>
                        <option value="Homeaudio">Homeaudio</option>
                        <option value="Smartwatches">Smartwatches</option>
                    </select>
                    
                    {selectedCategory && (
                        <button
                            onClick={clearFilter}
                            style={{
                                padding: '8px 15px',
                                backgroundColor: '#f44336',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer'
                            }}
                        >
                            Clear Filter
                        </button>
                    )}
                </div>

                {selectedCategory && (
                    <p style={{ marginTop: '10px', color: '#666', fontSize: '14px' }}>
                        Showing products in: <strong>{selectedCategory}</strong>
                    </p>
                )}
            </div>

            {/* Products Grid */}
            {loading ? (
                <p style={{ textAlign: 'center', fontSize: '18px' }}>Loading products...</p>
            ) : (
                <>
                    <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
                        gap: '20px' 
                    }}>
                        {products.map(product => (
                            <Link 
                                to={`/product/${product._id}`}
                                key={product._id}
                                style={{ textDecoration: 'none', color: 'inherit' }}
                            >
                                <div style={{
                                    border: '1px solid #ddd',
                                    borderRadius: '8px',
                                    padding: '15px',
                                    backgroundColor: 'white',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                                    transition: 'transform 0.2s',
                                    cursor: 'pointer',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                                >
                                    {/*Product Image - using images[0] */}
                                    {product.images && product.images.length > 0 ? (
                                        <img 
                                            src={`${API_URL}${product.images[0]}`}
                                            alt={product.name}
                                            style={{
                                                width: '100%',
                                                height: '200px',
                                                objectFit: 'cover',
                                                borderRadius: '8px',
                                                marginBottom: '15px'
                                            }}
                                            onError={(e) => {
                                                e.target.src = 'https://via.placeholder.com/280x200?text=No+Image';
                                            }}
                                        />
                                    ) : (
                                        <div style={{
                                            width: '100%',
                                            height: '200px',
                                            backgroundColor: '#f0f0f0',
                                            borderRadius: '8px',
                                            marginBottom: '15px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#999'
                                        }}>
                                            No Image
                                        </div>
                                    )}
                                    
                                    <h3 style={{ marginBottom: '10px' }}>{product.name}</h3>
                                    
                                    <p style={{ 
                                        color: '#666', 
                                        fontSize: '14px', 
                                        marginBottom: '15px',
                                        minHeight: '60px',
                                        flex: 1
                                    }}>
                                        {product.description.length > 100 
                                            ? product.description.substring(0, 100) + '...' 
                                            : product.description}
                                    </p>

                                    <div style={{ marginBottom: '10px' }}>
                                        <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2196F3' }}>
                                            ₹{product.price}
                                        </p>
                                        <p style={{ fontSize: '12px', color: '#999' }}>
                                            Category: {product.category}
                                        </p>
                                    </div>

                                    <div style={{ 
                                        display: 'flex', 
                                        justifyContent: 'space-between', 
                                        alignItems: 'center',
                                        marginTop: '10px',
                                        paddingTop: '10px',
                                        borderTop: '1px solid #eee'
                                    }}>
                                        <span style={{ 
                                            fontSize: '12px', 
                                            color: product.stock > 0 ? 'green' : 'red' 
                                        }}>
                                            {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                                        </span>
                                        
                                        <button 
                                            onClick={(e) => handleAddToCart(e, product)}
                                            style={{
                                                padding: '8px 20px',
                                                backgroundColor: product.stock > 0 ? '#4CAF50' : '#ccc',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '5px',
                                                cursor: product.stock > 0 ? 'pointer' : 'not-allowed',
                                                transition: 'background-color 0.2s'
                                            }}
                                            disabled={product.stock === 0}
                                            onMouseEnter={(e) => {
                                                if (product.stock > 0) {
                                                    e.target.style.backgroundColor = '#45a049';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                if (product.stock > 0) {
                                                    e.target.style.backgroundColor = '#4CAF50';
                                                }
                                            }}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>

                                    {product.seller && (
                                        <p style={{ 
                                            fontSize: '11px', 
                                            color: '#888', 
                                            marginTop: '10px' 
                                        }}>
                                            Seller: {product.seller.firstname} {product.seller.lastname}
                                        </p>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>

                    {products.length === 0 && (
                        <div style={{ textAlign: 'center', marginTop: '40px' }}>
                            <p style={{ color: '#999', fontSize: '18px' }}>
                                No products found.
                            </p>
                            {selectedCategory && (
                                <p style={{ color: '#666', fontSize: '14px', marginTop: '10px' }}>
                                    No products in "{selectedCategory}" category yet.
                                </p>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
