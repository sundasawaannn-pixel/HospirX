import express from "express";
import {
  createHospital,
  getHospital,
  listHospitals,
  updateHospital,
  deleteHospital,
} from "../controllers/hospitalController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { requireRoles, requireHospitalScope } from "../middlewares/roleMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// Public list
router.get("/", listHospitals);

// Get hospital details
router.get("/:id", getHospital);

// Create hospital -> SUPERADMIN
// Create hospital -> SUPERADMIN
router.post("/", protect, requireRoles("superadmin"), upload.single('image'), createHospital);

// Update hospital -> superadmin + hospital_admin (only within same hospital)
router.put(
  "/:id",
  protect,
  requireRoles("superadmin", "hospital_admin"),
  requireHospitalScope("id"),
  upload.single('image'),
  updateHospital
);

// Delete hospital -> only superadmin
router.delete("/:id", protect, requireRoles("superadmin"), deleteHospital);

export default router;
