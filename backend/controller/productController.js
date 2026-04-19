import Product from "../model/productModel.js";

// Create a new product (Seller only)
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, category, stock } = req.body;

        // Simple validation
        if (!name || !description || !price || !category) {
            return res.status(400).json({ 
                message: "Name, description, price, and category are required" 
            });
        }

        // Get all image paths from uploaded files (req.files is an array)
        let imagePaths = [];
        if (req.files && req.files.length > 0) {
            imagePaths = req.files.map(file => `/uploads/products/${file.filename}`);
        }

        // Create product with seller ID from token
        const product = new Product({
            name,
            description,
            price,
            category,
            stock: stock || 0,
            images: imagePaths,  //Save array of image paths
            seller: req.user.id,
        });

        await product.save();

        res.status(201).json({
            message: "Product created successfully",
            product,
        });
    } catch (error) {
        console.error("Create Product Error:", error);
        res.status(500).json({ message: "Error creating product" });
    }
};

// Get all products by the seller
export const getSellerProducts = async (req, res) => {
    try {
        const products = await Product.find({ seller: req.user.id })
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Products retrieved successfully",
            count: products.length,
            products,
        });
    } catch (error) {
        console.error("Get Seller Products Error:", error);
        res.status(500).json({ message: "Error fetching products" });
    }
};

// Update a product
export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, category, stock, status } = req.body;

        // Find product and check ownership
        const product = await Product.findOne({ _id: id, seller: req.user.id });

        if (!product) {
            return res.status(404).json({ 
                message: "Product not found" 
            });
        }

        // Update fields
        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.category = category || product.category;
        product.stock = stock !== undefined ? stock : product.stock;
        product.status = status || product.status;

        //Update images if new files uploaded
        if (req.files && req.files.length > 0) {
            const newImagePaths = req.files.map(file => `/uploads/products/${file.filename}`);
            product.images = newImagePaths; // Replace old images with new ones
        }

        await product.save();

        res.status(200).json({
            message: "Product updated successfully",
            product,
        });
    } catch (error) {
        console.error("Update Product Error:", error);
        res.status(500).json({ message: "Error updating product" });
    }
};

// Delete a product
export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findOneAndDelete({ 
            _id: id, 
            seller: req.user.id 
        });

        if (!product) {
            return res.status(404).json({ 
                message: "Product not found" 
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
        });
    } catch (error) {
        console.error("Delete Product Error:", error);
        res.status(500).json({ message: "Error deleting product" });
    }
};

// Get all products - Public route
export const getAllProducts = async (req, res) => {
    try {
        const { category, search } = req.query;

        // Build simple query
        const query = { status: "active" };

        // Filter by category if provided
        if (category) {
            query.category = category;
        }

        // Simple search by name only
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        // Get products
        const products = await Product.find(query)
            .populate('seller', 'firstname lastname')
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Products retrieved successfully",
            products,
        });
    } catch (error) {
        console.error("Get All Products Error:", error);
        res.status(500).json({ message: "Error fetching products" });
    }
};

// Get single product by ID
export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id)
            .populate('seller', 'firstname lastname');

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: "Product retrieved successfully",
            product,
        });
    } catch (error) {
        console.error("Get Product Error:", error);
        res.status(500).json({ message: "Error fetching product" });
    }
};

// Get all categories
export const getCategories = async (req, res) => {
    try {
        const categories = await Product.distinct('category');
        
        res.status(200).json({
            message: "Categories retrieved successfully",
            categories,
        });
    } catch (error) {
        console.error("Get Categories Error:", error);
        res.status(500).json({ message: "Error fetching categories" });
    }
};
