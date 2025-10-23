// // db.js
// const { Pool } = require('pg');
// require('dotenv').config();

// const isDev = process.env.DEV_MODE === 'true' || process.env.DB_HOST === 'localhost';

// let pool;

// // Use DATABASE_URL (for production / hosted DB)
// if (process.env.DATABASE_URL) {
//   pool = new Pool({
//     connectionString: process.env.DATABASE_URL,
//     ssl: isDev ? false : { rejectUnauthorized: false },
//   });
// } else {
//   // Use separate credentials from .env (for local setup)
//   pool = new Pool({
//     user: process.env.DB_USER,
//     host: process.env.DB_HOST,
//     database: process.env.DB_DATABASE,
//     password: process.env.DB_PASSWORD,
//     port: parseInt(process.env.DB_PORT, 10),
//     ssl: isDev ? false : { rejectUnauthorized: false },
//   });
// }

// // Test the connection
// pool.connect()
//   .then(client => {
//     console.log(`✅ PostgreSQL connected to ${process.env.DB_DATABASE} at ${process.env.DB_HOST}:${process.env.DB_PORT}`);
//     client.release();
//   })
//   .catch(err => {
//     console.error('❌ Database connection failed:', err.message);
//   });

// // Export helper
// module.exports = {
//   query: (text, params) => pool.query(text, params),
//   pool,
// };
// db.js
// config/db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

const isLocal = process.env.DEV_MODE === 'true'
  || process.env.DB_HOST === 'localhost'
  || process.env.DB_HOST === '127.0.0.1';

let pool;
try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_DATABASE || '',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
    // SSL only for non-local deployments — set proper certs in production
    ssl: isLocal ? false : { rejectUnauthorized: true },
  });

  // basic connection test (async IIFE)
  (async () => {
    try {
      const conn = await pool.getConnection();
      console.log(`✅ MySQL connected to ${process.env.DB_DATABASE} at ${process.env.DB_HOST}:${process.env.DB_PORT || 3306}`);
      conn.release();
    } catch (err) {
      console.error('❌ Database connection failed:', err.message);
    }
  })();
} catch (err) {
  console.error('❌ Database pool creation failed:', err.message);
}

// Export execute-style query (returns [rows, fields])
module.exports = {
  query: (sql, params) => pool.execute(sql, params),
  pool
};

