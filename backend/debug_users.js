
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Hospital from "./models/Hospital.js";

dotenv.config();

import fs from "fs";

const logStream = fs.createWriteStream("debug_output.txt", { flags: 'a' });
const log = (msg) => {
  console.log(msg);
  logStream.write(msg + "\n");
};

const debugUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    log("Connected to MongoDB.");

    const doctors = await User.find({ roles: "doctor" });
    log(`Found ${doctors.length} doctors.`);

    for (const doc of doctors) {
      log(`Doctor: ${doc.name} (${doc.email})`);
      log(`  Roles: ${doc.roles}`);
      log(`  Hospital Field: ${doc.hospital}`);
      
      if (doc.hospital) {
        const hospital = await Hospital.findById(doc.hospital);
        log(`  -> Linked to Hospital: ${hospital ? hospital.name : "UNKNOWN HOSPITAL ID"}`);
      } else {
        log(`  -> Not linked to any hospital.`);
      }
      log("---");
    }

    mongoose.disconnect();
  } catch (error) {
    log("Error: " + error);
    process.exit(1);
  }
};

debugUsers();
