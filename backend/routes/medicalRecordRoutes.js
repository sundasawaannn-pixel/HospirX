import express from "express";
import {
    // Controller exports:             Imported name (used in this file):
    createRecord,                   // This name matches the controller export.
    getRecord as getRecordById,       // FIX: Aliased 'getRecord' to match route usage.
    listRecordsForPatient as getRecordsForUser, // FIX: Aliased 'listRecordsForPatient' to match route usage.
    updateRecord,                   // This name matches the controller export.
    deleteRecord,                   // This name matches the controller export.
} from "../controllers/medicalRecordController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { requireRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// --- Medical Records Routes ---

// Create record
router.post(
    "/",
    protect,
    requireRoles("doctor", "hospital_admin"),
    createRecord
);

// Get one record by ID
router.get("/:id", protect, getRecordById); // Uses the correct alias

// All records for user
router.get("/user/:userId", protect, getRecordsForUser); // Uses the correct alias

// Update record
router.put(
    "/:id",
    protect,
    requireRoles("doctor", "hospital_admin"),
    updateRecord
);

// Delete record
router.delete(
    "/:id",
    protect,
    requireRoles("doctor", "hospital_admin"),
    deleteRecord
);

export default router;