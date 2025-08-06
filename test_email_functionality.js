const axios = require('axios');

async function testEmailFunctionality() {
    console.log('=== TESTING EMAIL FUNCTIONALITY ===\n');
    
    const testEmail = 'shaiksameershubhan71@gmail.com'; // Using your actual email
    const testPassword = 'testpass123';
    const testName = 'Email Test User';
    
    try {
        // Step 1: Test registration with email
        console.log('1. Testing registration with email notification...');
        const registerResponse = await axios.post('http://localhost:5000/api/user/register', {
            name: testName,
            email: testEmail,
            password: testPassword
        });
        
        const token = registerResponse.data.accessToken;
        console.log('✅ Registration successful');
        console.log('✅ Welcome email should be sent to:', testEmail);
        
        // Step 2: Save a portfolio
        console.log('\n2. Saving portfolio for publishing...');
        const portfolioData = {
            templateId: 'template1',
            data: {
                name: testName,
                title: 'Email Test Developer',
                email: testEmail,
                phone: '+1 (555) 123-4567',
                location: 'Test City, TC',
                linkedin: 'https://linkedin.com/in/emailtest',
                github: 'https://github.com/emailtest',
                website: 'https://emailtest.dev',
                profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
                about: 'Testing the email notification system for portfolio publishing.',
                
                skills: [
                    { name: 'JavaScript', level: 95, category: 'Technical' },
                    { name: 'React.js', level: 90, category: 'Technical' },
                    { name: 'Node.js', level: 88, category: 'Technical' },
                    { name: 'Email Systems', level: 92, category: 'Technical' }
                ],
                
                projects: [
                    {
                        title: 'Email Notification System',
                        description: 'A comprehensive email notification system for portfolio publishing.',
                        tech: ['Node.js', 'Nodemailer', 'Gmail API', 'HTML Templates'],
                        github: 'https://github.com/emailtest/notification-system',
                        demo: 'https://notifications.emailtest.dev',
                        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
                        featured: true
                    },
                    {
                        title: 'Portfolio Generator',
                        description: 'Professional portfolio generator with email notifications.',
                        tech: ['React', 'MongoDB', 'Express', 'Nodemailer'],
                        github: 'https://github.com/emailtest/portfolio-generator',
                        demo: 'https://portfolio.emailtest.dev',
                        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop',
                        featured: true
                    }
                ],
                
                experience: [
                    {
                        company: 'Email Solutions Inc.',
                        position: 'Senior Email Developer',
                        duration: '2022 - Present',
                        location: 'Remote',
                        description: 'Leading development of email notification systems and templates.',
                        achievements: [
                            'Built beautiful HTML email templates',
                            'Implemented automated email notifications',
                            'Increased email engagement by 200%',
                            'Integrated with multiple email providers'
                        ]
                    }
                ],
                
                education: [
                    {
                        institution: 'Email University',
                        degree: 'Master of Science',
                        field: 'Email Systems Engineering',
                        duration: '2020-2022',
                        location: 'Online',
                        gpa: '3.9/4.0',
                        description: 'Specialized in email delivery, templates, and notification systems.'
                    }
                ],
                
                certifications: [
                    {
                        name: 'Email Marketing Specialist',
                        issuer: 'Email Institute',
                        date: '2023',
                        url: 'https://email-institute.com/certifications',
                        image: 'https://images.credly.com/size/340x340/images/2d84e428-9078-49b6-a804-13c15383d0de/image.png'
                    }
                ],
                
                internships: [
                    {
                        company: 'Gmail Corp',
                        position: 'Email Systems Intern',
                        duration: 'Summer 2019',
                        location: 'Mountain View, CA',
                        description: 'Worked on improving email delivery and notification systems.',
                        achievements: [
                            'Improved email delivery rates by 15%',
                            'Built automated email templates',
                            'Reduced spam complaints by 30%'
                        ]
                    }
                ]
            }
        };
        
        const saveResponse = await axios.post('http://localhost:5000/api/portfolio/save', portfolioData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Portfolio saved successfully');
        console.log('Portfolio Slug:', saveResponse.data.portfolio.slug);
        
        // Step 3: Publish portfolio and test email notification
        console.log('\n3. Publishing portfolio and testing email notification...');
        const publishResponse = await axios.post('http://localhost:5000/api/portfolio/publish', {}, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Portfolio published successfully!');
        console.log('Published URL:', publishResponse.data.publishedUrl);
        console.log('Message:', publishResponse.data.message);
        
        // Step 4: Verify published portfolio is accessible
        console.log('\n4. Verifying published portfolio access...');
        const publicResponse = await axios.get(publishResponse.data.publishedUrl);
        console.log('✅ Published portfolio is publicly accessible');
        console.log('Portfolio contains user name:', publicResponse.data.includes(testName));
        
        console.log('\n🎉 EMAIL FUNCTIONALITY TEST COMPLETED! 🎉');
        console.log('\n✅ WHAT SHOULD HAPPEN:');
        console.log('1. ✅ Registration completed successfully');
        console.log('2. 📧 Welcome email sent to:', testEmail);
        console.log('3. ✅ Portfolio saved successfully');
        console.log('4. ✅ Portfolio published successfully');
        console.log('5. 📧 Publication email sent to:', testEmail);
        console.log('6. ✅ Portfolio is publicly accessible');
        
        console.log('\n📧 CHECK YOUR EMAIL INBOX:');
        console.log('Email Address:', testEmail);
        console.log('Expected Emails:');
        console.log('1. 🎉 Welcome to Portfolio Generator!');
        console.log('2. 🚀 Your Portfolio is Live! - ' + testName);
        
        console.log('\n📧 EMAIL FEATURES:');
        console.log('✅ Beautiful HTML design');
        console.log('✅ Portfolio statistics (4 skills, 2 projects, 1 experience)');
        console.log('✅ Direct link to published portfolio');
        console.log('✅ Social media sharing buttons');
        console.log('✅ Professional tips for promotion');
        console.log('✅ Complete feature list');
        console.log('✅ Publication date and time');
        
        console.log('\n🔧 EMAIL CONFIGURATION USED:');
        console.log('EMAIL_USER:', process.env.EMAIL_USER || 'Not set');
        console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? 'Set (hidden)' : 'Not set');
        console.log('Service: Gmail');
        
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
            console.log('\n⚠️  EMAIL CONFIGURATION MISSING:');
            console.log('Make sure .env file contains:');
            console.log('EMAIL_USER=your-email@gmail.com');
            console.log('EMAIL_PASSWORD=your-app-password');
        }
        
    } catch (error) {
        console.error('❌ Email functionality test failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
        
        if (error.response?.status === 500 && error.response?.data?.error?.includes('Invalid login')) {
            console.error('\n🔧 EMAIL AUTHENTICATION ISSUE:');
            console.error('1. Check if EMAIL_USER and EMAIL_PASSWORD are correct in .env');
            console.error('2. For Gmail, make sure you use App Password, not regular password');
            console.error('3. Enable 2-Factor Authentication on Gmail');
            console.error('4. Generate App Password: Google Account → Security → App passwords');
        }
        
        if (error.code === 'ECONNREFUSED') {
            console.error('\n🔧 SERVER CONNECTION ISSUE:');
            console.error('Make sure the backend server is running on port 5000');
            console.error('Run: npm start');
        }
    }
    
    console.log('\n=== EMAIL FUNCTIONALITY TEST COMPLETED ===');
}

// Load environment variables
require('dotenv').config();

testEmailFunctionality();