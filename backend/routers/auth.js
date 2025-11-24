const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('..C:\Users\Desktop\interior design\backend\routers');
const router = express.Router();

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);
  const admin = new Admin({ username, password: hashed });
  await admin.save();
  res.send('Admin registered.');
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(400).send('Invalid credentials.');

  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) return res.status(400).send('Invalid credentials.');

  const token = jwt.sign({ _id: admin._id }, process.env.JWT_SECRET);
  res.header('x-auth-token', token).send('Logged in.');
});

module.exports = router;
