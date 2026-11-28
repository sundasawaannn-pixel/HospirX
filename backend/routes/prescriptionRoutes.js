// backend/routes/prescriptionRoutes.js
import express from "express";
import {
  createPrescription,
  getPrescriptionsByPatient,
  getPrescriptionsByDoctor,
  getPrescriptionById,
  updatePrescription,
  deletePrescription,
} from "../controllers/prescriptionController.js";
import { protect, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * @route POST /api/prescriptions
 * @desc Create a new prescription
 * @access Private - Doctor only
 */
router.post("/", protect, authorizeRoles("doctor", "superadmin"), createPrescription);

/**
 * @route GET /api/prescriptions/patient/:patientId
 * @desc Get all prescriptions for a patient
 * @access Private
 */
router.get("/patient/:patientId", protect, getPrescriptionsByPatient);

/**
 * @route GET /api/prescriptions/doctor/:doctorId
 * @desc Get all prescriptions by a doctor
 * @access Private - Doctor
 */
router.get("/doctor/:doctorId", protect, authorizeRoles("doctor", "superadmin"), getPrescriptionsByDoctor);

/**
 * @route GET /api/prescriptions/:id
 * @desc Get a single prescription by ID
 * @access Private
 */
router.get("/:id", protect, getPrescriptionById);

/**
 * @route PUT /api/prescriptions/:id
 * @desc Update a prescription
 * @access Private - Doctor (creator) only
 */
router.put("/:id", protect, authorizeRoles("doctor", "superadmin"), updatePrescription);

/**
 * @route DELETE /api/prescriptions/:id
 * @desc Delete a prescription
 * @access Private - Doctor (creator)/Admin
 */
router.delete("/:id", protect, authorizeRoles("doctor", "superadmin"), deletePrescription);

export default router;
