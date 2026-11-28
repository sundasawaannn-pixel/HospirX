// Script to promote a user to admin role
// Run this with: node promote_to_admin.js <email>

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  roles: [{ type: String, enum: ['patient', 'doctor', 'hospital_admin', 'superadmin'] }],
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

async function promoteToAdmin() {
  try {
    // Get email from command line arguments
    const email = process.argv[2];

    if (!email) {
      console.log('❌ Error: Please provide an email address');
      console.log('Usage: node promote_to_admin.js <email>');
      process.exit(1);
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      console.log(`❌ User with email "${email}" not found`);
      process.exit(1);
    }

    // Check if user is already a superadmin
    if (user.roles.includes('superadmin')) {
      console.log(`ℹ️  User "${user.name}" is already a superadmin`);
      await mongoose.connection.close();
      process.exit(0);
    }

    // Add superadmin role
    if (!user.roles.includes('superadmin')) {
      user.roles.push('superadmin');
      await user.save();
    }

    console.log('\n✅ User promoted to superadmin successfully!');
    console.log('\n📋 User Details:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Roles: ${user.roles.join(', ')}`);
    console.log(`\n🔐 You can now login to the admin dashboard at: http://localhost:5174`);

    // Close connection
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
promoteToAdmin();
