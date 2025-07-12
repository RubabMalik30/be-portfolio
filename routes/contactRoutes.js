const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

// Health check
router.get('/health', contactController.healthCheck);

// Contact form submission
router.post('/contact', contactController.submitContactForm);

module.exports = router; 