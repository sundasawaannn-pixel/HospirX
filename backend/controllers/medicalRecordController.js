// backend/controllers/medicalRecordController.js
import MedicalRecord from "../models/MedicalRecord.js";
// There should be no 'import { createMedicalRecord... }' line here!

/**
 * Create Medical Record (doctor / admin)
 */
export const createRecord = async (req, res, next) => {
  try {
    const { patient, hospital, title, notes, attachments } = req.body;
    if (!patient || !hospital) return res.status(400).json({ message: "patient & hospital required" });

    const record = await MedicalRecord.create({
      patient,
      hospital,
      title,
      notes,
      attachments: attachments || [],
      createdBy: req.user._id,
    });

    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

/**
 * Get a record by id
 */
export const getRecord = async (req, res, next) => {
  try {
    const rec = await MedicalRecord.findById(req.params.id)
      .populate("patient", "name email")
      .populate("createdBy", "name email");

    if (!rec) return res.status(404).json({ message: "Record not found" });
    res.json(rec);
  } catch (err) {
    next(err);
  }
};

/**
 * List records for a patient
 */
export const listRecordsForPatient = async (req, res, next) => {
  try {
    const { patientId } = req.params;

    // allow patient or staff
    if (String(req.user._id) !== String(patientId) && !req.user.roles.some(r => ["doctor", "hospital_admin", "superadmin"].includes(r))) {
      return res.status(403).json({ message: "Not authorized to view these records" });
    }

    const records = await MedicalRecord.find({ patient: patientId }).sort({ createdAt: -1 });
    res.json(records);
  } catch (err) {
    next(err);
  }
};

/**
 * Update record (creator or admin)
 */
export const updateRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const rec = await MedicalRecord.findById(id);
    if (!rec) return res.status(404).json({ message: "Record not found" });

    // only creator or admins can update
    if (String(rec.createdBy) !== String(req.user._id) &&
        !req.user.roles.some(r => ["hospital_admin", "superadmin"].includes(r))) {
      return res.status(403).json({ message: "Not authorized to update this record" });
    }

    const updated = await MedicalRecord.findByIdAndUpdate(id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

/**
 * Delete record (admin)
 */
export const deleteRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    await MedicalRecord.findByIdAndDelete(id);
    res.json({ message: "Record deleted" });
  } catch (err) {
    next(err);
  }
};