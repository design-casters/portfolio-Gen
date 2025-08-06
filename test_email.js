const { sendWelcomeEmail, sendPasswordResetEmail } = require('./SERVICES/emailService');

async function testEmails() {
    console.log('=== TESTING EMAIL SERVICES ===\n');
    
    // Test welcome email
    console.log('Testing Welcome Email...');
    try {
        const result = await sendWelcomeEmail('testuser@example.com', 'Test User');
        console.log('Welcome Email Result:', result);
    } catch (error) {
        console.error('Welcome Email Error:', error);
    }
    
    console.log('\n---\n');
    
    // Test password reset email
    console.log('Testing Password Reset Email...');
    try {
        const result = await sendPasswordResetEmail('testuser@example.com', 'Test User', 'test-token-123');
        console.log('Password Reset Email Result:', result);
    } catch (error) {
        console.error('Password Reset Email Error:', error);
    }
    
    console.log('\n=== EMAIL TESTS COMPLETED ===');
}

testEmails();