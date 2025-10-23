// const pool = require('../config/db');

// // Insert blog
// exports.insertBlog = (title, snippet, description, imageUrl) => {
//   return pool.query(
//     `INSERT INTO blogs (title, snippet, description, image_url, created_at)
//      VALUES ($1, $2, $3, $4, NOW())
//      RETURNING *`,
//     [title, snippet, description, imageUrl]
//   );
// };

// // Get all blogs
// exports.getAllBlogs = () => {
//   return pool.query(
//     `SELECT * FROM blogs ORDER BY created_at DESC`
//   );
// };

// // Get single blog by ID
// exports.getBlogById = (id) => {
//   return pool.query(
//     `SELECT * FROM blogs WHERE id = $1`,
//     [id]
//   );
// };

// // Update blog
// exports.updateBlog = (id, title, snippet, description, imageUrl) => {
//   return pool.query(
//     `UPDATE blogs
//      SET title = $1, snippet = $2, description = $3, image_url = $4, updated_at = NOW()
//      WHERE id = $5
//      RETURNING *`,
//     [title, snippet, description, imageUrl, id]
//   );
// };

// // Delete blog
// exports.deleteBlog = (id) => {
//   return pool.query(
//     `DELETE FROM blogs WHERE id = $1 RETURNING *`,
//     [id]
//   );
// };

const pool = require('../config/db'); // MySQL pool using mysql2/promise

// Insert blog
exports.insertBlog = async (title, snippet, description, imageUrl) => {
  const [result] = await pool.query(
    `INSERT INTO blogs (title, snippet, description, image_url, created_at, approved, published)
     VALUES (?, ?, ?, ?, NOW(), FALSE, FALSE)`,
    [title, snippet, description, imageUrl]
  );

  const [rows] = await pool.query('SELECT * FROM blogs WHERE id = ?', [result.insertId]);
  return rows[0];
};

// Get all blogs
exports.getAllBlogs = async () => {
  const [rows] = await pool.query(`SELECT * FROM blogs ORDER BY created_at DESC`);
  return rows;
};

// Get single blog by ID
exports.getBlogById = async (id) => {
  const [rows] = await pool.query(`SELECT * FROM blogs WHERE id = ?`, [id]);
  return rows[0];
};

// Update blog
exports.updateBlog = async (id, title, snippet, description, imageUrl) => {
  await pool.query(
    `UPDATE blogs
     SET title = ?, snippet = ?, description = ?, image_url = ?, updated_at = NOW()
     WHERE id = ?`,
    [title, snippet, description, imageUrl, id]
  );

  const [rows] = await pool.query('SELECT * FROM blogs WHERE id = ?', [id]);
  return rows[0];
};

// Delete blog
exports.deleteBlog = async (id) => {
  const [rows] = await pool.query('SELECT * FROM blogs WHERE id = ?', [id]);
  if (rows.length === 0) return null;

  await pool.query('DELETE FROM blogs WHERE id = ?', [id]);
  return rows[0];
};
