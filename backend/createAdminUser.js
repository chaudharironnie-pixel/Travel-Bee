import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';
import User from './models/user.model.js';
import dotenv from 'dotenv';

dotenv.config();

mongoose.connect(process.env.MONGO_URL);

const createAdminUser = async () => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@example.com' });
    if (existingAdmin) {
      console.log('Admin user already exists');
      console.log('Email: admin@example.com');
      console.log('Password: admin123');
      process.exit(0);
      return;
    }

    const hashedPassword = bcryptjs.hashSync('admin123', 10);
    const adminUser = new User({
      username: 'Admin',
      email: 'admin@example.com',
      password: hashedPassword,
      address: 'Admin Office',
      phone: '9999999999',
      user_role: 1
    });

    await adminUser.save();
    console.log('Admin user created successfully!');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
};

createAdminUser();
