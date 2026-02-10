const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

// GET Register page
router.get('/register', (req, res) => {
  if (req.cookies.token) {
    return res.redirect('/');
  }
  res.render('register', { 
    error: null, 
    success: null, 
    user: null,
    dataLayerData: { event: 'page_view', page_type: 'register' }
  });
});

// POST Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return res.render('register', {
        error: 'Please fill in all fields',
        success: null,
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'register' }
      });
    }

    if (password !== confirmPassword) {
      return res.render('register', {
        error: 'Passwords do not match',
        success: null,
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'register' }
      });
    }

    if (password.length < 6) {
      return res.render('register', {
        error: 'Password must be at least 6 characters',
        success: null,
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'register' }
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('register', {
        error: 'Email already registered',
        success: null,
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'register' }
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password
    });

    // Generate token
    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });

    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.render('register', {
      error: 'Error creating account. Please try again.',
      success: null,
      user: null,
      dataLayerData: { event: 'page_view', page_type: 'register' }
    });
  }
});

// GET Login page
router.get('/login', (req, res) => {
  if (req.cookies.token) {
    return res.redirect('/');
  }
  res.render('login', { 
    error: null, 
    user: null,
    dataLayerData: { event: 'page_view', page_type: 'login' }
  });
});

// POST Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.render('login', {
        error: 'Please provide email and password',
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'login' }
      });
    }

    // Check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.render('login', {
        error: 'Invalid credentials',
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'login' }
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.render('login', {
        error: 'Invalid credentials',
        user: null,
        dataLayerData: { event: 'page_view', page_type: 'login' }
      });
    }

    // Generate token
    const token = generateToken(user._id);

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000
    });

    res.redirect('/');
  } catch (error) {
    console.error(error);
    res.render('login', {
      error: 'Error logging in. Please try again.',
      user: null,
      dataLayerData: { event: 'page_view', page_type: 'login' }
    });
  }
});

// GET Logout
router.get('/logout', (req, res) => {
  res.clearCookie('token');
  res.redirect('/');
});

module.exports = router;
