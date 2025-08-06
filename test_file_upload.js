const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

async function testFileUpload() {
    console.log('=== TESTING FILE UPLOAD FUNCTIONALITY ===\n');
    
    const testEmail = `filetest${Date.now()}@example.com`;
    const testPassword = 'testpass123';
    const testName = 'File Test User';
    
    try {
        // Step 1: Register and login
        console.log('1. Registering and logging in...');
        const registerResponse = await axios.post('http://localhost:3000/api/user/register', {
            name: testName,
            email: testEmail,
            password: testPassword
        });
        
        const token = registerResponse.data.accessToken;
        console.log('✅ Registration successful');
        
        // Step 2: Create a test image file (simple base64 image)
        console.log('\n2. Creating test files...');
        
        // Create a simple test image (1x1 pixel PNG)
        const testImageBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChAI9jU77mgAAAABJRU5ErkJggg==', 'base64');
        const testImagePath = path.join(__dirname, 'test-profile.png');
        fs.writeFileSync(testImagePath, testImageBuffer);
        
        // Create a simple test PDF content
        const testPDFContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj
4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(Test Resume) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000206 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
300
%%EOF`;
        
        const testPDFPath = path.join(__dirname, 'test-resume.pdf');
        fs.writeFileSync(testPDFPath, testPDFContent);
        
        console.log('✅ Test files created');
        
        // Step 3: Test profile image upload
        console.log('\n3. Testing profile image upload...');
        const profileFormData = new FormData();
        profileFormData.append('profileImage', fs.createReadStream(testImagePath));
        
        const profileUploadResponse = await axios.post('http://localhost:3000/api/upload/profile-image', profileFormData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...profileFormData.getHeaders()
            }
        });
        
        console.log('✅ Profile image upload successful!');
        console.log('Profile image URL:', profileUploadResponse.data.fileUrl);
        
        // Step 4: Test resume upload
        console.log('\n4. Testing resume upload...');
        const resumeFormData = new FormData();
        resumeFormData.append('resume', fs.createReadStream(testPDFPath));
        
        const resumeUploadResponse = await axios.post('http://localhost:3000/api/upload/resume', resumeFormData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...resumeFormData.getHeaders()
            }
        });
        
        console.log('✅ Resume upload successful!');
        console.log('Resume URL:', resumeUploadResponse.data.fileUrl);
        
        // Step 5: Test project image upload
        console.log('\n5. Testing project image upload...');
        const projectFormData = new FormData();
        projectFormData.append('projectImage', fs.createReadStream(testImagePath));
        
        const projectUploadResponse = await axios.post('http://localhost:3000/api/upload/project-image', projectFormData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                ...projectFormData.getHeaders()
            }
        });
        
        console.log('✅ Project image upload successful!');
        console.log('Project image URL:', projectUploadResponse.data.fileUrl);
        
        // Step 6: Save portfolio with uploaded files
        console.log('\n6. Testing portfolio save with uploaded files...');
        const portfolioWithFiles = {
            templateId: 'template1',
            data: {
                name: testName,
                title: 'Full Stack Developer',
                email: testEmail,
                profileImage: profileUploadResponse.data.fileUrl,
                resume: resumeUploadResponse.data.fileUrl,
                about: 'Developer with uploaded profile and resume',
                skills: [
                    { name: 'JavaScript', level: 85, category: 'Technical' },
                    { name: 'React', level: 80, category: 'Technical' }
                ],
                projects: [
                    {
                        title: 'Test Project',
                        description: 'A test project with uploaded image',
                        tech: ['React', 'Node.js'],
                        github: 'https://github.com/testuser/project',
                        demo: 'https://project-demo.com',
                        image: projectUploadResponse.data.fileUrl,
                        featured: true
                    }
                ]
            }
        };
        
        const saveResponse = await axios.post('http://localhost:3000/api/portfolio/save', portfolioWithFiles, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        console.log('✅ Portfolio with files saved successfully!');
        console.log('Portfolio ID:', saveResponse.data.portfolio.id);
        
        // Cleanup test files
        fs.unlinkSync(testImagePath);
        fs.unlinkSync(testPDFPath);
        
        console.log('\n🎉 ALL FILE UPLOAD TESTS PASSED! 🎉');
        console.log('\n✅ Profile image upload works');
        console.log('✅ Resume PDF upload works');
        console.log('✅ Project image upload works');
        console.log('✅ Portfolio saves with file URLs');
        console.log('✅ File upload endpoints are fully functional');
        
    } catch (error) {
        console.error('❌ File upload test failed:');
        console.error('Status:', error.response?.status);
        console.error('Data:', error.response?.data);
        console.error('Message:', error.message);
        
        // Cleanup test files on error
        try {
            fs.unlinkSync(path.join(__dirname, 'test-profile.png'));
            fs.unlinkSync(path.join(__dirname, 'test-resume.pdf'));
        } catch (cleanupError) {
            // Files might not exist, ignore cleanup errors
        }
    }
    
    console.log('\n=== FILE UPLOAD TEST COMPLETED ===');
}

testFileUpload();