import express from "express";
import {
  createAppointment,
  getAppointmentsForUser,
  listAppointmentsByDate,
  updateAppointmentStatus,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment
} from "../controllers/appointmentController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { requireRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Create Appointment
router.post("/", protect, createAppointment);

// Get all appointments (Admin)
router.get("/", protect, requireRoles("doctor", "hospital_admin", "superadmin"), getAllAppointments);

// User-specific appointments
router.get("/user/:userId", protect, getAppointmentsForUser);

// Get single appointment
router.get("/:id", protect, getAppointmentById);

// Update appointment
router.put("/:id", protect, requireRoles("doctor", "hospital_admin", "superadmin"), updateAppointment);

// Doctor/Admin updates appointment status
router.put(
  "/:id/status",
  protect,
  requireRoles("doctor", "hospital_admin", "superadmin"),
  updateAppointmentStatus
);

// Delete appointment
router.delete("/:id", protect, requireRoles("doctor", "hospital_admin", "superadmin"), deleteAppointment);

export default router;
