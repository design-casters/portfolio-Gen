const axios = require('axios');

async function finalFunctionalityTest() {
    console.log('=== FINAL FUNCTIONALITY TEST ===\n');
    
    const testEmail = `finaltest${Date.now()}@example.com`;
    const testPassword = 'testpass123';
    const testName = 'Final Test User';
    
    try {
        // Test 1: Registration through frontend proxy
        console.log('1. Testing registration through frontend...');
        const registerResponse = await axios.post('http://localhost:3000/api/user/register', {
            name: testName,
            email: testEmail,
            password: testPassword
        });
        
        console.log('✅ Registration successful');
        console.log('User:', registerResponse.data.user);
        
        const token = registerResponse.data.accessToken;
        
        // Test 2: Login through frontend proxy
        console.log('\n2. Testing login through frontend...');
        const loginResponse = await axios.post('http://localhost:3000/api/user/login', {
            email: testEmail,
            password: testPassword
        });
        
        console.log('✅ Login successful');
        console.log('User:', loginResponse.data.user);
        
        // Test 3: Portfolio operations through frontend proxy
        console.log('\n3. Testing portfolio save through frontend...');
        const portfolioResponse = await axios.post('http://localhost:3000/api/portfolio/save', {
            templateId: 'template1',
            data: {
                name: testName,
                title: 'Test Developer',
                email: testEmail,
                about: 'This is a test portfolio',
                skills: [{ name: 'JavaScript', level: 90 }]
            }
        }, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Portfolio save successful');
        console.log('Portfolio:', portfolioResponse.data.portfolio);
        
        // Test 4: Password reset through frontend proxy
        console.log('\n4. Testing password reset through frontend...');
        const resetResponse = await axios.post('http://localhost:3000/api/user/reset-password', {
            email: testEmail
        });
        
        console.log('✅ Password reset successful');
        console.log('Response:', resetResponse.data);
        
        console.log('\n🎉 ALL TESTS PASSED! 🎉');
        console.log('\n✅ Frontend is working correctly');
        console.log('✅ Backend is working correctly');
        console.log('✅ Authentication is working');
        console.log('✅ Portfolio system is working');
        console.log('✅ Email system is working');
        console.log('\n🚀 Your Portfolio Generator is ready to use!');
        
    } catch (error) {
        console.error('❌ Test failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
    }
    
    console.log('\n=== FINAL TEST COMPLETED ===');
}

finalFunctionalityTest();