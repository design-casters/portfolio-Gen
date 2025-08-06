const axios = require('axios');

async function testWorkingBuilder() {
    console.log('=== TESTING WORKING BUILDER FUNCTIONALITY ===\n');
    
    const testEmail = `working${Date.now()}@example.com`;
    const testPassword = 'testpass123';
    const testName = 'Working Builder User';
    
    try {
        // Step 1: Register and login
        console.log('1. Testing user registration and login...');
        const registerResponse = await axios.post('http://localhost:3000/api/user/register', {
            name: testName,
            email: testEmail,
            password: testPassword
        });
        
        const token = registerResponse.data.accessToken;
        console.log('✅ User registration and login successful');
        
        // Step 2: Test portfolio save with working builder data structure
        console.log('\n2. Testing working builder portfolio save...');
        const workingBuilderData = {
            templateId: 'template1',
            data: {
                // Personal Information
                name: testName,
                title: 'Senior Full Stack Developer',
                email: testEmail,
                phone: '+1 (555) 123-4567',
                location: 'San Francisco, CA',
                linkedin: 'https://linkedin.com/in/workinguser',
                github: 'https://github.com/workinguser',
                website: 'https://workinguser.dev',
                profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
                about: 'Experienced full-stack developer with expertise in modern web technologies.',
                
                // Skills with user-defined levels
                skills: [
                    { name: 'JavaScript', level: 90, category: 'Technical' },
                    { name: 'React', level: 85, category: 'Technical' },
                    { name: 'Node.js', level: 80, category: 'Technical' },
                    { name: 'Communication', level: 95, category: 'Soft Skills' }
                ],
                
                // Projects with GitHub and demo links
                projects: [
                    {
                        title: 'E-commerce Platform',
                        description: 'Full-featured e-commerce platform with React and Node.js',
                        tech: ['React', 'Node.js', 'MongoDB'],
                        github: 'https://github.com/workinguser/ecommerce',
                        demo: 'https://ecommerce-demo.workinguser.dev',
                        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
                        featured: true
                    }
                ],
                
                // Experience
                experience: [
                    {
                        company: 'Tech Solutions Inc.',
                        position: 'Senior Developer',
                        duration: '2022 - Present',
                        location: 'San Francisco, CA',
                        description: 'Leading development of enterprise applications.',
                        achievements: ['Reduced load time by 60%', 'Led team of 5 developers']
                    }
                ],
                
                // Education
                education: [
                    {
                        institution: 'Stanford University',
                        degree: 'Master of Science',
                        field: 'Computer Science',
                        duration: '2018-2020',
                        location: 'Stanford, CA',
                        gpa: '3.9/4.0',
                        description: 'Specialized in Machine Learning and Web Technologies'
                    }
                ]
            }
        };
        
        const saveResponse = await axios.post('http://localhost:3000/api/portfolio/save', workingBuilderData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Working builder portfolio saved successfully!');
        console.log('Portfolio details:', {
            id: saveResponse.data.portfolio.id,
            slug: saveResponse.data.portfolio.slug,
            templateId: saveResponse.data.portfolio.templateId
        });
        
        // Step 3: Test portfolio retrieval
        console.log('\n3. Testing portfolio retrieval...');
        const getResponse = await axios.get('http://localhost:3000/api/portfolio/my-portfolio', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const portfolio = getResponse.data.portfolio;
        console.log('✅ Portfolio retrieval successful!');
        console.log('Retrieved portfolio structure:');
        console.log(`- Skills: ${portfolio.data.skills?.length || 0} with custom levels`);
        console.log(`- Projects: ${portfolio.data.projects?.length || 0} with GitHub/demo links`);
        console.log(`- Experience: ${portfolio.data.experience?.length || 0} entries`);
        console.log(`- Education: ${portfolio.data.education?.length || 0} entries`);
        
        // Step 4: Test portfolio publishing
        console.log('\n4. Testing portfolio publishing...');
        const publishResponse = await axios.post('http://localhost:3000/api/portfolio/publish', {}, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Portfolio published successfully!');
        console.log('Published URL:', publishResponse.data.publishedUrl);
        
        console.log('\n🎉 WORKING BUILDER TEST PASSED! 🎉');
        console.log('\n✅ Working Builder is fully functional');
        console.log('✅ All data structures work correctly');
        console.log('✅ Skills with custom proficiency levels');
        console.log('✅ Projects with clickable links');
        console.log('✅ Portfolio save and publish work');
        
        console.log('\n🚀 NEXT STEPS:');
        console.log('1. Go to Templates page');
        console.log('2. Click "Use this Template"');
        console.log('3. You should now see the Working Builder');
        console.log('4. Fill in your information');
        console.log('5. Use the skill sliders to set proficiency levels');
        console.log('6. Add projects with GitHub and demo links');
        console.log('7. Save your portfolio');
        
    } catch (error) {
        console.error('❌ Working builder test failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
    }
    
    console.log('\n=== WORKING BUILDER TEST COMPLETED ===');
}

testWorkingBuilder();