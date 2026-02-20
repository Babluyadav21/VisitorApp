const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router(); // ✅ This line is required
const JWT_SECRET = "visitorappsecret"; // ✅ Use .env for production

// ✅ REGISTER API
router.post('/register', async (req, res) => {
  const { name, phone, password, flatNo, role } = req.body;

  try {
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ name, phone, password: hashedPassword, flatNo, role });
    console.log("New User Data:", newUser);
    await newUser.save();

    res.json({ msg: 'User Registered Successfully' });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ msg: 'Server Error', error: error.message });
  }
});

// ✅ LOGIN API
router.post('/login', async (req, res) => {
  console.log("Incoming Login Data:", req.body);

  const { phone, password } = req.body;
  if (!phone || !password) {
    return res.status(400).json({ msg: "Phone and Password are required" });
  }

  try {
    const user = await User.findOne({ phone });
    console.log("User from DB:", user);

    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials - User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password Match:", isMatch);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials - Wrong password' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

    res.json({ msg: "Login Successful", token, user });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ msg: 'Server Error', error: error.message });
  }
});

module.exports = router; // ✅ Export router
