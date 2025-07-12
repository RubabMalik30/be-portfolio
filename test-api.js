const fetch = require('node-fetch');

// Test the API endpoints
async function testAPI() {
  const baseURL = 'http://localhost:3000';
  
  console.log('🧪 Testing Contact Form API...\n');
  
  // Test health endpoint
  try {
    console.log('1. Testing health endpoint...');
    const healthResponse = await fetch(`${baseURL}/api/health`);
    const healthData = await healthResponse.json();
    console.log('✅ Health check:', healthData);
  } catch (error) {
    console.log('❌ Health check failed:', error.message);
  }
  
  // Test contact endpoint with valid data
  try {
    console.log('\n2. Testing contact endpoint with valid data...');
    const contactResponse = await fetch(`${baseURL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'test@example.com',
        phone: '+1234567890',
        subject: 'Test Message',
        message: 'This is a test message from the API test script.'
      })
    });
    
    const contactData = await contactResponse.json();
    console.log('✅ Contact form response:', contactData);
  } catch (error) {
    console.log('❌ Contact form test failed:', error.message);
  }
  
  // Test contact endpoint with invalid data
  try {
    console.log('\n3. Testing contact endpoint with invalid data...');
    const invalidResponse = await fetch(`${baseURL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: 'Test User',
        // Missing email and message
      })
    });
    
    const invalidData = await invalidResponse.json();
    console.log('✅ Invalid data response:', invalidData);
  } catch (error) {
    console.log('❌ Invalid data test failed:', error.message);
  }
  
  console.log('\n🎉 API testing completed!');
}

// Run the test
testAPI(); 