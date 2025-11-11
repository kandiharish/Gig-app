const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, phone, account_type } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    console.log('Creating user with hashed password:', hashedPassword.substring(0, 20) + '...');

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      account_type
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        account_type: user.account_type,
        token: generateToken(user._id)
      });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    console.log('========== LOGIN ATTEMPT ==========');
    console.log('Email:', email);
    console.log('Password received:', password);

    // Check user exists
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('❌ User NOT found in database');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('✅ User found:', user.email);
    console.log('Stored hashed password:', user.password.substring(0, 20) + '...');
    console.log('Password starts with $2:', user.password.startsWith('$2'));

    // Check password
    console.log('Comparing passwords...');
    const isMatch = await bcrypt.compare(password, user.password);
    console.log('Password match result:', isMatch);
    
    if (!isMatch) {
      console.log('❌ Password MISMATCH');
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log('✅ LOGIN SUCCESSFUL');
    console.log('===================================');

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      account_type: user.account_type,
      token: generateToken(user._id)
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(400).json({ message: error.message });
  }
});

// Get user profile (Protected)
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(401).json({ message: 'Not authorized' });
  }
});

// Update user location (Protected)
router.put('/update-location', auth, async (req, res) => {
  try {
    const { latitude, longitude, address } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      {
        location: {
          type: 'Point',
          coordinates: [longitude, latitude],
          address: address || ''
        }
      },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
