// backend/models/User.js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // Don't return password by default
    },

    // Primary role - easier to manage in MongoDB Compass
    role: {
      type: String,
      enum: ["patient", "doctor", "hospital_admin", "superadmin"],
      default: "patient",
      required: true
    },

    // Secondary roles (for users with multiple roles)
    roles: {
      type: [String],
      enum: ["superadmin", "hospital_admin", "doctor", "patient"],
      default: function() {
        return [this.role]; // Initialize with primary role
      },
    },

    hospital: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
      default: null,
    },

    // Doctor-specific fields
    specialization: { type: String }, // e.g., "Cardiologist", "Pediatrician"
    licenseNumber: { type: String },
    experience: { type: Number }, // years of experience
    
    phone: { type: String },
    avatarUrl: { type: String },

    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

/* Password Hashing */
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/* Sync roles array with primary role */
userSchema.pre("save", function (next) {
  if (!this.roles.includes(this.role)) {
    this.roles.push(this.role);
  }
  next();
});

/* Compare Password */
userSchema.methods.comparePassword = async function (plainText) {
  return await bcrypt.compare(plainText, this.password);
};

// Indexes
userSchema.index({ email: 1 });
userSchema.index({ hospital: 1 });
userSchema.index({ role: 1 });

export default mongoose.model("User", userSchema);
