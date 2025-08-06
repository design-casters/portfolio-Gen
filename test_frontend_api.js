const axios = require('axios');

// Test the exact same API calls that the frontend makes
async function testFrontendAPICalls() {
    console.log('=== TESTING FRONTEND API CALLS ===\n');
    
    // Test 1: Registration (same as frontend)
    console.log('Test 1: Registration API call...');
    try {
        const response = await axios.post('http://localhost:3000/api/user/register', {
            name: 'Frontend Test User',
            email: `frontendtest${Date.now()}@example.com`,
            password: 'testpass123'
        }, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 10000 // 10 second timeout
        });
        
        console.log('✅ Registration successful via frontend proxy');
        console.log('Response:', response.data);
        
        // Test 2: Login with the same user
        console.log('\nTest 2: Login API call...');
        const loginResponse = await axios.post('http://localhost:3000/api/user/login', {
            email: response.data.user.email,
            password: 'testpass123'
        }, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 10000
        });
        
        console.log('✅ Login successful via frontend proxy');
        console.log('User:', loginResponse.data.user);
        
        // Test 3: Password reset
        console.log('\nTest 3: Password reset API call...');
        const resetResponse = await axios.post('http://localhost:3000/api/user/reset-password', {
            email: response.data.user.email
        }, {
            headers: {
                'Content-Type': 'application/json'
            },
            timeout: 10000
        });
        
        console.log('✅ Password reset successful via frontend proxy');
        console.log('Response:', resetResponse.data);
        
    } catch (error) {
        console.error('❌ API call failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
        console.error('Code:', error.code);
        
        if (error.code === 'ECONNREFUSED') {
            console.error('🔌 Connection refused - frontend server might not be running');
        } else if (error.code === 'ETIMEDOUT') {
            console.error('⏰ Request timed out - server might be slow or unresponsive');
        } else if (error.message.includes('Network Error')) {
            console.error('🌐 Network error - check if both servers are running');
        }
    }
    
    console.log('\n=== FRONTEND API TEST COMPLETED ===');
}

testFrontendAPICalls();