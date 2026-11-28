// backend/controllers/hospitalController.js
import Hospital from "../models/Hospital.js";
import User from "../models/User.js";

/**
 * Create hospital (superadmin)
 */
export const createHospital = async (req, res, next) => {
  try {
    const { name, address, city, phone, email, description } = req.body;
    
    if (!name || !address || !city) {
      return res.status(400).json({ message: "Name, address, and city are required" });
    }

    console.log('Create Hospital Request Body:', req.body);
    console.log('Create Hospital Request File:', req.file);

    const hospital = await Hospital.create({ 
      name, 
      address, 
      city, 
      phone, 
      email,
      description,
      image: req.file ? `/uploads/${req.file.filename}` : null
    });
    
    res.status(201).json({ 
      message: "Hospital created successfully", 
      hospital 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Get hospital detail
 */
export const getHospital = async (req, res, next) => {
  try {
    const hospital = await Hospital.findById(req.params.id).populate("adminUsers", "name email");
    if (!hospital) return res.status(404).json({ message: "Hospital not found" });
    res.json({ hospital });
  } catch (err) {
    next(err);
  }
};

/**
 * List hospitals (public)
 */
export const listHospitals = async (req, res, next) => {
  try {
    const hospitals = await Hospital.find().sort({ name: 1 });
    res.json({ hospitals });
  } catch (err) {
    next(err);
  }
};

/**
 * Update hospital (superadmin or hospital_admin)
 */
export const updateHospital = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    if (req.file) {
      updates.image = `/uploads/${req.file.filename}`;
    }
    
    const hospital = await Hospital.findByIdAndUpdate(id, updates, { new: true });
    if (!hospital) return res.status(404).json({ message: "Hospital not found" });
    
    res.json({ 
      message: "Hospital updated successfully", 
      hospital 
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete (archive) hospital (superadmin)
 */
export const deleteHospital = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Hospital.findByIdAndDelete(id);
    // unlink admins or set their hospital=null
    await User.updateMany({ hospital: id }, { $unset: { hospital: "" } });
    res.json({ message: "Hospital removed" });
  } catch (err) {
    next(err);
  }
};
