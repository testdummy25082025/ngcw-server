const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const bodyParser = require('body-parser');
const cron = require('node-cron');
dotenv.config();

const app = express();

// ========== Database ==========
const db = require('./config/db');

// ========== Middlewares ==========
app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (uploads)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ========== Routes ==========
const userRoutes = require('./routes/user');
const blogRoutes = require('./routes/blog');
const eventRoutes = require('./routes/events');
const registrationRoutes = require('./routes/registration');

app.use('/api/users', userRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/register', registrationRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.send('✅ API is working properly');
});

// ========== Cron Job: Send CSV after deadline ==========
const { sendCSVByEmail } = require('./controller/registration');

cron.schedule("* * * * *", async () => {
  const now = new Date();
  const deadline = new Date(process.env.REGISTRATION_END);

  if (now >= deadline) {
    console.log("⏰ Registration deadline reached, sending CSV...");
    try {
      await sendCSVByEmail();
    } catch (err) {
      console.error('❌ Error sending CSV:', err.message);
    }
  }
});

// ========== Error Handling Middleware ==========
app.use((err, req, res, next) => {
  console.error('🔥 Server Error:', err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// ========== Start Server ==========
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

// =======================production========

// // Serve the React build folder
// if (process.env.DEV_ENV === 'production') {
//   app.use(express.static(path.join(__dirname, '../frontend/build')));
//   app.get('*', (req, res) => {
//     res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
//   });
// }

// // Example API route

// app.listen(config.port || 8080, () => {
//   console.log(`:white_check_mark: Server running on port ${config.port || 8080}`);
// });