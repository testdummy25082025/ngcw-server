const bcrypt = require('bcrypt');

async function hashPassword(password) {
  try {
    const saltRounds = 10; // strength of hashing
    const hash = await bcrypt.hash(password, saltRounds);
    console.log('Plain password:', password);
    console.log('Hashed password:', hash);
  } catch (err) {
    console.error('Error hashing password:', err);
  }
}

// Replace 'your_password' with your password
hashPassword('your_password');