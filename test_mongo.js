const mongoose = require('mongoose');
require('dotenv').config();

console.log('Testing MongoDB connection...');
console.log('Connection string:', process.env.MONGO_URI);

async function testConnection() {
    try {
        console.log('Attempting to connect...');
        
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 10000, // 10 seconds
            socketTimeoutMS: 45000,
            bufferCommands: false,
            bufferMaxEntries: 0
        });
        
        console.log('✅ MongoDB connected successfully!');
        
        // Test a simple operation
        const testCollection = mongoose.connection.db.collection('test');
        await testCollection.insertOne({ test: 'connection', timestamp: new Date() });
        console.log('✅ Test document inserted successfully!');
        
        // Clean up test document
        await testCollection.deleteOne({ test: 'connection' });
        console.log('✅ Test document cleaned up!');
        
        await mongoose.disconnect();
        console.log('✅ Disconnected successfully!');
        
    } catch (error) {
        console.error('❌ MongoDB connection failed:');
        console.error('Error name:', error.name);
        console.error('Error message:', error.message);
        
        if (error.reason) {
            console.error('Detailed reason:', error.reason);
        }
        
        // Check if it's an authentication error
        if (error.message.includes('authentication failed')) {
            console.error('🔑 This appears to be an authentication error. Check your username/password.');
        }
        
        // Check if it's a network error
        if (error.message.includes('IP') || error.message.includes('whitelist')) {
            console.error('🌐 This appears to be a network/IP whitelist error.');
            console.error('Your current IP address is: 223.228.124.193');
            console.error('Please add this IP to your MongoDB Atlas Network Access list.');
        }
        
        process.exit(1);
    }
}

testConnection();