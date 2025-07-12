# Contact Form API

A REST API built with Express.js (MVC structure) that handles contact form submissions and sends emails using Gmail SMTP. Perfect for websites that need a contact form backend.

## Folder Structure (MVC)

```
contact-form/
├── controllers/
│   └── contactController.js
├── models/
│   └── contact.js
├── routes/
│   └── contactRoutes.js
├── services/
│   └── contactService.js
├── index.js
├── ...
```

- **controllers/**: Request/response logic (no business logic)
- **models/**: Data validation/schema (no DB in this case)
- **routes/**: Route definitions, connect endpoints to controllers
- **services/**: Business logic (email sending, etc.)
- **index.js**: App setup, middleware, and route registration

## How to Add Features

- Add new endpoints in `routes/`
- Add new controller methods in `controllers/`
- Add/extend validation in `models/`
- Add business logic in `services/`

## Features

- ✅ **Express.js REST API** - Fast and reliable
- ✅ **Gmail SMTP Integration** - Using Nodemailer for email delivery
- ✅ **Vercel Deployment Ready** - Easy deployment to Vercel
- ✅ **Security Features** - CORS, Helmet, Rate Limiting
- ✅ **Input Validation** - Email and required field validation
- ✅ **Beautiful Email Templates** - HTML and text email formats
- ✅ **Error Handling** - Comprehensive error management

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Copy the example environment file and update with your credentials:

```bash
cp env.example .env
```

Update the `.env` file with your email credentials:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=your-email@gmail.com
EMAIL_TO=your-email@gmail.com
PORT=3000
NODE_ENV=development
ALLOWED_ORIGINS=http://localhost:3000,https://your-frontend-domain.com
```

### 3. Gmail App Password Setup

1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Generate an App Password for "Mail"
4. Use this password in your `.env` file

### 4. Run Locally

```bash
# Development mode
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`

## API Endpoints

### Health Check

```
GET /api/health
```

**Response:**

```json
{
  "status": "OK",
  "message": "Contact Form API is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### Contact Form Submission

```
POST /api/contact
```

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "General Inquiry",
  "message": "Hello, I would like to know more about your services."
}
```

**Required Fields:** `name`, `email`, `message`

**Response (Success):**

```json
{
  "success": true,
  "message": "Contact form submitted successfully! We will get back to you soon.",
  "messageId": "message-id-here"
}
```

**Response (Error):**

```json
{
  "success": false,
  "message": "Name, email, and message are required fields"
}
```

## Frontend Integration

### JavaScript Example

```javascript
const submitContactForm = async (formData) => {
  try {
    const response = await fetch(
      "https://your-api-domain.vercel.app/api/contact",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      }
    );

    const result = await response.json();

    if (result.success) {
      alert("Message sent successfully!");
    } else {
      alert("Error: " + result.message);
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Failed to send message. Please try again.");
  }
};

// Usage
submitContactForm({
  name: "John Doe",
  email: "john@example.com",
  phone: "+1234567890",
  subject: "Inquiry",
  message: "Hello, I need help with...",
});
```

### React Example

```jsx
import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "https://your-api-domain.vercel.app/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (result.success) {
        alert("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name *"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <input
        type="email"
        placeholder="Email *"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
      />
      <input
        type="tel"
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
      <input
        type="text"
        placeholder="Subject"
        value={formData.subject}
        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
      />
      <textarea
        placeholder="Message *"
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
};
```

## Deployment to Vercel

### 1. Install Vercel CLI

```bash
npm i -g vercel
```

### 2. Deploy

```bash
vercel
```

### 3. Set Environment Variables

In your Vercel dashboard, go to your project settings and add these environment variables:

- `EMAIL_USER`
- `EMAIL_PASS`
- `EMAIL_FROM`
- `EMAIL_TO`
- `ALLOWED_ORIGINS`

### 4. Update CORS

Update the `ALLOWED_ORIGINS` in Vercel to include your frontend domain.

## Security Features

- **CORS Protection** - Configured to allow specific origins
- **Rate Limiting** - 10 requests per 15 minutes per IP
- **Helmet** - Security headers
- **Input Validation** - Email format and required field validation
- **Error Handling** - Proper error responses without exposing sensitive data

## Email Template

The API sends beautifully formatted HTML emails with:

- Contact details (name, email, phone, subject)
- Message content
- Submission timestamp
- IP address for security

## Troubleshooting

### Common Issues

1. **Email not sending**: Check your Gmail app password and 2FA settings
2. **CORS errors**: Update `ALLOWED_ORIGINS` in your environment variables
3. **Rate limiting**: The API limits to 10 requests per 15 minutes per IP

### Gmail Setup Issues

If you're having trouble with Gmail:

1. Make sure 2-Factor Authentication is enabled
2. Generate a new App Password specifically for this application
3. Use the App Password (not your regular password) in the `.env` file

## License

MIT License - feel free to use this in your projects!
