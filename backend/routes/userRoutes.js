import express from 'express';
import {
    listUsers,
    getUserById,
    updateUser,
    deleteUser,
    updateUserRoles,
    getDoctorsByHospital,
    getAllDoctors,
    getUserByEmail
} from '../controllers/userController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';
import User from '../models/User.js';

const router = express.Router();

/* ---------------- ADMIN ROUTES ---------------- */

/**
 * @route GET /api/users
 * @desc Get a list of all users (Admin only)
 * @access Private
 */
router.get('/', protect, authorizeRoles('superadmin', 'hospital_admin', 'doctor'), listUsers);

// --------------------
// Public/Protected Routes
// --------------------

// === Public Routes ===
/**
 * @route GET /api/users/doctors
 * @desc Get all doctors (for homepage)
 * @access Public
 */
router.get("/doctors", getAllDoctors);

/**
 * @route GET /api/users/doctors/hospital/:hospitalId
 * @desc Get doctors for a specific hospital
 * @access Public
 */
router.get("/doctors/hospital/:hospitalId", getDoctorsByHospital);

/* ---------------- GENERAL USER ROUTES ---------------- */

/**
 * @route GET /api/users/:id
 * @desc Get user profile by ID
 * @access Private/Protected
 */
router.get('/:id', protect, getUserById);

/**
 * @route PUT /api/users/:id
 * @desc Update user profile (Self or Admin)
 * @access Private
 */
router.put('/:id', protect, updateUser);

/**
 * @route PUT /api/users/:id/roles
 * @desc Update user roles (Admin only)
 * @access Private
 */
router.put('/:id/roles', protect, authorizeRoles('superadmin'), updateUserRoles);

/**
 * @route DELETE /api/users/:id
 * @desc Delete user (Admin only)
 * @access Private
 */
router.delete('/:id', protect, authorizeRoles('superadmin', 'hospital_admin'), deleteUser);

/**
 * @route GET /api/users/email/:email
 * @desc Get user by email address
 * @access Private (Doctor/Admin)
 */
router.get('/email/:email', protect, authorizeRoles('doctor', 'superadmin', 'hospital_admin'), getUserByEmail);

/**
 * @route PUT /api/users/:id/avatar
 * @desc Upload doctor profile image
 * @access Private (Self or Admin)
 */
router.put('/:id/avatar', protect, upload.single('avatar'), async (req, res) => {
  try {
    console.log('Avatar Upload Request - Params:', req.params);
    console.log('Avatar Upload Request - File:', req.file);
    
    if (!req.file) {
      console.log('Error: No file provided in request');
      return res.status(400).json({ message: 'No image file provided' });
    }
    
    const avatarUrl = `/uploads/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { avatarUrl },
      { new: true }
    );
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ message: 'Avatar updated', avatarUrl, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;