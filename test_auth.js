const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/user';

// Use a consistent test email for all operations
const TEST_EMAIL = 'testuser@example.com';
const TEST_PASSWORD = 'testpass123';
const TEST_NAME = 'Test User';

async function testRegistration() {
    try {
        console.log('Testing Registration...');
        const response = await axios.post(`${BASE_URL}/register`, {
            name: TEST_NAME,
            email: TEST_EMAIL,
            password: TEST_PASSWORD
        });
        console.log('Registration Success:', response.data);
        return response.data;
    } catch (error) {
        console.log('Registration Error Details:');
        console.log('- Status:', error.response?.status);
        console.log('- Data:', error.response?.data);
        console.log('- Message:', error.message);
        console.log('- Code:', error.code);
        return null;
    }
}

async function testLogin() {
    try {
        console.log('Testing Login...');
        const response = await axios.post(`${BASE_URL}/login`, {
            email: TEST_EMAIL,
            password: TEST_PASSWORD
        });
        console.log('Login Success:', response.data);
        return response.data;
    } catch (error) {
        console.log('Login Error Details:');
        console.log('- Status:', error.response?.status);
        console.log('- Data:', error.response?.data);
        console.log('- Message:', error.message);
        console.log('- Code:', error.code);
        return null;
    }
}

async function testPasswordReset() {
    try {
        console.log('Testing Password Reset...');
        const response = await axios.post(`${BASE_URL}/reset-password`, {
            email: TEST_EMAIL
        });
        console.log('Password Reset Success:', response.data);
        return response.data;
    } catch (error) {
        console.log('Password Reset Error Details:');
        console.log('- Status:', error.response?.status);
        console.log('- Data:', error.response?.data);
        console.log('- Message:', error.message);
        console.log('- Code:', error.code);
        return null;
    }
}

async function runTests() {
    console.log('=== TESTING AUTHENTICATION ENDPOINTS ===\n');
    
    // Test registration
    const regResult = await testRegistration();
    console.log('\n---\n');
    
    // Test login
    const loginResult = await testLogin();
    console.log('\n---\n');
    
    // Test password reset
    const resetResult = await testPasswordReset();
    
    console.log('\n=== TESTS COMPLETED ===');
}

runTests();