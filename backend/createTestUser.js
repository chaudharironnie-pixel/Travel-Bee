import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import User from './models/user.model.js';

// Connect to MongoDB
mongoose.connect('mongodb+srv://chaudharironnie_db_user:admin123@cluster0.ol5utxn.mongodb.net/?appName=Cluster0');

const createTestUser = async () => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: 'test@example.com' });
    if (existingUser) {
      console.log('Test user already exists');
      return;
    }

    // Create test user
    const hashedPassword = bcryptjs.hashSync('password123', 10);
    const testUser = new User({
      username: 'Test User',
      email: 'test@example.com',
      password: hashedPassword,
      address: '123 Test Street',
      phone: '1234567890',
      user_role: 0
    });

    await testUser.save();
    console.log('Test user created successfully!');
    console.log('Email: test@example.com');
    console.log('Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating test user:', error);
    process.exit(1);
  }
};

createTestUser();