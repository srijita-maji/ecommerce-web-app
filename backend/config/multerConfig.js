import multer from 'multer';
import path from 'path';

// tells where to save uploaded files
const storage = multer.diskStorage({
    // Where to save files
    destination: function (req, file, cb) {
        cb(null, 'uploads/products/'); // Save in uploads/products folder
    },
    
    // What to name the file
    filename: function (req, file, cb) {
        // Create unique filename: timestamp + random number + original name
        const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const fileFilter = (req, file, cb) => {
    // Check if file is an image
    if (file.mimetype.startsWith('image/')) {
        cb(null, true); // Accept file
    } else {
        cb(new Error('Only image files are allowed!'), false); // Reject file
    }
};


const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB max per file
        files: 5 // Max 5 images per product
    }
});

export default upload;
