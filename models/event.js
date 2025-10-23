// const db = require("../config/db");

// const Event = {
//   // Create event (published defaults to false)
//   create: async ({ title, description, image, startDate, endDate, published = false }) => {
//     const result = await db.query(
//       `INSERT INTO Event (title, description, image, start_date, end_date, published)
//        VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
//       [title, description, image, startDate, endDate, published]
//     );
//     return result.rows[0];
//   },

//   // Get all Event ordered by created_at desc
//   getAll: async () => {
//     const result = await db.query(`SELECT * FROM Event ORDER BY created_at DESC`);
//     return result.rows;
//   },

//   // Get event by id
//   getById: async (id) => {
//     const result = await db.query(`SELECT * FROM Event WHERE id = $1`, [id]);
//     return result.rows[0];
//   },

//   // Update event by id
//   update: async (id, { title, description, image, startDate, endDate, published }) => {
//     const result = await db.query(
//       `UPDATE Event 
//        SET title = $1, description = $2, image = $3, start_date = $4, end_date = $5, published = $6
//        WHERE id = $7
//        RETURNING *`,
//       [title, description, image, startDate, endDate, published, id]
//     );
//     return result.rows[0];
//   },

//   // Delete event by id
//   delete: async (id) => {
//     const result = await db.query(
//       `DELETE FROM Event WHERE id = $1 RETURNING *`,
//       [id]
//     );
//     return result.rows[0];
//   },

//   // Publish event by id (set published = true)
//   publish: async (id) => {
//     const result = await db.query(
//       `UPDATE Event SET published = true WHERE id = $1 RETURNING *`,
//       [id]
//     );
//     return result.rows[0];
//   }
// };

// module.exports = Event;
const pool = require('../config/db'); // MySQL pool using mysql2/promise

const Event = {
  create: async ({ title, description, image, startDate, endDate, published = false }) => {
    const [result] = await pool.query(
      `INSERT INTO Event (title, description, image, start_date, end_date, published)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [title, description, image, startDate, endDate, published]
    );

    const [rows] = await pool.query('SELECT * FROM Event WHERE id = ?', [result.insertId]);
    return rows[0];
  },

  getAll: async () => {
    const [rows] = await pool.query(`SELECT * FROM Event ORDER BY created_at DESC`);
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query(`SELECT * FROM Event WHERE id = ?`, [id]);
    return rows[0];
  },

  update: async (id, { title, description, image, startDate, endDate, published }) => {
    await pool.query(
      `UPDATE Event 
       SET title = ?, description = ?, image = ?, start_date = ?, end_date = ?, published = ?
       WHERE id = ?`,
      [title, description, image, startDate, endDate, published, id]
    );

    const [rows] = await pool.query('SELECT * FROM Event WHERE id = ?', [id]);
    return rows[0];
  },

  delete: async (id) => {
    const [rows] = await pool.query('SELECT * FROM Event WHERE id = ?', [id]);
    if (rows.length === 0) return null;

    await pool.query('DELETE FROM Event WHERE id = ?', [id]);
    return rows[0];
  },

  publish: async (id) => {
    await pool.query(`UPDATE Event SET published = true WHERE id = ?`, [id]);
    const [rows] = await pool.query('SELECT * FROM Event WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = Event;
