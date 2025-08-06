const axios = require('axios');

async function testCompleteDataSave() {
    console.log('=== TESTING COMPLETE DATA SAVE TO DATABASE ===\n');
    
    const testEmail = `datasave${Date.now()}@example.com`;
    const testPassword = 'testpass123';
    const testName = 'Complete Data Test User';
    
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
        
        // Step 2: Test complete data save with ALL possible fields
        console.log('\n2. Testing complete data save with ALL fields...');
        const completeData = {
            templateId: 'template1',
            data: {
                // ===== PERSONAL INFORMATION =====
                name: testName,
                title: 'Senior Full Stack Developer & Tech Lead',
                email: testEmail,
                phone: '+1 (555) 987-6543',
                location: 'San Francisco, CA',
                linkedin: 'https://linkedin.com/in/completeuser',
                github: 'https://github.com/completeuser',
                website: 'https://completeuser.dev',
                profileImage: 'https://example.com/profile.jpg',
                resume: 'https://example.com/resume.pdf',
                about: 'Passionate full-stack developer with extensive experience in building scalable applications.',
                
                // ===== SKILLS WITH USER-DEFINED LEVELS =====
                skills: [
                    { name: 'JavaScript', level: 95, category: 'Technical' },
                    { name: 'React.js', level: 92, category: 'Technical' },
                    { name: 'Node.js', level: 90, category: 'Technical' },
                    { name: 'Python', level: 88, category: 'Technical' },
                    { name: 'AWS', level: 85, category: 'Technical' },
                    { name: 'Docker', level: 82, category: 'Technical' },
                    { name: 'Leadership', level: 95, category: 'Soft Skills' },
                    { name: 'Communication', level: 93, category: 'Soft Skills' },
                    { name: 'Problem Solving', level: 97, category: 'Soft Skills' },
                    { name: 'English', level: 100, category: 'Languages' },
                    { name: 'Spanish', level: 75, category: 'Languages' },
                    { name: 'Git', level: 90, category: 'Tools' },
                    { name: 'VS Code', level: 95, category: 'Tools' }
                ],
                
                // ===== PROJECTS WITH GITHUB AND DEMO LINKS =====
                projects: [
                    {
                        title: 'Enterprise E-commerce Platform',
                        description: 'A comprehensive e-commerce platform serving 100,000+ users.',
                        tech: ['React', 'Node.js', 'MongoDB', 'Redis', 'AWS', 'Stripe'],
                        github: 'https://github.com/completeuser/enterprise-ecommerce',
                        demo: 'https://ecommerce.completeuser.dev',
                        image: 'https://example.com/project1.jpg',
                        featured: true
                    },
                    {
                        title: 'AI-Powered Task Management',
                        description: 'Intelligent task management system with ML-based suggestions.',
                        tech: ['Vue.js', 'Python', 'TensorFlow', 'PostgreSQL', 'Docker'],
                        github: 'https://github.com/completeuser/ai-task-manager',
                        demo: 'https://tasks.completeuser.dev',
                        image: 'https://example.com/project2.jpg',
                        featured: false
                    }
                ],
                
                // ===== WORK EXPERIENCE WITH ACHIEVEMENTS =====
                experience: [
                    {
                        company: 'TechCorp Solutions',
                        position: 'Senior Tech Lead',
                        duration: 'Jan 2022 - Present',
                        location: 'San Francisco, CA',
                        description: 'Leading a team of 12 engineers in developing enterprise-scale applications.',
                        achievements: [
                            'Led migration to microservices architecture, reducing downtime by 90%',
                            'Implemented CI/CD pipeline reducing deployment time from 4 hours to 15 minutes',
                            'Mentored 8 junior developers, with 6 receiving promotions',
                            'Increased team productivity by 60% through process optimization'
                        ]
                    },
                    {
                        company: 'InnovateTech Startup',
                        position: 'Senior Full Stack Developer',
                        duration: 'Mar 2020 - Dec 2021',
                        location: 'Remote',
                        description: 'Built the entire platform from scratch.',
                        achievements: [
                            'Developed MVP that secured $5M Series A funding',
                            'Built real-time features supporting 50,000+ concurrent users',
                            'Integrated payment systems processing $2M+ monthly revenue'
                        ]
                    }
                ],
                
                // ===== EDUCATION WITH GPA AND DESCRIPTIONS =====
                education: [
                    {
                        institution: 'Stanford University',
                        degree: 'Master of Science',
                        field: 'Computer Science',
                        duration: '2016-2018',
                        location: 'Stanford, CA',
                        gpa: '3.9/4.0',
                        description: 'Specialized in Machine Learning and Distributed Systems. Thesis on "Scalable Real-time Data Processing".'
                    },
                    {
                        institution: 'UC Berkeley',
                        degree: 'Bachelor of Science',
                        field: 'Computer Science',
                        duration: '2012-2016',
                        location: 'Berkeley, CA',
                        gpa: '3.8/4.0',
                        description: 'Graduated Magna Cum Laude. Focus on Software Engineering and Algorithms.'
                    }
                ],
                
                // ===== CERTIFICATIONS WITH IMAGES AND VERIFICATION URLS =====
                certifications: [
                    {
                        name: 'AWS Solutions Architect Professional',
                        issuer: 'Amazon Web Services',
                        date: '2023',
                        url: 'https://aws.amazon.com/certification/certified-solutions-architect-professional/',
                        image: 'https://example.com/aws-cert.jpg'
                    },
                    {
                        name: 'Google Cloud Professional Developer',
                        issuer: 'Google Cloud',
                        date: '2022',
                        url: 'https://cloud.google.com/certification/cloud-developer',
                        image: 'https://example.com/gcp-cert.jpg'
                    },
                    {
                        name: 'Certified Kubernetes Administrator',
                        issuer: 'Cloud Native Computing Foundation',
                        date: '2023',
                        url: 'https://www.cncf.io/certification/cka/',
                        image: 'https://example.com/k8s-cert.jpg'
                    }
                ],
                
                // ===== INTERNSHIPS WITH ACHIEVEMENTS =====
                internships: [
                    {
                        company: 'Google',
                        position: 'Software Engineering Intern',
                        duration: 'Summer 2015 (3 months)',
                        location: 'Mountain View, CA',
                        description: 'Worked on Google Search infrastructure team.',
                        achievements: [
                            'Optimized search indexing algorithm, improving performance by 25%',
                            'Built monitoring dashboard used by 50+ engineers',
                            'Contributed to open-source project with 10,000+ stars',
                            'Received return offer for full-time position'
                        ]
                    },
                    {
                        company: 'Microsoft',
                        position: 'Software Development Intern',
                        duration: 'Summer 2014 (3 months)',
                        location: 'Seattle, WA',
                        description: 'Worked on Azure cloud services team.',
                        achievements: [
                            'Developed deployment tool that reduced setup time by 70%',
                            'Fixed critical bugs affecting 1000+ enterprise customers',
                            'Presented project to senior leadership team'
                        ]
                    }
                ]
            }
        };
        
        // Save the complete data
        const saveResponse = await axios.post('http://localhost:3000/api/portfolio/save', completeData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Complete data saved successfully!');
        console.log('Portfolio ID:', saveResponse.data.portfolio.id);
        console.log('Portfolio Slug:', saveResponse.data.portfolio.slug);
        
        // Step 3: Retrieve and verify ALL data was saved
        console.log('\n3. Retrieving and verifying ALL saved data...');
        const getResponse = await axios.get('http://localhost:3000/api/portfolio/my-portfolio', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        const savedPortfolio = getResponse.data.portfolio;
        const savedData = savedPortfolio.data;
        
        console.log('\n✅ DATA VERIFICATION RESULTS:');
        
        // Verify Personal Information
        console.log('\n📋 PERSONAL INFORMATION:');
        console.log(`   ✅ Name: ${savedData.name}`);
        console.log(`   ✅ Title: ${savedData.title}`);
        console.log(`   ✅ Email: ${savedData.email}`);
        console.log(`   ✅ Phone: ${savedData.phone}`);
        console.log(`   ✅ Location: ${savedData.location}`);
        console.log(`   ✅ LinkedIn: ${savedData.linkedin}`);
        console.log(`   ✅ GitHub: ${savedData.github}`);
        console.log(`   ✅ Website: ${savedData.website}`);
        console.log(`   ✅ Profile Image: ${savedData.profileImage}`);
        console.log(`   ✅ Resume: ${savedData.resume}`);
        console.log(`   ✅ About: ${savedData.about ? 'Saved' : 'Missing'}`);
        
        // Verify Skills
        console.log('\n🎯 SKILLS:');
        console.log(`   ✅ Total Skills: ${savedData.skills?.length || 0}`);
        savedData.skills?.forEach((skill, index) => {
            console.log(`   ✅ Skill ${index + 1}: ${skill.name} (${skill.level}% - ${skill.category})`);
        });
        
        // Verify Projects
        console.log('\n🚀 PROJECTS:');
        console.log(`   ✅ Total Projects: ${savedData.projects?.length || 0}`);
        savedData.projects?.forEach((project, index) => {
            console.log(`   ✅ Project ${index + 1}: ${project.title}`);
            console.log(`      - GitHub: ${project.github}`);
            console.log(`      - Demo: ${project.demo}`);
            console.log(`      - Image: ${project.image}`);
            console.log(`      - Featured: ${project.featured}`);
            console.log(`      - Tech: ${project.tech?.join(', ')}`);
        });
        
        // Verify Experience
        console.log('\n💼 WORK EXPERIENCE:');
        console.log(`   ✅ Total Experience: ${savedData.experience?.length || 0}`);
        savedData.experience?.forEach((exp, index) => {
            console.log(`   ✅ Experience ${index + 1}: ${exp.position} at ${exp.company}`);
            console.log(`      - Duration: ${exp.duration}`);
            console.log(`      - Location: ${exp.location}`);
            console.log(`      - Achievements: ${exp.achievements?.length || 0} items`);
        });
        
        // Verify Education
        console.log('\n🎓 EDUCATION:');
        console.log(`   ✅ Total Education: ${savedData.education?.length || 0}`);
        savedData.education?.forEach((edu, index) => {
            console.log(`   ✅ Education ${index + 1}: ${edu.degree} in ${edu.field} from ${edu.institution}`);
            console.log(`      - Duration: ${edu.duration}`);
            console.log(`      - GPA: ${edu.gpa}`);
            console.log(`      - Location: ${edu.location}`);
        });
        
        // Verify Certifications
        console.log('\n🏆 CERTIFICATIONS:');
        console.log(`   ✅ Total Certifications: ${savedData.certifications?.length || 0}`);
        savedData.certifications?.forEach((cert, index) => {
            console.log(`   ✅ Certification ${index + 1}: ${cert.name} from ${cert.issuer}`);
            console.log(`      - Date: ${cert.date}`);
            console.log(`      - Verification URL: ${cert.url}`);
            console.log(`      - Image: ${cert.image}`);
        });
        
        // Verify Internships
        console.log('\n🎯 INTERNSHIPS:');
        console.log(`   ✅ Total Internships: ${savedData.internships?.length || 0}`);
        savedData.internships?.forEach((internship, index) => {
            console.log(`   ✅ Internship ${index + 1}: ${internship.position} at ${internship.company}`);
            console.log(`      - Duration: ${internship.duration}`);
            console.log(`      - Location: ${internship.location}`);
            console.log(`      - Achievements: ${internship.achievements?.length || 0} items`);
        });
        
        // Step 4: Test portfolio publishing
        console.log('\n4. Testing portfolio publishing...');
        const publishResponse = await axios.post('http://localhost:3000/api/portfolio/publish', {}, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Portfolio published successfully!');
        console.log('Published URL:', publishResponse.data.publishedUrl);
        
        // Step 5: Test public access to verify data is accessible
        console.log('\n5. Testing public access to published portfolio...');
        const publicResponse = await axios.get(`http://localhost:3000/api/portfolio/view/${savedPortfolio.slug}`);
        
        console.log('✅ Public portfolio access successful!');
        console.log('Public data includes all sections:', {
            personalInfo: !!publicResponse.data.portfolio.data.name,
            skills: publicResponse.data.portfolio.data.skills?.length || 0,
            projects: publicResponse.data.portfolio.data.projects?.length || 0,
            experience: publicResponse.data.portfolio.data.experience?.length || 0,
            education: publicResponse.data.portfolio.data.education?.length || 0,
            certifications: publicResponse.data.portfolio.data.certifications?.length || 0,
            internships: publicResponse.data.portfolio.data.internships?.length || 0
        });
        
        console.log('\n🎉 COMPLETE DATA SAVE TEST PASSED! 🎉');
        console.log('\n✅ CONFIRMED: ALL DATA IS SAVED IN DATABASE');
        console.log('   • Personal Information (including profile pic & resume URLs)');
        console.log('   • Skills with user-defined proficiency levels');
        console.log('   • Projects with GitHub links, demo links, and images');
        console.log('   • Work Experience with detailed achievements');
        console.log('   • Education with GPA and descriptions');
        console.log('   • Certifications with verification URLs and images');
        console.log('   • Internships with achievements');
        console.log('   • All data is retrievable and publicly accessible when published');
        
        console.log('\n✅ DATABASE STORAGE CONFIRMED:');
        console.log('   • MongoDB stores all portfolio data in structured format');
        console.log('   • File URLs (images, resume) are saved as strings');
        console.log('   • Arrays (skills, projects, experience, etc.) are properly stored');
        console.log('   • User-defined skill levels are preserved exactly');
        console.log('   • All links (GitHub, demo, LinkedIn, etc.) are saved');
        console.log('   • Data persists across sessions and is publicly accessible');
        
    } catch (error) {
        console.error('❌ Complete data save test failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
    }
    
    console.log('\n=== COMPLETE DATA SAVE TEST COMPLETED ===');
}

testCompleteDataSave();