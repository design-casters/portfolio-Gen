const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/user';

// Use a unique email for testing
const TEST_EMAIL = `testuser${Date.now()}@example.com`;
const TEST_PASSWORD = 'testpass123';
const TEST_NAME = 'Test User New';

async function testNewUserRegistration() {
    console.log('=== TESTING NEW USER REGISTRATION WITH EMAIL ===\n');
    
    console.log('Testing Registration with email:', TEST_EMAIL);
    try {
        const response = await axios.post(`${BASE_URL}/register`, {
            name: TEST_NAME,
            email: TEST_EMAIL,
            password: TEST_PASSWORD
        });
        console.log('✅ Registration Success:', response.data);
        console.log('✅ Check your email for welcome message!');
        
        // Test password reset for this new user
        console.log('\n--- Testing Password Reset ---');
        const resetResponse = await axios.post(`${BASE_URL}/reset-password`, {
            email: TEST_EMAIL
        });
        console.log('✅ Password Reset Success:', resetResponse.data);
        console.log('✅ Check your email for password reset message!');
        
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
    
    console.log('\n=== TEST COMPLETED ===');
}

testNewUserRegistration();