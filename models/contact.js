// Simple validation for contact form fields
exports.validate = ({ name, email, message }) => {
  if (!name || !email || !message) {
    return { error: 'Name, email, and message are required fields' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { error: 'Please provide a valid email address' };
  }
  return { error: null };
}; 