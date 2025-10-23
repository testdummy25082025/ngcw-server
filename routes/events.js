// const express = require("express");
// const multer = require("multer");
// const path = require("path");
// const db = require("../config/db");

// const router = express.Router();

// // Multer setup for image upload
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname));
//   },
// });

// const upload = multer({ storage });


// // ✅ GET all Event
// router.get("/", async (req, res) => {
//   try {
//     const result = await db.query("SELECT * FROM Event ORDER BY id DESC");
//     res.json(result.rows);
//   } catch (err) {
//     console.error("Error fetching Event:", err);
//     res.status(500).json({ error: "Failed to fetch Event" });
//   }
// });


// // ✅ GET one Event by ID
// router.get("/:id", async (req, res) => {
//   const { id } = req.params;
//   try {
//     const result = await db.query("SELECT * FROM Event WHERE id = $1", [id]);
//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: "Event not found" });
//     }
//     res.json(result.rows[0]);
//   } catch (err) {
//     res.status(500).json({ error: "Failed to fetch Event" });
//   }
// });


// // ✅ POST create Event (with optional image)
// router.post("/", upload.single("image"), async (req, res) => {
//   const { title, description, startDate, endDate } = req.body;
//   const imagePath = req.file ? `/uploads/${req.file.filename}` : req.body.image || null;

//   try {
//     const query = `
//       INSERT INTO Event (title, description, start_date, end_date, image)
//       VALUES ($1, $2, $3, $4, $5) RETURNING *;
//     `;
//     const values = [title, description, startDate, endDate, imagePath];
//     const result = await db.query(query, values);
//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     console.error("Error adding Event:", err);
//     res.status(500).json({ error: "Failed to add Event" });
//   }
// });


// // ✅ PUT update Event
// router.put("/:id", upload.single("image"), async (req, res) => {
//   const { id } = req.params;
//   const { title, description, startDate, endDate } = req.body;
//   const imagePath = req.file ? `/uploads/${req.file.filename}` : req.body.image || null;

//   try {
//     const query = `
//       UPDATE Event
//       SET title = $1, description = $2, start_date = $3, end_date = $4, image = $5
//       WHERE id = $6 RETURNING *;
//     `;
//     const values = [title, description, startDate, endDate, imagePath, id];
//     const result = await db.query(query, values);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: "Event not found" });
//     }

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error("Error updating Event:", err);
//     res.status(500).json({ error: "Failed to update Event" });
//   }
// });


// // ✅ DELETE Event
// router.delete("/:id", async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await db.query("DELETE FROM Event WHERE id = $1 RETURNING *", [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: "Event not found" });
//     }

//     res.json({ message: "Event deleted", Event: result.rows[0] });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to delete Event" });
//   }
// });


// // ✅ PATCH publish Event
// router.patch("/:id/publish", async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await db.query(
//       "UPDATE Event SET published = TRUE WHERE id = $1 RETURNING *",
//       [id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: "Event not found" });
//     }

//     res.json({ message: "Event published", Event: result.rows[0] });
//   } catch (err) {
//     console.error("Error publishing Event:", err);
//     res.status(500).json({ error: "Failed to publish Event" });
//   }
// });


// // ✅ PATCH approve Event
// router.patch("/:id/approve", async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await db.query(
//       "UPDATE Event SET is_approved = TRUE WHERE id = $1 RETURNING *",
//       [id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: "Event not found" });
//     }

//     res.json({ message: "Event approved", Event: result.rows[0] });
//   } catch (err) {
//     console.error("Error approving Event:", err);
//     res.status(500).json({ error: "Failed to approve Event" });
//   }
// });

// module.exports = router;
const express = require("express");
const multer = require("multer");
const path = require("path");
const pool = require("../config/db"); // MySQL pool

const router = express.Router();

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

// ✅ GET all Event
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Event ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching Event:", err);
    res.status(500).json({ error: "Failed to fetch Event" });
  }
});

// ✅ GET one Event by ID
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query("SELECT * FROM Event WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Event not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch Event" });
  }
});

// ✅ POST create Event
router.post("/", upload.single("image"), async (req, res) => {
  const { title, description, startDate, endDate } = req.body;
  const imagePath = req.file ? `/uploads/${req.file.filename}` : req.body.image || null;

  try {
    const [result] = await pool.query(
      `INSERT INTO Event (title, description, start_date, end_date, image)
       VALUES (?, ?, ?, ?, ?)`,
      [title, description, startDate, endDate, imagePath]
    );

    const [rows] = await pool.query("SELECT * FROM Event WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error adding Event:", err);
    res.status(500).json({ error: "Failed to add Event" });
  }
});

// ✅ PUT update Event
router.put("/:id", upload.single("image"), async (req, res) => {
  const { id } = req.params;
  const { title, description, startDate, endDate } = req.body;
  const imagePath = req.file ? `/uploads/${req.file.filename}` : req.body.image || null;

  try {
    await pool.query(
      `UPDATE Event
       SET title = ?, description = ?, start_date = ?, end_date = ?, image = ?
       WHERE id = ?`,
      [title, description, startDate, endDate, imagePath, id]
    );

    const [rows] = await pool.query("SELECT * FROM Event WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Event not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("Error updating Event:", err);
    res.status(500).json({ error: "Failed to update Event" });
  }
});

// ✅ DELETE Event
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query("SELECT * FROM Event WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ error: "Event not found" });

    await pool.query("DELETE FROM Event WHERE id = ?", [id]);
    res.json({ message: "Event deleted", Event: rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete Event" });
  }
});

// ✅ PATCH publish Event
router.patch("/:id/publish", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("UPDATE Event SET published = TRUE WHERE id = ?", [id]);
    const [rows] = await pool.query("SELECT * FROM Event WHERE id = ?", [id]);

    if (rows.length === 0) return res.status(404).json({ error: "Event not found" });
    res.json({ message: "Event published", Event: rows[0] });
  } catch (err) {
    console.error("Error publishing Event:", err);
    res.status(500).json({ error: "Failed to publish Event" });
  }
});

// ✅ PATCH approve Event
router.patch("/:id/approve", async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("UPDATE Event SET is_approved = TRUE WHERE id = ?", [id]);
    const [rows] = await pool.query("SELECT * FROM Event WHERE id = ?", [id]);

    if (rows.length === 0) return res.status(404).json({ error: "Event not found" });
    res.json({ message: "Event approved", Event: rows[0] });
  } catch (err) {
    console.error("Error approving Event:", err);
    res.status(500).json({ error: "Failed to approve Event" });
  }
});

module.exports = router;
