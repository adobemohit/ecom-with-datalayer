const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');

// GET About page
router.get('/about', isAuthenticated, async (req, res) => {
  try {
    res.render('about', {
      user: req.user,
      dataLayerData: { event: 'page_view', page_type: 'about' }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// GET Contact page
router.get('/contact', isAuthenticated, async (req, res) => {
  try {
    res.render('contact', {
      user: req.user,
      success: null,
      error: null,
      dataLayerData: { event: 'page_view', page_type: 'contact' }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send('Server Error');
  }
});

// POST Contact form
router.post('/contact', isAuthenticated, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.render('contact', {
        user: req.user,
        success: null,
        error: 'Please fill in all fields',
        dataLayerData: { event: 'page_view', page_type: 'contact' }
      });
    }

    // In a real app, send email or save to database
    console.log('Contact form submission:', { name, email, subject, message });

    res.render('contact', {
      user: req.user,
      success: 'Thank you for contacting us! We\'ll get back to you soon.',
      error: null,
      dataLayerData: { 
        event: 'form_submit', 
        page_type: 'contact',
        form_type: 'contact_form'
      }
    });
  } catch (error) {
    console.error(error);
    res.render('contact', {
      user: req.user,
      success: null,
      error: 'Error sending message. Please try again.',
      dataLayerData: { event: 'page_view', page_type: 'contact' }
    });
  }
});

module.exports = router;
