// Script to add sample hospitals to MediSphere database
// Run this with: node add_sample_hospitals.js

import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Hospital Schema (matching your model)
const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  adminUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

const Hospital = mongoose.model('Hospital', hospitalSchema);

// Expanded sample hospitals data with more variety
const sampleHospitals = [
  {
    name: "CityCare Hospital",
    address: "123 Main Street, F-7",
    city: "Islamabad",
    phone: "+92-51-1234567",
    email: "info@citycare.com"
  },
  {
    name: "Wellness Clinic",
    address: "456 Health Avenue, Gulberg",
    city: "Lahore",
    phone: "+92-42-7654321",
    email: "contact@wellnessclinic.com"
  },
  {
    name: "LifeLine Medical Center",
    address: "789 Care Road, Clifton",
    city: "Karachi",
    phone: "+92-21-9876543",
    email: "support@lifelinemedical.com"
  },
  {
    name: "Green Valley Hospital",
    address: "321 Garden Street, Saddar",
    city: "Rawalpindi",
    phone: "+92-51-5551234",
    email: "info@greenvalley.com"
  },
  {
    name: "Metro Health Center",
    address: "555 Metro Plaza, Model Town",
    city: "Lahore",
    phone: "+92-42-8887777",
    email: "contact@metrohealth.com"
  },
  {
    name: "Shifa International Hospital",
    address: "Pitras Bukhari Road, H-8/4",
    city: "Islamabad",
    phone: "+92-51-8463000",
    email: "info@shifa.com.pk"
  },
  {
    name: "Aga Khan University Hospital",
    address: "Stadium Road, Karachi",
    city: "Karachi",
    phone: "+92-21-34864001",
    email: "info@aku.edu"
  },
  {
    name: "Hameed Latif Hospital",
    address: "14 Abu Bakar Block, New Garden Town",
    city: "Lahore",
    phone: "+92-42-35913113",
    email: "info@hameedlatif.com"
  },
  {
    name: "Fauji Foundation Hospital",
    address: "Peshawar Road, Rawalpindi",
    city: "Rawalpindi",
    phone: "+92-51-9272601",
    email: "contact@ffh.com.pk"
  },
  {
    name: "Ziauddin Hospital",
    address: "4/B Shahrah-e-Ghalib, Clifton",
    city: "Karachi",
    phone: "+92-21-35862937",
    email: "info@ziauddinhospital.com"
  },
  {
    name: "National Hospital & Medical Centre",
    address: "DHA Phase 1, Sector E",
    city: "Lahore",
    phone: "+92-42-35777777",
    email: "info@nhmc.com.pk"
  },
  {
    name: "Maroof International Hospital",
    address: "G-11 Markaz, Islamabad",
    city: "Islamabad",
    phone: "+92-51-2851172",
    email: "info@maroof.com.pk"
  },
  {
    name: "South City Hospital",
    address: "Clifton Block 9, Karachi",
    city: "Karachi",
    phone: "+92-21-35874401",
    email: "contact@southcity.com.pk"
  },
  {
    name: "Doctors Hospital",
    address: "152-G/1 Canal Bank, Johar Town",
    city: "Lahore",
    phone: "+92-42-35155000",
    email: "info@doctorshospital.com.pk"
  },
  {
    name: "Holy Family Hospital",
    address: "Jinnah Road, Rawalpindi",
    city: "Rawalpindi",
    phone: "+92-51-9290301",
    email: "contact@holyfamily.com.pk"
  },
  {
    name: "Liaquat National Hospital",
    address: "National Stadium Road, Karachi",
    city: "Karachi",
    phone: "+92-21-34412001",
    email: "info@lnh.edu.pk"
  },
  {
    name: "Fatima Memorial Hospital",
    address: "Shadman, Lahore",
    city: "Lahore",
    phone: "+92-42-37501011",
    email: "info@fmh.com.pk"
  },
  {
    name: "Combined Military Hospital",
    address: "Mall Road, Rawalpindi",
    city: "Rawalpindi",
    phone: "+92-51-9270614",
    email: "contact@cmh.com.pk"
  },
  {
    name: "Patel Hospital",
    address: "ST-18, Block 4, Gulshan-e-Iqbal",
    city: "Karachi",
    phone: "+92-21-34982273",
    email: "info@patelhospital.com"
  },
  {
    name: "Surgimed Hospital",
    address: "1 Zafar Ali Road, Gulberg V",
    city: "Lahore",
    phone: "+92-42-35777701",
    email: "info@surgimed.com.pk"
  }
];

async function addSampleHospitals() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    // Check if hospitals already exist
    const existingCount = await Hospital.countDocuments();
    console.log(`📊 Current hospitals in database: ${existingCount}`);

    if (existingCount > 0) {
      console.log('⚠️  Hospitals already exist. Clearing old data and adding fresh hospitals...');
      // Clear existing hospitals
      await Hospital.deleteMany({});
      console.log('🗑️  Cleared existing hospitals');
    }

    // Insert sample hospitals
    const result = await Hospital.insertMany(sampleHospitals);
    console.log(`✅ Successfully added ${result.length} hospitals!`);

    // Display added hospitals grouped by city
    console.log('\n📋 Added Hospitals by City:');
    const cities = [...new Set(sampleHospitals.map(h => h.city))];
    cities.forEach(city => {
      console.log(`\n🏙️  ${city}:`);
      result
        .filter(h => h.city === city)
        .forEach((hospital, index) => {
          console.log(`   ${index + 1}. ${hospital.name}`);
        });
    });

    console.log(`\n📊 Total: ${result.length} hospitals across ${cities.length} cities`);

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
addSampleHospitals();
