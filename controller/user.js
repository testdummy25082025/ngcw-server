const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// ===============================
// Register Controller
// ===============================
exports.register = async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    if (!username || !email || !password || !role) {
      return res.status(400).json({
        error: 'All fields (username, email, password, role) are required'
      });
    }

    const [existingUser] = await pool.query(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUser.length > 0) {
      const conflict = existingUser[0].username === username ? 'Username' : 'Email';
      return res.status(409).json({ error: `${conflict} already exists` });
    }

    const hash = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, hash, role]
    );

    const [user] = await pool.query('SELECT id, username, email, role FROM users WHERE id = ?', [result.insertId]);

    const token = jwt.sign(
      { id: user[0].id, username: user[0].username, email: user[0].email, role: user[0].role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: user[0]
    });
  } catch (err) {
    console.error('Registration error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'User already exists' });
    }
    res.status(500).json({
      error: 'Registration failed',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// ===============================
// Login Controller
// ===============================
exports.login = async (req, res) => {
  const { username, email, password, role } = req.body;

  try {
    if ((!username && !email) || !password || !role) {
      return res.status(400).json({
        error: 'Provide either username or email, along with password and role'
      });
    }

    const [result] = await pool.query(
      'SELECT * FROM users WHERE username = ? OR email = ?',
      [username || null, email || null]
    );

    if (result.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = result[0];

    if (user.role.toLowerCase() !== role.toLowerCase()) {
      return res.status(403).json({ error: 'Access denied for this role' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, username: user.username, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({
      error: 'Login failed',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// ===============================
// Get User Profile
// ===============================
exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const [result] = await pool.query(
      'SELECT id, username, email, role FROM users WHERE id = ?',
      [userId]
    );

    if (result.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(result[0]);
  } catch (err) {
    console.error('Profile error:', err);
    if (err.message.includes('jwt expired')) {
      return res.status(401).json({ error: 'Token expired' });
    }
    res.status(500).json({
      error: 'Failed to fetch profile',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// ===============================
// Update Profile (Owner/Admin/Blogger)
// ===============================
exports.updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { username, email, password } = req.body;

    const [existing] = await pool.query('SELECT * FROM users WHERE id = ?', [userId]);
    if (existing.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    let hashedPassword = existing[0].password;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const [updated] = await pool.query(
      `UPDATE users 
       SET username = COALESCE(?, username),
           email = COALESCE(?, email),
           password = ?
       WHERE id = ?`,
      [username, email, hashedPassword, userId]
    );

    const [user] = await pool.query('SELECT id, username, email, role FROM users WHERE id = ?', [userId]);

    res.json({ message: 'Profile updated successfully', user: user[0] });
  } catch (err) {
    console.error('Update Profile error:', err);
    res.status(500).json({ error: 'Failed to update profile', details: process.env.NODE_ENV === 'development' ? err.message : undefined });
  }
};

// ===============================
// Get All Users
// ===============================
exports.getAllUsers = async (req, res) => {
  try {
    const [result] = await pool.query('SELECT id, username, email, role FROM users ORDER BY id ASC');
    res.json(result);
  } catch (err) {
    console.error('Get All Users error:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

// ===============================
// Get All Bloggers
// ===============================
exports.getAllBloggers = async (req, res) => {
  try {
    const [result] = await pool.query("SELECT id, username, email, role FROM users WHERE LOWER(role) = 'blogger' ORDER BY id ASC");
    res.json(result);
  } catch (err) {
    console.error('Get Bloggers error:', err);
    res.status(500).json({ error: 'Failed to fetch bloggers' });
  }
};

// ===============================
// Get All Admins
// ===============================
exports.getAllAdmins = async (req, res) => {
  try {
    const [result] = await pool.query("SELECT id, username, email, role FROM users WHERE LOWER(role) = 'admin' ORDER BY id ASC");
    res.json(result);
  } catch (err) {
    console.error('Get Admins error:', err);
    res.status(500).json({ error: 'Failed to fetch admins' });
  }
};

// ===============================
// Update User (Admin Only)
// ===============================
exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { username, email, password, role } = req.body;

  try {
    const [userExists] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    if (userExists.length === 0) return res.status(404).json({ error: 'User not found' });

    let hashedPassword = userExists[0].password;
    if (password) hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      `UPDATE users 
       SET username = COALESCE(?, username),
           email = COALESCE(?, email),
           password = ?,
           role = COALESCE(?, role)
       WHERE id = ?`,
      [username, email, hashedPassword, role, id]
    );

    const [updatedUser] = await pool.query('SELECT id, username, email, role FROM users WHERE id = ?', [id]);
    res.json({ message: 'User updated successfully', user: updatedUser[0] });
  } catch (err) {
    console.error('Update User error:', err);
    res.status(500).json({ error: 'Failed to update user' });
  }
};

// ===============================
// Delete User (Admin Only)
// ===============================
exports.deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });

    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Delete User error:', err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
};
