import { useState, useEffect } from 'react';
import axios from 'axios';

// SELLER DASHBOARD WITH MULTIPLE IMAGE UPLOAD
export default function SellerDashboard() {
    const [products, setProducts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [currentProduct, setCurrentProduct] = useState(null);
    
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        stock: '',
        status: 'active',
    });

    // State for multiple image files
    const [imageFiles, setImageFiles] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);

    const API_URL = 'http://localhost:8000';

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/api/product/seller/my-products`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setProducts(response.data.products);
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to fetch products');
        }
    };

    // Handle multiple image files selection
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files); // Convert FileList to Array

        // Validate number of files (max 5)
        if (files.length > 5) {
            alert('You can only upload maximum 5 images');
            return;
        }

        // Validate each file
        const validFiles = [];
        const previews = [];

        for (let file of files) {
            // Check file size (5MB max per file)
            if (file.size > 5 * 1024 * 1024) {
                alert(`${file.name} is too large. Maximum size is 5MB`);
                continue;
            }

            // Check file type
            if (!file.type.startsWith('image/')) {
                alert(`${file.name} is not an image file`);
                continue;
            }

            validFiles.push(file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                previews.push(reader.result);
                // Update previews when all are loaded
                if (previews.length === validFiles.length) {
                    setImagePreviews(previews);
                }
            };
            reader.readAsDataURL(file);
        }

        setImageFiles(validFiles);
    };

    // Remove a specific preview
    const removeImage = (index) => {
        setImageFiles(prev => prev.filter((_, i) => i !== index));
        setImagePreviews(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Check if at least one image is selected
        if (imageFiles.length === 0) {
            alert('Please select at least one product image');
            return;
        }

        try {
            const token = localStorage.getItem('token');

            // Create FormData for multiple file upload
            const formDataToSend = new FormData();
            formDataToSend.append('name', formData.name);
            formDataToSend.append('description', formData.description);
            formDataToSend.append('price', formData.price);
            formDataToSend.append('category', formData.category);
            formDataToSend.append('stock', formData.stock);
            formDataToSend.append('status', formData.status);

            // Add all image files
            imageFiles.forEach((file) => {
                formDataToSend.append('images', file); // Note: 'images' matches multer config
            });

            if (editMode) {
                // Update existing product
                await axios.put(
                    `${API_URL}/api/product/update/${currentProduct._id}`,
                    formDataToSend,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );
                alert('Product updated!');
            } else {
                // Create new product
                await axios.post(
                    `${API_URL}/api/product/create`,
                    formDataToSend,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            'Content-Type': 'multipart/form-data'
                        }
                    }
                );
                alert('Product created!');
            }

            resetForm();
            fetchProducts();
        } catch (error) {
            console.error('Error:', error);
            alert(error.response?.data?.message || 'Failed to save product');
        }
    };

    const handleDelete = async (productId) => {
        if (!window.confirm('Delete this product?')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`${API_URL}/api/product/delete/${productId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Product deleted!');
            fetchProducts();
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to delete');
        }
    };

    const handleEdit = (product) => {
        setCurrentProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            stock: product.stock,
            status: product.status,
        });
        setEditMode(true);
        setShowForm(true);
        
        // Show existing images as previews
        if (product.images && product.images.length > 0) {
            const existingPreviews = product.images.map(img => `${API_URL}${img}`);
            setImagePreviews(existingPreviews);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            price: '',
            category: '',
            stock: '',
            status: 'active',
        });
        setImageFiles([]);
        setImagePreviews([]);
        setShowForm(false);
        setEditMode(false);
        setCurrentProduct(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1>Seller Dashboard</h1>
            
            <button 
                onClick={() => setShowForm(!showForm)}
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    marginBottom: '20px'
                }}
            >
                {showForm ? 'Cancel' : 'Add New Product'}
            </button>

            {/* Product Form */}
            {showForm && (
                <form onSubmit={handleSubmit} style={{ 
                    backgroundColor: '#f5f5f5', 
                    padding: '20px', 
                    borderRadius: '8px',
                    marginBottom: '30px'
                }}>
                    <h2>{editMode ? 'Edit Product' : 'Add New Product'}</h2>
                    
                    {/* Product Name */}
                    <div style={{ marginBottom: '15px' }}>
                        <label>Product Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        />
                    </div>

                    {/* Description */}
                    <div style={{ marginBottom: '15px' }}>
                        <label>Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                            rows="4"
                            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                        />
                    </div>

                    {/* Price and Category */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <div>
                            <label>Price *</label>
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                required
                                min="0"
                                step="0.01"
                                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                            />
                        </div>

                        <div>
                            <label>Category *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                            >
                                <option value="">Select Category</option>
                                <option value="Mobiles">Mobiles</option>
                                <option value="Laptops">Laptops</option>
                                <option value="Headphones">Headphones</option>
                                <option value="Printers">Printers</option>
                                <option value="Cameras">Cameras</option>
                                <option value="Computer Accessories">Computer Accessories</option>
                                <option value="Homeaudio">Homeaudio</option>
                                <option value="Smartwatches">Smartwatches</option>
                            </select>
                        </div>
                    </div>

                    {/* Stock and Status */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
                        <div>
                            <label>Stock Quantity *</label>
                            <input
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                required
                                min="0"
                                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                            />
                        </div>

                        <div>
                            <label>Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="out_of_stock">Out of Stock</option>
                            </select>
                        </div>
                    </div>

                    {/* MULTIPLE IMAGE UPLOAD */}
                    <div style={{ marginBottom: '15px', marginTop: '15px' }}>
                        <label>Product Images * (Max 5 images)</label>
                        <input
                            type="file"
                            accept="image/*"
                            multiple  // Allow multiple file selection
                            onChange={handleImageChange}
                            style={{
                                width: '100%',
                                padding: '8px',
                                marginTop: '5px',
                                border: '1px solid #ddd',
                                borderRadius: '4px'
                            }}
                        />
                        <small style={{ color: '#666', fontSize: '12px', display: 'block', marginTop: '5px' }}>
                            Select up to 5 images. Maximum 5MB per image. Formats: JPG, PNG, GIF, WEBP
                        </small>

                        {/* MULTIPLE IMAGE PREVIEWS */}
                        {imagePreviews.length > 0 && (
                            <div style={{ marginTop: '15px' }}>
                                <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>
                                    Previews ({imagePreviews.length} image{imagePreviews.length > 1 ? 's' : ''}):
                                </p>
                                <div style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                                    gap: '10px'
                                }}>
                                    {imagePreviews.map((preview, index) => (
                                        <div key={index} style={{ position: 'relative' }}>
                                            <img 
                                                src={preview} 
                                                alt={`Preview ${index + 1}`}
                                                style={{
                                                    width: '100%',
                                                    height: '150px',
                                                    objectFit: 'cover',
                                                    border: '1px solid #ddd',
                                                    borderRadius: '8px',
                                                    padding: '5px'
                                                }}
                                            />
                                            {/* Remove button */}
                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                style={{
                                                    position: 'absolute',
                                                    top: '5px',
                                                    right: '5px',
                                                    backgroundColor: '#f44336',
                                                    color: 'white',
                                                    border: 'none',
                                                    borderRadius: '50%',
                                                    width: '25px',
                                                    height: '25px',
                                                    cursor: 'pointer',
                                                    fontSize: '16px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                                title="Remove image"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Submit Buttons */}
                    <div style={{ marginTop: '20px' }}>
                        <button 
                            type="submit"
                            style={{
                                padding: '10px 30px',
                                backgroundColor: '#2196F3',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                marginRight: '10px'
                            }}
                        >
                            {editMode ? 'Update Product' : 'Create Product'}
                        </button>
                        
                        <button 
                            type="button" 
                            onClick={resetForm}
                            style={{
                                padding: '10px 30px',
                                backgroundColor: '#f44336',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer'
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {/* Products List */}
            <h2>My Products ({products.length})</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {products.map(product => (
                    <div key={product._id} style={{
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        padding: '15px',
                        backgroundColor: 'white'
                    }}>
                        {/*Display first image or all images */}
                        {product.images && product.images.length > 0 && (
                            <div>
                                <img 
                                    src={`${API_URL}${product.images[0]}`}
                                    alt={product.name}
                                    style={{
                                        width: '100%',
                                        height: '180px',
                                        objectFit: 'cover',
                                        borderRadius: '8px',
                                        marginBottom: '12px'
                                    }}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                                {/* Show image count if multiple */}
                                {product.images.length > 1 && (
                                    <p style={{ fontSize: '12px', color: '#666', marginTop: '-8px', marginBottom: '8px' }}>
                                        +{product.images.length - 1} more image{product.images.length > 2 ? 's' : ''}
                                    </p>
                                )}
                            </div>
                        )}
                        
                        <h3>{product.name}</h3>
                        <p style={{ color: '#666', fontSize: '14px' }}>
                            {product.description}
                        </p>
                        
                        <div style={{ marginTop: '10px' }}>
                            <p><strong>Price:</strong> ₹{product.price}</p>
                            <p><strong>Category:</strong> {product.category}</p>
                            <p><strong>Stock:</strong> {product.stock}</p>
                            <p><strong>Status:</strong> 
                                <span style={{
                                    color: product.status === 'active' ? 'green' : 'red',
                                    fontWeight: 'bold'
                                }}> {product.status}</span>
                            </p>
                        </div>

                        {/* Edit and Delete Buttons */}
                        <div style={{ marginTop: '15px', display: 'flex', gap: '10px' }}>
                            <button 
                                onClick={() => handleEdit(product)}
                                style={{
                                    flex: 1,
                                    padding: '8px',
                                    backgroundColor: '#2196F3',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Edit
                            </button>
                            <button 
                                onClick={() => handleDelete(product._id)}
                                style={{
                                    flex: 1,
                                    padding: '8px',
                                    backgroundColor: '#f44336',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {products.length === 0 && (
                <p style={{ textAlign: 'center', color: '#999', marginTop: '40px' }}>
                    No products yet. Click "Add New Product" to get started!
                </p>
            )}
        </div>
    );
}
