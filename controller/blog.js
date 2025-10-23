const db = require("../config/db");
const path = require("path");

// =======================================================
// ✅ Create a new blog post
// =======================================================
exports.createBlog = async (req, res) => {
  try {
    console.log("📌 Incoming Request Body:", req.body);
    console.log("📌 Incoming File:", req.file);

    const { title, author, snippet, description } = req.body;

    // Validate required fields
    if (!title || !author || !snippet || !description) {
      console.warn("⚠️ Validation Failed: Missing required fields");
      return res
        .status(400)
        .json({ error: "Title, author, snippet, and description are required" });
    }

    // Handle optional image upload
    let imageUrl = null;
    if (req.file && req.file.filename) {
      imageUrl = `/uploads/${req.file.filename}`;
      console.log("✅ Image Uploaded, imageUrl set to:", imageUrl);
    } else {
      console.log("ℹ️ No image uploaded, imageUrl set to null");
    }

    // Insert blog into DB
    console.log("📝 Inserting blog into database...");
    await db.query(
      `INSERT INTO blogs (title, author, snippet, description, image_url, created_at, approved, published)
       VALUES (?, ?, ?, ?, ?, NOW(), false, false)`,
      [title, author, snippet, description, imageUrl]
    );

    // Fetch the inserted blog using LAST_INSERT_ID()
    const [rows] = await db.query(`SELECT * FROM blogs WHERE id = LAST_INSERT_ID()`);
    if (!rows[0]) {
      console.error("❌ Blog created but failed to fetch it from DB");
      return res.status(500).json({ error: "Blog created but failed to fetch it" });
    }

    console.log("📤 Returning blog to client:", rows[0]);
    res.status(201).json(rows[0]);
  } catch (error) {
    console.error("❌ Create Blog Error:", error);
    res.status(500).json({ error: "Failed to add blog" });
  }
};

// =======================================================
// ✅ Get all blogs
// =======================================================
exports.getAllBlogs = async (req, res) => {
  try {
    console.log("📝 Fetching all blogs...");
    const [rows] = await db.query(`SELECT * FROM blogs ORDER BY id ASC`);
    console.log("📤 Returning all blogs, count:", rows.length);
    res.json(rows);
  } catch (error) {
    console.error("❌ Get Blogs Error:", error.message);
    res.status(500).json({ error: "Failed to fetch blogs" });
  }
};

// =======================================================
// ✅ Get blog by ID
// =======================================================
exports.getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📝 Fetching blog by ID: ${id}`);
    const [rows] = await db.query(`SELECT * FROM blogs WHERE id = ?`, [id]);

    if (!rows[0]) {
      console.warn(`⚠️ Blog not found for ID: ${id}`);
      return res.status(404).json({ error: "Blog not found" });
    }

    console.log("📤 Returning blog:", rows[0]);
    res.json(rows[0]);
  } catch (error) {
    console.error("❌ Get Blog By ID Error:", error.message);
    res.status(500).json({ error: "Failed to fetch blog" });
  }
};

// =======================================================
// ✅ Update blog by ID
// =======================================================
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, snippet, description } = req.body;

    const fields = [];
    const values = [];

    if (title !== undefined) {
      fields.push("title = ?");
      values.push(title);
    }
    if (author !== undefined) {
      fields.push("author = ?");
      values.push(author);
    }
    if (snippet !== undefined) {
      fields.push("snippet = ?");
      values.push(snippet);
    }
    if (description !== undefined) {
      fields.push("description = ?");
      values.push(description);
    }

    // Handle optional image update
    if (req.file && req.file.filename) {
      const imageUrl = `/uploads/${req.file.filename}`;
      fields.push("image_url = ?");
      values.push(imageUrl);
    }

    if (fields.length === 0) {
      console.warn("⚠️ No fields provided to update");
      return res.status(400).json({ error: "No fields provided to update" });
    }

    fields.push("updated_at = NOW()");
    const query = `UPDATE blogs SET ${fields.join(", ")} WHERE id = ?`;
    values.push(id);

    console.log(`📝 Updating blog ID: ${id}`);
    const [result] = await db.query(query, values);

    if (result.affectedRows === 0) {
      console.warn(`⚠️ Blog not found for update, ID: ${id}`);
      return res.status(404).json({ error: "Blog not found" });
    }

    const [updatedRows] = await db.query(`SELECT * FROM blogs WHERE id = ?`, [id]);
    console.log("📤 Returning updated blog:", updatedRows[0]);
    res.json(updatedRows[0]);
  } catch (error) {
    console.error("❌ Update Blog Error:", error.message);
    res.status(500).json({ error: "Failed to update blog" });
  }
};

// =======================================================
// ✅ Delete blog by ID
// =======================================================
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📝 Deleting blog ID: ${id}`);
    const [result] = await db.query(`DELETE FROM blogs WHERE id = ?`, [id]);

    if (result.affectedRows === 0) {
      console.warn(`⚠️ Blog not found for deletion, ID: ${id}`);
      return res.status(404).json({ error: "Blog not found" });
    }

    console.log(`✅ Blog deleted successfully, ID: ${id}`);
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("❌ Delete Blog Error:", error.message);
    res.status(500).json({ error: "Failed to delete blog" });
  }
};

// =======================================================
// ✅ Approve blog
// =======================================================
exports.approveBlog = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📝 Approving blog ID: ${id}`);
    const [result] = await db.query(
      `UPDATE blogs SET approved = true, updated_at = NOW() WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      console.warn(`⚠️ Blog not found for approval, ID: ${id}`);
      return res.status(404).json({ error: "Blog not found" });
    }

    const [rows] = await db.query(`SELECT * FROM blogs WHERE id = ?`, [id]);
    console.log("📤 Returning approved blog:", rows[0]);
    res.json({ message: "Blog approved successfully", blog: rows[0] });
  } catch (error) {
    console.error("❌ Approve Blog Error:", error.message);
    res.status(500).json({ error: "Failed to approve blog" });
  }
};

// =======================================================
// ✅ Publish blog
// =======================================================
exports.publishBlog = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📝 Publishing blog ID: ${id}`);
    const [result] = await db.query(
      `UPDATE blogs SET published = true, updated_at = NOW() WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) {
      console.warn(`⚠️ Blog not found for publishing, ID: ${id}`);
      return res.status(404).json({ error: "Blog not found" });
    }

    const [rows] = await db.query(`SELECT * FROM blogs WHERE id = ?`, [id]);
    console.log("📤 Returning published blog:", rows[0]);
    res.json({ message: "Blog published successfully", blog: rows[0] });
  } catch (error) {
    console.error("❌ Publish Blog Error:", error.message);
    res.status(500).json({ error: "Failed to publish blog" });
  }
};
