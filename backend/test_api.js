/**
 * Test API Endpoints
 * Run this to see what's causing 500 errors
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Appointment from './models/Appointment.js';

dotenv.config();

async function testEndpoints() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected\n');

    // Test 1: Get all users
    console.log('📋 Testing GET /api/users...');
    try {
      const users = await User.find().limit(10).sort({ createdAt: -1 });
      console.log(`✅ Found ${users.length} users`);
      console.log('Sample user:', JSON.stringify(users[0], null, 2));
    } catch (error) {
      console.log('❌ Error getting users:', error.message);
      console.log('Full error:', error);
    }

    console.log('\n📋 Testing GET /api/appointments...');
    try {
      const appointments = await Appointment.find().limit(10);
      console.log(`✅ Found ${appointments.length} appointments`);
      if (appointments.length > 0) {
        console.log('Sample appointment:', JSON.stringify(appointments[0], null, 2));
      }
    } catch (error) {
      console.log('❌ Error getting appointments:', error.message);
      console.log('Full error:', error);
    }

    // Test 2: Check for users with invalid roles
    console.log('\n📋 Checking for users with invalid data...');
    const allUsers = await User.find().lean();
    const invalidUsers = allUsers.filter(u => {
      if (!u.role) {
        console.log(`⚠️  User ${u.email} has no role field`);
        return true;
      }
      if (u.roles && u.roles.some(r => !['patient', 'doctor', 'hospital_admin', 'superadmin'].includes(r))) {
        console.log(`⚠️  User ${u.email} has invalid roles:`, u.roles);
        return true;
      }
      return false;
    });

    if (invalidUsers.length === 0) {
      console.log('✅ All users have valid data');
    } else {
      console.log(`❌ Found ${invalidUsers.length} users with invalid data`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Fatal Error:', error);
    process.exit(1);
  }
}

testEndpoints();
