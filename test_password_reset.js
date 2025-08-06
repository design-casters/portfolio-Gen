const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/user';

async function testPasswordResetFlow() {
    console.log('=== TESTING COMPLETE PASSWORD RESET FLOW ===\n');
    
    const testEmail = 'testuser@example.com';
    
    // Step 1: Request password reset
    console.log('Step 1: Requesting password reset...');
    try {
        const resetResponse = await axios.post(`${BASE_URL}/reset-password`, {
            email: testEmail
        });
        
        console.log('✅ Password reset request successful:', resetResponse.data);
        
        // If the response includes a reset token (for testing), use it
        if (resetResponse.data.resetToken) {
            const resetToken = resetResponse.data.resetToken;
            console.log('Reset token for testing:', resetToken);
            
            // Step 2: Test the new password endpoint
            console.log('\nStep 2: Testing new password with token...');
            const newPasswordResponse = await axios.post(`${BASE_URL}/new-password`, {
                token: resetToken,
                password: 'newpassword123'
            });
            
            console.log('✅ Password update successful:', newPasswordResponse.data);
            
            // Step 3: Test login with new password
            console.log('\nStep 3: Testing login with new password...');
            const loginResponse = await axios.post(`${BASE_URL}/login`, {
                email: testEmail,
                password: 'newpassword123'
            });
            
            console.log('✅ Login with new password successful!');
            console.log('User:', loginResponse.data.user);
            
            // Step 4: Reset password back to original for future tests
            console.log('\nStep 4: Resetting password back to original...');
            const resetBackResponse = await axios.post(`${BASE_URL}/reset-password`, {
                email: testEmail
            });
            
            if (resetBackResponse.data.resetToken) {
                await axios.post(`${BASE_URL}/new-password`, {
                    token: resetBackResponse.data.resetToken,
                    password: 'testpass123'
                });
                console.log('✅ Password reset back to original');
            }
        }
        
    } catch (error) {
        console.error('❌ Error in password reset flow:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
    }
    
    console.log('\n=== PASSWORD RESET FLOW TEST COMPLETED ===');
}

testPasswordResetFlow();