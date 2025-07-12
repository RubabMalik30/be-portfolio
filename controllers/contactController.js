const contactService = require('../services/contactService');

exports.healthCheck = (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Contact Form API is running',
    timestamp: new Date().toISOString()
  });
};

exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    const result = await contactService.handleContactForm({ name, email, phone, subject, message, ip: req.ip || req.connection.remoteAddress });
    res.status(200).json(result);
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message || 'Failed to send email. Please try again later.',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
}; 