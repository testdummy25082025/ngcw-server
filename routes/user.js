const express = require('express');
const router = express.Router();
const userController = require('../controller/user');
const authorizeRole = require('../middleware/authorizeRole');
const { verifyToken } = require('../middleware/auth'); // :white_tick: JWT middleware
// ===============================
// :drawing_pin: PUBLIC ROUTES
// ===============================
router.post('/register', userController.register);
router.post('/login', userController.login);
// ===============================
// :silhouette: AUTHENTICATED USER ROUTES
// ===============================
// :white_tick: Get logged-in user profile
router.get('/profile', verifyToken, userController.getUserProfile);
// :white_tick: Update (Edit) logged-in user profile (Owner/Admin/Blogger)
router.put('/profile', verifyToken, userController.updateProfile);
// ===============================
// :jigsaw: ROLE-BASED ACCESS SECTIONS
// ===============================
router.get('/owner-section', verifyToken, authorizeRole(['owner']), (req, res) => {
  res.send('Welcome Owner');
});
router.get('/admin-section', verifyToken, authorizeRole(['admin']), (req, res) => {
  res.send('Welcome Admin');
});
router.get('/blogger-section', verifyToken, authorizeRole(['blogger']), (req, res) => {
  res.send('Welcome Blogger');
});
// ===============================
// :hammer_and_spanner: ADMIN-ONLY MANAGEMENT ROUTES
// ===============================
// :white_tick: Fetch all users
router.get('/all', verifyToken, authorizeRole(['admin']), userController.getAllUsers);
// :white_tick: Fetch all admins
router.get('/admins', verifyToken, authorizeRole(['admin']), userController.getAllAdmins);
// :white_tick: Fetch all bloggers
router.get('/bloggers', verifyToken, authorizeRole(['admin']), userController.getAllBloggers);
// :white_tick: Update a user by ID (admin-only)
router.put('/update/:id', verifyToken, authorizeRole(['admin']), userController.updateUser);
// :white_tick: Delete a user by ID (admin-only)
router.delete('/delete/:id', verifyToken, authorizeRole(['admin']), userController.deleteUser);
module.exports = router;