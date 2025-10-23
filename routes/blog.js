// const express = require('express');
// const router = express.Router();
// const blogController = require('../controller/blog');

// router.post('/', blogController.createBlog);
// router.get('/', blogController.getAllBlogs);
// router.get('/:id', blogController.getBlogById);
// router.patch('/:id', blogController.updateBlog);
// router.delete('/:id', blogController.deleteBlog);

// // New approval and publish routes
// router.patch('/:id/approve', blogController.approveBlog);
// router.patch('/:id/publish', blogController.publishBlog);

// module.exports = router;
const express = require('express');
const multer = require('multer');
const path = require('path');
const blogController = require('../controller/blog');

const router = express.Router();

// ✅ Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Save files to /uploads
  },
  filename: (req, file, cb) => {
    // Generate random unique filename
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

// ✅ Blog routes
router.post('/', upload.single("image"), blogController.createBlog); // <-- updated
router.get('/', blogController.getAllBlogs);
router.get('/:id', blogController.getBlogById);
router.patch('/:id', blogController.updateBlog);
router.delete('/:id', blogController.deleteBlog);

// New approval and publish routes
router.patch('/:id/approve', blogController.approveBlog);
router.patch('/:id/publish', blogController.publishBlog);

module.exports = router;
