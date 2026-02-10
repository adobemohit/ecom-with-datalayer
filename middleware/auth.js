const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - require authentication
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in cookies
    if (req.cookies.token) {
      token = req.cookies.token;
    }

    // Make sure token exists
    if (!token) {
      req.flash = { error: 'Please login to access this page' };
      return res.redirect('/login');
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id);
      next();
    } catch (error) {
      req.flash = { error: 'Invalid token, please login again' };
      res.clearCookie('token');
      return res.redirect('/login');
    }
  } catch (error) {
    console.error(error);
    res.redirect('/login');
  }
};

// Check if user is logged in (optional - doesn't redirect)
exports.isAuthenticated = async (req, res, next) => {
  try {
    let token;

    if (req.cookies.token) {
      token = req.cookies.token;
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
      } catch (error) {
        req.user = null;
      }
    }

    next();
  } catch (error) {
    next();
  }
};

// Admin only routes
exports.adminOnly = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.redirect('/login');
    }

    if (!req.user.isAdmin) {
      return res.status(403).send('Access denied. Admin only.');
    }

    next();
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
};

// Generate JWT Token
exports.generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};
