const nodemailer = require('nodemailer');
const Contact = require('../models/contact');

exports.handleContactForm = async ({ name, email, phone, subject, message, ip }) => {
  // Validate input using the model
  const { error } = Contact.validate({ name, email, message });
  if (error) {
    throw { status: 400, message: error };
  }

  // Create transporter
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });

  // Email content
  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO,
    subject: `New Contact Form Submission: ${subject || 'Contact Request'}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
          New Contact Form Submission
        </h2>
        <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <h3 style="color: #007bff; margin-top: 0;">Contact Details:</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
          ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ''}
          <div style="margin-top: 20px;">
            <strong>Message:</strong>
            <div style="background-color: white; padding: 15px; border-radius: 5px; margin-top: 10px; border-left: 4px solid #007bff;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
        </div>
        <div style="background-color: #e9ecef; padding: 10px; border-radius: 5px; font-size: 12px; color: #6c757d;">
          <p><strong>Submission Time:</strong> ${new Date().toLocaleString()}</p>
          <p><strong>IP Address:</strong> ${ip}</p>
        </div>
      </div>
    `,
    text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
${phone ? `Phone: ${phone}` : ''}
${subject ? `Subject: ${subject}` : ''}

Message:
${message}

Submission Time: ${new Date().toLocaleString()}
IP Address: ${ip}
    `
  };

  // Send email
  const info = await transporter.sendMail(mailOptions);
  return {
    success: true,
    message: 'Contact form submitted successfully! We will get back to you soon.',
    messageId: info.messageId
  };
}; 