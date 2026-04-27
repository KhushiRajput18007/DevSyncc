require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const testRegister = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");

        const userData = {
            full_name: "Test User",
            username: "testuser_" + Date.now(),
            email: "test_" + Date.now() + "@example.com",
            password: "password123"
        };

        console.log("Creating user...");
        const user = await User.create(userData);
        console.log("User created:", user.username);
        
        process.exit(0);
    } catch (error) {
        console.error("Registration test failed:");
        console.error(error);
        process.exit(1);
    }
};

testRegister();
