import Appointment from "../models/Appointment.js";
import Hospital from "../models/Hospital.js";
import User from "../models/User.js";

/**
 * Create a new appointment
 */
export const createAppointment = async (req, res, next) => {
  try {
    const { hospital, doctor, appointmentDate, reason, patientName, email, phone } = req.body;

    // Validate hospital exists
    const hospitalExists = await Hospital.findById(hospital);
    if (!hospitalExists) {
      return res.status(404).json({ message: "Hospital not found" });
    }

    // If doctor is specified, validate
    if (doctor) {
      const doctorExists = await User.findById(doctor);
      if (!doctorExists || !doctorExists.roles.includes("doctor")) {
        return res.status(404).json({ message: "Doctor not found" });
      }
    }

    const patientId = req.user ? (req.user._id || req.user.id) : null;

    const appointment = await Appointment.create({
      patient: patientId,
      hospital,
      doctor,
      appointmentDate,
      reason,
      patientName,
      email: email.toLowerCase(),
      phone,
      status: "pending"
    });

    res.status(201).json({ 
      message: "Appointment created successfully", 
      appointment 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get all appointments (Admin)
 */
export const getAllAppointments = async (req, res, next) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name email")
      .populate("hospital", "name city")
      .populate("doctor", "name")
      .sort({ createdAt: -1 });

    res.json({ appointments });
  } catch (err) {
    next(err);
  }
};

/**
 * Get appointments for a specific user
 */
export const getAppointmentsForUser = async (req, res, next) => {
  try {
    const { userId } = req.params;
    
    // Users can only see their own appointments unless they're admin
    // Validating against both _id (from DB) and id (from JWT)
    const requesterId = req.user._id || req.user.id;

    if (String(requesterId) !== userId && 
        !req.user.roles.includes("superadmin") &&
        !req.user.roles.includes("hospital_admin") &&
        !req.user.roles.includes("doctor")) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // If user is a patient, show their appointments (by ID or email for guest bookings)
    // If user is a doctor, show appointments where they are the assigned doctor OR the patient
    const filter = { 
      $or: [
        { patient: userId },
        { email: req.user.email.toLowerCase() } 
      ] 
    };
    
    // Check if the requested userId matches the logged-in user (already verified above)
    // If the logged-in user is a doctor, also include appointments where they are the doctor
    if (req.user.roles.includes("doctor")) {
      filter.$or.push({ doctor: userId });
    }

    console.log("DEBUG: getAppointmentsForUser");
    console.log("User roles:", req.user.roles);
    console.log("User ID (param):", userId);
    console.log("Filter:", JSON.stringify(filter, null, 2));

    const appointments = await Appointment.find(filter)
      .populate("hospital", "name city")
      .populate("doctor", "name")
      .populate("patient", "name email phone") // Populate patient info for doctors
      .sort({ appointmentDate: -1 });

    console.log("Found appointments:", appointments.length);

    res.json({ appointments });
  } catch (err) {
    next(err);
  }
};

/**
 * Get single appointment by ID
 */
export const getAppointmentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const appointment = await Appointment.findById(id)
      .populate("patient", "name email phone")
      .populate("hospital", "name city address")
      .populate("doctor", "name");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ appointment });
  } catch (err) {
    next(err);
  }
};

/**
 * List appointments by date/hospital/doctor
 */
export const listAppointmentsByDate = async (req, res, next) => {
  try {
    const { date, hospital, doctor, status } = req.query;
    const filter = {};

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      filter.appointmentDate = { $gte: startDate, $lt: endDate };
    }
    if (hospital) filter.hospital = hospital;
    if (doctor) filter.doctor = doctor;
    if (status) filter.status = status;

    const appointments = await Appointment.find(filter)
      .populate("patient", "name email")
      .populate("hospital", "name")
      .populate("doctor", "name")
      .sort({ appointmentDate: 1 });

    res.json({ appointments });
  } catch (err) {
    next(err);
  }
};

/**
 * Update appointment
 */
export const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      updates,
      { new: true }
    ).populate("patient hospital doctor");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ 
      message: "Appointment updated successfully", 
      appointment 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Update appointment status
 */
export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ["pending", "confirmed", "completed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        message: `Invalid status. Must be one of: ${validStatuses.join(", ")}` 
      });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("patient hospital doctor");

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ 
      message: "Appointment status updated successfully", 
      appointment 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete appointment
 */
export const deleteAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByIdAndDelete(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.json({ message: "Appointment deleted successfully" });
  } catch (err) {
    next(err);
  }
};
