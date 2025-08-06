const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testJWTAuthentication() {
    console.log('=== TESTING JWT AUTHENTICATION ===\n');
    
    // First, register/login to get a token
    console.log('1. Logging in to get token...');
    try {
        const loginResponse = await axios.post(`${BASE_URL}/user/login`, {
            email: 'testuser@example.com',
            password: 'testpass123'
        });
        
        const token = loginResponse.data.accessToken;
        console.log('✅ Login successful, token received');
        console.log('Token preview:', token.substring(0, 50) + '...');
        
        // Test authenticated route
        console.log('\n2. Testing authenticated portfolio route...');
        const portfolioResponse = await axios.get(`${BASE_URL}/portfolio/my-portfolio`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Authenticated request successful');
        console.log('Response:', portfolioResponse.data);
        
    } catch (error) {
        if (error.response?.status === 404 && error.response?.data?.error === 'Portfolio not found') {
            console.log('✅ Authentication working - no portfolio found (expected for new user)');
        } else {
            console.error('❌ Authentication test failed:');
            console.error('Status:', error.response?.status);
            console.error('Data:', error.response?.data);
            console.error('Message:', error.message);
        }
    }
    
    console.log('\n=== JWT AUTHENTICATION TEST COMPLETED ===');
}

testJWTAuthentication();