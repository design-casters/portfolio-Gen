const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testCompleteFlow() {
    console.log('=== TESTING COMPLETE APPLICATION FLOW ===\n');
    
    // Use a unique email for this test
    const testEmail = `flowtest${Date.now()}@example.com`;
    const testPassword = 'testpass123';
    const testName = 'Flow Test User';
    
    try {
        // Step 1: Register new user
        console.log('Step 1: Registering new user...');
        const registerResponse = await axios.post(`${BASE_URL}/user/register`, {
            name: testName,
            email: testEmail,
            password: testPassword
        });
        
        console.log('✅ Registration successful');
        console.log('User:', registerResponse.data.user);
        console.log('✅ Welcome email should be sent to:', testEmail);
        
        const token = registerResponse.data.accessToken;
        
        // Step 2: Test authenticated portfolio save
        console.log('\nStep 2: Testing portfolio save...');
        const portfolioData = {
            templateId: 'template1',
            data: {
                name: testName,
                title: 'Software Developer',
                email: testEmail,
                phone: '+1234567890',
                about: 'This is a test portfolio',
                skills: [
                    { name: 'JavaScript', level: 90 },
                    { name: 'React', level: 85 },
                    { name: 'Node.js', level: 80 }
                ],
                projects: [
                    {
                        title: 'Test Project',
                        description: 'A test project',
                        technologies: ['React', 'Node.js'],
                        link: 'https://example.com'
                    }
                ]
            }
        };
        
        const saveResponse = await axios.post(`${BASE_URL}/portfolio/save`, portfolioData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Portfolio save successful');
        console.log('Portfolio ID:', saveResponse.data.portfolio.id);
        console.log('Portfolio Slug:', saveResponse.data.portfolio.slug);
        
        // Step 3: Test portfolio publish
        console.log('\nStep 3: Testing portfolio publish...');
        const publishResponse = await axios.post(`${BASE_URL}/portfolio/publish`, {}, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Portfolio publish successful');
        console.log('Published URL:', publishResponse.data.publishedUrl);
        
        // Step 4: Test password reset
        console.log('\nStep 4: Testing password reset...');
        const resetResponse = await axios.post(`${BASE_URL}/user/reset-password`, {
            email: testEmail
        });
        
        console.log('✅ Password reset request successful');
        console.log('✅ Password reset email should be sent to:', testEmail);
        
        // Step 5: Test getting user's portfolio
        console.log('\nStep 5: Testing get user portfolio...');
        const getPortfolioResponse = await axios.get(`${BASE_URL}/portfolio/my-portfolio`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Get portfolio successful');
        console.log('Portfolio data retrieved:', {
            id: getPortfolioResponse.data.portfolio.id,
            slug: getPortfolioResponse.data.portfolio.slug,
            isPublished: getPortfolioResponse.data.portfolio.isPublished
        });
        
        console.log('\n🎉 ALL TESTS PASSED! 🎉');
        console.log('\n📧 Check the following email address for welcome and password reset emails:');
        console.log('   ', testEmail);
        
    } catch (error) {
        console.error('❌ Test failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
        
        if (error.response?.status === 401) {
            console.error('🔑 Authentication issue - JWT token might be invalid or expired');
        }
    }
    
    console.log('\n=== COMPLETE FLOW TEST FINISHED ===');
}

testCompleteFlow();