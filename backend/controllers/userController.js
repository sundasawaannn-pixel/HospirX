// backend/controllers/userController.js
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import fs from "fs";

const logToFile = (msg) => {
  fs.appendFileSync("controller_debug.txt", new Date().toISOString() + ": " + msg + "\n");
};

/**
 * Get user profile (public/protected depending on route)
 * FIX: Renamed from 'getUser' to 'getUserById' to match the routes file import.
 */
export const getUserById = async (req, res, next) => {
  try {
    // Note: 'id' is extracted from req.params, typically named 'userId' in the route path
    const { id } = req.params; 
    // Password field has select: false by default, no need to explicitly exclude
    const user = await User.findById(id).populate("hospital", "name city");
    
    if (!user) return res.status(404).json({ message: "User not found" });
    
    res.json(user);
  } catch (err) {
    next(err);
  }
};

/**
 * Update user (self or admin)
 */
export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const requester = req.user;

    // Allow self update or admins
    if (String(requester._id) !== String(id) &&
        !requester.roles.includes("superadmin") &&
        !requester.roles.includes("hospital_admin")
    ) {
      return res.status(403).json({ message: "Not authorized to update this user" });
    }

    const updates = { ...req.body };

    // If password is being updated, it will be hashed by the model's pre-save hook
    // We need to use findById and save() instead of findByIdAndUpdate to trigger the hook
    if (updates.password) {
      const user = await User.findById(id);
      if (!user) return res.status(404).json({ message: "User not found" });
      
      Object.assign(user, updates);
      await user.save();
      return res.json(user);
    }

    const updated = await User.findByIdAndUpdate(id, updates, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

/**
 * Update user roles (superadmin only)
 */
export const updateUserRoles = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { roles, hospital } = req.body;

    if (!roles || !Array.isArray(roles)) {
      return res.status(400).json({ message: "Roles must be an array" });
    }

    const validRoles = ['patient', 'doctor', 'hospital_admin', 'superadmin'];
    const invalidRoles = roles.filter(role => !validRoles.includes(role));
    
    if (invalidRoles.length > 0) {
      return res.status(400).json({ 
        message: `Invalid roles: ${invalidRoles.join(', ')}` 
      });
    }

    const updateData = {
      roles,
      role: roles[0] // Sync primary role
    };

    // If hospital is provided (or set to null explicitly), update it
    if (hospital !== undefined) {
      updateData.hospital = hospital;
    }

    const user = await User.findByIdAndUpdate(
      id, 
      updateData, 
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ 
      message: "User roles updated successfully", 
      user 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * List users (admin)
 */
export const listUsers = async (req, res, next) => {
  try {
    const { hospital, role, limit = 200 } = req.query;
    const filter = {};
    if (hospital) filter.hospital = hospital;
    if (role) filter.roles = role;
    // Password field has select: false by default
    const users = await User.find(filter).limit(Number(limit)).sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete user (admin)
 */
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    await User.findByIdAndDelete(id);
    res.json({ message: "User removed" });
  } catch (err) {
    next(err);
  }
};

/**
 * Get all doctors (Public - for homepage display)
 */
export const getAllDoctors = async (req, res, next) => {
  try {
    const doctors = await User.find({ 
      roles: "doctor" 
    })
    .select("name specialization email qualifications hospital avatarUrl")
    .populate("hospital", "name city")
    .limit(20)
    .sort({ createdAt: -1 });
    
    res.json({ doctors });
  } catch (err) {
    next(err);
  }
};

/**
 * Get doctors by hospital (Public)
 */
export const getDoctorsByHospital = async (req, res, next) => {
  try {
    const { hospitalId } = req.params;
    logToFile(`getDoctorsByHospital called for: ${hospitalId}`);

    const doctors = await User.find({ 
      hospital: hospitalId, 
      roles: "doctor" 
    }).select("name specialization email");
    
    logToFile(`Found ${doctors.length} doctors`);
    res.json({ doctors });
  } catch (err) {
    logToFile(`Error: ${err.message}`);
    next(err);
  }
};

/**
 * Get user by email address
 * Used for prescription creation when patient field is null
 */
export const getUserByEmail = async (req, res, next) => {
  try {
    const { email } = req.params;
    
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ message: 'User not found with this email' });
    }
    
    res.json({ user });
  } catch (err) {
    next(err);
  }
};