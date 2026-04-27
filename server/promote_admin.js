require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const promoteUser = async (username) => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const user = await User.findOne({ username });
        
        if (user) {
            user.role = 'admin';
            await user.save();
            console.log(`\nPromoted ${user.username} to ADMIN!`);
        } else {
            console.log(`User ${username} not found.`);
        }
        
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const username = process.argv[2] || 'superadmin';
promoteUser(username);
