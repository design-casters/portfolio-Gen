const nodemailer = require('nodemailer');
require('dotenv').config();

async function testEmailDirect() {
    console.log('=== TESTING EMAIL CONFIGURATION DIRECTLY ===\n');
    
    console.log('Email Configuration:');
    console.log('EMAIL_USER:', process.env.EMAIL_USER);
    console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? 'Set (hidden)' : 'Not set');
    
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
        console.error('❌ Email configuration missing in .env file');
        return;
    }
    
    try {
        // Create transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            },
            tls: {
                rejectUnauthorized: false
            }
        });
        
        console.log('\n1. Testing email connection...');
        await transporter.verify();
        console.log('✅ Email connection successful!');
        
        console.log('\n2. Sending test email...');
        const testEmail = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, // Send to yourself for testing
            subject: '🎉 Portfolio Generator - Email Test',
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="utf-8">
                    <title>Email Test</title>
                    <style>
                        body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px; }
                        .content { background: #f9f9f9; padding: 30px; border-radius: 10px; margin-top: 20px; }
                        .success { color: #28a745; font-size: 24px; }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>🎉 Email Test Successful!</h1>
                        <p>Your Portfolio Generator email system is working perfectly!</p>
                    </div>
                    <div class="content">
                        <h2 class="success">✅ Email Configuration Working!</h2>
                        <p><strong>This confirms that:</strong></p>
                        <ul>
                            <li>✅ Gmail connection is working</li>
                            <li>✅ Email credentials are correct</li>
                            <li>✅ HTML email templates are rendering</li>
                            <li>✅ Portfolio publication emails will work</li>
                        </ul>
                        <p><strong>Next steps:</strong></p>
                        <ol>
                            <li>Go to your Portfolio Generator at http://localhost:3001</li>
                            <li>Build your portfolio</li>
                            <li>Click "🚀 Publish"</li>
                            <li>You'll receive a beautiful publication email!</li>
                        </ol>
                        <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666;">
                            <small>This test email was sent on ${new Date().toLocaleString()}</small>
                        </p>
                    </div>
                </body>
                </html>
            `
        };
        
        const result = await transporter.sendMail(testEmail);
        console.log('✅ Test email sent successfully!');
        console.log('Message ID:', result.messageId);
        console.log('Email sent to:', process.env.EMAIL_USER);
        
        console.log('\n🎉 EMAIL SYSTEM IS WORKING! 🎉');
        console.log('\n✅ CONFIRMED:');
        console.log('   • Gmail connection: WORKING');
        console.log('   • Email credentials: CORRECT');
        console.log('   • HTML templates: RENDERING');
        console.log('   • Email delivery: SUCCESSFUL');
        
        console.log('\n📧 CHECK YOUR EMAIL:');
        console.log('   • Email Address:', process.env.EMAIL_USER);
        console.log('   • Subject: 🎉 Portfolio Generator - Email Test');
        console.log('   • Check inbox and spam folder');
        
        console.log('\n🚀 PORTFOLIO PUBLICATION EMAILS WILL NOW WORK:');
        console.log('   1. Go to http://localhost:3001');
        console.log('   2. Login to your account');
        console.log('   3. Build your portfolio');
        console.log('   4. Click "🚀 Publish"');
        console.log('   5. You\'ll receive a beautiful publication email!');
        
    } catch (error) {
        console.error('❌ Email test failed:');
        console.error('Error:', error.message);
        
        if (error.code === 'EAUTH') {
            console.error('\n🔧 AUTHENTICATION ERROR:');
            console.error('1. Check EMAIL_USER and EMAIL_PASSWORD in .env file');
            console.error('2. For Gmail, use App Password instead of regular password');
            console.error('3. Enable 2-Factor Authentication on Gmail');
            console.error('4. Generate App Password:');
            console.error('   - Go to Google Account settings');
            console.error('   - Security → 2-Step Verification → App passwords');
            console.error('   - Select "Mail" and generate password');
            console.error('   - Use this password in EMAIL_PASSWORD');
        } else if (error.code === 'ECONNECTION') {
            console.error('\n🔧 CONNECTION ERROR:');
            console.error('1. Check internet connection');
            console.error('2. Gmail servers might be temporarily unavailable');
            console.error('3. Try again in a few minutes');
        }
    }
    
    console.log('\n=== EMAIL TEST COMPLETED ===');
}

testEmailDirect();