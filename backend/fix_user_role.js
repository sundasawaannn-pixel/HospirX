/**
 * Fix User Role Script
 * This script fixes the role field for a user and cleans up invalid roles
 * Usage: node fix_user_role.js <email> <role>
 * Example: node fix_user_role.js admin@test.com superadmin
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const VALID_ROLES = ['patient', 'doctor', 'hospital_admin', 'superadmin'];

async function fixUserRole() {
  try {
    // Get email and role from command line arguments
    const email = process.argv[2];
    const newRole = process.argv[3];

    if (!email) {
      console.error('❌ Error: Please provide an email address');
      console.log('Usage: node fix_user_role.js <email> <role>');
      console.log('Example: node fix_user_role.js admin@test.com superadmin');
      process.exit(1);
    }

    if (!newRole) {
      console.error('❌ Error: Please provide a role');
      console.log('Valid roles:', VALID_ROLES.join(', '));
      process.exit(1);
    }

    if (!VALID_ROLES.includes(newRole)) {
      console.error(`❌ Error: Invalid role "${newRole}"`);
      console.log('Valid roles:', VALID_ROLES.join(', '));
      process.exit(1);
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Find user by email using direct MongoDB query (bypass validation)
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');
    
    const user = await usersCollection.findOne({ email: email.toLowerCase() });

    if (!user) {
      console.error(`❌ User not found with email: ${email}`);
      process.exit(1);
    }

    console.log('\n📋 Current User Data:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Current Role: ${user.role}`);
    console.log(`   Current Roles Array: ${JSON.stringify(user.roles)}`);

    // Clean up invalid roles and set new role
    const cleanRoles = (user.roles || []).filter(r => VALID_ROLES.includes(r));
    
    // Add new role if not present
    if (!cleanRoles.includes(newRole)) {
      cleanRoles.push(newRole);
    }

    // Update user directly in MongoDB
    await usersCollection.updateOne(
      { email: email.toLowerCase() },
      { 
        $set: { 
          role: newRole,
          roles: cleanRoles
        } 
      }
    );

    console.log('\n✅ User role updated successfully!');
    console.log('\n📋 New User Details:');
    console.log(`   Name: ${user.name}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Primary Role: ${newRole}`);
    console.log(`   All Roles: ${cleanRoles.join(', ')}`);
    
    if (newRole === 'doctor') {
      console.log('\n💡 Tip: You can add doctor-specific fields in MongoDB Compass:');
      console.log('   - specialization: "Cardiologist"');
      console.log('   - licenseNumber: "DOC12345"');
      console.log('   - experience: 5');
    }

    if (newRole === 'superadmin' || newRole === 'hospital_admin') {
      console.log('\n🔐 You can now login to the admin dashboard at:');
      console.log('   http://localhost:5173/admin/dashboard');
    }

    if (newRole === 'doctor') {
      console.log('\n🩺 You can now login to the doctor dashboard at:');
      console.log('   http://localhost:5173/doctor/dashboard');
    }

    console.log('\n⚠️  Important: Logout and login again for changes to take effect!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

fixUserRole();
