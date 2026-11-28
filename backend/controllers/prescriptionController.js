// backend/controllers/prescriptionController.js
import Prescription from "../models/Prescription.js";
import Appointment from "../models/Appointment.js";

/**
 * Create a new prescription
 * @access Private - Doctor only
 */
export const createPrescription = async (req, res, next) => {
  try {
    const { patient, appointment, diagnosis, medications, notes, doctor: doctorFromBody } = req.body;
    
    // Get doctor from authenticated user, or fall back to body
    let doctor = req.user?._id || req.user?.id;
    
    // If req.user is undefined, use doctor from request body
    if (!doctor && doctorFromBody) {
      console.log('Warning: req.user is undefined, using doctor from request body');
      doctor = doctorFromBody;
    }
    
    console.log('Creating prescription - Doctor:', doctor, 'Patient:', patient);
    console.log('req.user:', req.user);

    if (!patient || !diagnosis || !medications || medications.length === 0) {
      return res.status(400).json({ 
        message: "Patient, diagnosis, and at least one medication are required" 
      });
    }
    
    if (!doctor) {
      return res.status(400).json({ 
        message: "Doctor information is missing. Please ensure you are logged in." 
      });
    }

    const prescription = await Prescription.create({
      patient,
      doctor,
      appointment,
      diagnosis,
      medications,
      notes,
    });

    const populated = await Prescription.findById(prescription._id)
      .populate("patient", "name email")
      .populate("doctor", "name specialization")
      .populate("appointment", "appointmentDate");

    res.status(201).json({ 
      message: "Prescription created successfully", 
      prescription: populated 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get prescriptions for a specific patient
 * @access Private - Patient/Doctor/Admin
 */
export const getPrescriptionsByPatient = async (req, res, next) => {
  try {
    const { patientId } = req.params;

    const prescriptions = await Prescription.find({ patient: patientId })
      .populate("doctor", "name specialization")
      .populate("appointment", "appointmentDate")
      .sort({ prescriptionDate: -1 });

    res.json({ prescriptions });
  } catch (err) {
    next(err);
  }
};

/**
 * Get prescriptions created by a specific doctor
 * @access Private - Doctor
 */
export const getPrescriptionsByDoctor = async (req, res, next) => {
  try {
    const { doctorId } = req.params;

    const prescriptions = await Prescription.find({ doctor: doctorId })
      .populate("patient", "name email")
      .populate("appointment", "appointmentDate")
      .sort({ prescriptionDate: -1 });

    res.json({ prescriptions });
  } catch (err) {
    next(err);
  }
};

/**
 * Get a single prescription by ID
 * @access Private
 */
export const getPrescriptionById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const prescription = await Prescription.findById(id)
      .populate("patient", "name email")
      .populate("doctor", "name specialization")
      .populate("appointment", "appointmentDate");

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    res.json({ prescription });
  } catch (err) {
    next(err);
  }
};

/**
 * Update prescription
 * @access Private - Doctor (creator only)
 */
export const updatePrescription = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { diagnosis, medications, notes } = req.body;
    
    const prescription = await Prescription.findById(id);

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    // Only the doctor who created it can update
    if (String(prescription.doctor) !== String(req.user._id) && 
        !req.user.roles.includes("superadmin")) {
      return res.status(403).json({ message: "Not authorized to update this prescription" });
    }

    const updated = await Prescription.findByIdAndUpdate(
      id,
      { diagnosis, medications, notes },
      { new: true }
    )
      .populate("patient", "name email")
      .populate("doctor", "name specialization")
      .populate("appointment", "appointmentDate");

    res.json({ 
      message: "Prescription updated successfully", 
      prescription: updated 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete prescription
 * @access Private - Doctor (creator)/Admin
 */
export const deletePrescription = async (req, res, next) => {
  try {
    const { id } = req.params;

    const prescription = await Prescription.findById(id);

    if (!prescription) {
      return res.status(404).json({ message: "Prescription not found" });
    }

    // Only the doctor who created it or admin can delete
    if (String(prescription.doctor) !== String(req.user._id) && 
        !req.user.roles.includes("superadmin")) {
      return res.status(403).json({ message: "Not authorized to delete this prescription" });
    }

    await Prescription.findByIdAndDelete(id);

    res.json({ message: "Prescription deleted successfully" });
  } catch (err) {
    next(err);
  }
};
