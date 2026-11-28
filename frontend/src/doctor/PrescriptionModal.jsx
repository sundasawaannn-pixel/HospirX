// frontend/src/doctor/PrescriptionModal.jsx
import React, { useState } from 'react';
import { FaTimes, FaPrescription, FaPlus, FaTrash, FaSave } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import API_BASE_URL from '../config';

function PrescriptionModal({ isOpen, onClose, appointment, onSuccess }) {
  const [formData, setFormData] = useState({
    diagnosis: '',
    notes: '',
    medications: [
      {
        name: '',
        dosage: '',
        frequency: '',
        duration: ''
      }
    ]
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMedicationChange = (index, field, value) => {
    const newMedications = [...formData.medications];
    newMedications[index][field] = value;
    setFormData({ ...formData, medications: newMedications });
  };

  const addMedication = () => {
    setFormData({
      ...formData,
      medications: [
        ...formData.medications,
        {          name: '',
          dosage: '',
          frequency: '',
          duration: ''
        }
      ]
    });
  };

  const removeMedication = (index) => {
    const newMedications = formData.medications.filter((_, i) => i !== index);
    setFormData({ ...formData, medications: newMedications });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('=== Prescription Form Submit ===');
    console.log('Appointment object:', appointment);
    console.log('Form data:', formData);
    
    // Frontend validation
    const validMedications = formData.medications.filter(m => m.name && m.dosage && m.frequency && m.duration);
    
    console.log('Valid medications:', validMedications);
    
    if (!formData.diagnosis.trim()) {
      toast.error('Please enter a diagnosis');
      return;
    }
    
    if (validMedications.length === 0) {
      toast.error('Please add at least one complete medication with all details');
      return;
    }
    
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      
      // Check patient field - handle null case by looking up patient by email
      let patientId = appointment.patient?._id || appointment.patient || appointment.patientId;
      
      console.log('Initial Patient ID:', patientId);
      
      // If patient is null, try to find patient by email
      if (!patientId && appointment.email) {
        console.log('Patient ID is null, looking up by email:', appointment.email);
        try {
          const userResponse = await axios.get(
            `${API_BASE_URL}/api/users/email/${appointment.email}`,
            {
              headers: { Authorization: `Bearer ${token}` }
            }
          );
          patientId = userResponse.data.user?._id;
          console.log('Found patient by email:', patientId);
        } catch (emailError) {
          console.error('Could not find patient by email:', emailError);
          toast.error('Patient account not found. Please ask the patient to register first.');
          setLoading(false);
          return;
        }
      }
      
      if (!patientId) {
        console.error('PATIENT ID MISSING!', appointment);
        toast.error('Patient information is missing. Please contact support.');
        setLoading(false);
        return;
      }
      
      // Get doctor ID from logged-in user
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : null;
      const doctorId = user?._id || user?.id;
      
      console.log('Doctor ID:', doctorId);
      
      if (!doctorId) {
        toast.error('Doctor information is missing. Please log in again.');
        setLoading(false);
        return;
      }
      
      const prescriptionData = {
        doctor: doctorId,
        patient: patientId,
        appointment: appointment._id,
        diagnosis: formData.diagnosis,
        medications: validMedications,
        notes: formData.notes
      };
      
      console.log('Sending prescription data:', prescriptionData);

      const response = await axios.post(
        `${API_BASE_URL}/api/prescriptions`,
        prescriptionData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );

      console.log('Success response:', response.data);
      toast.success('Prescription created successfully!');
      
      // Reset form
      setFormData({
        diagnosis: '',
        notes: '',
        medications: [{ name: '', dosage: '', frequency: '', duration: '' }]
      });
      
      if (onSuccess) onSuccess();
      onClose();
    } catch (error) {
      console.error('Error creating prescription:', error);
      console.error('Error response:', error.response?.data);
      toast.error(error.response?.data?.message || 'Failed to create prescription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="prescription-modal-overlay" onClick={onClose}>
        <div className="prescription-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="header-icon">
              <FaPrescription />
            </div>
            <div>
              <h3>Write Prescription</h3>
              <p>For {appointment.patientName}</p>
            </div>
            <button className="close-btn" onClick={onClose}>
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="prescription-form">
            {/* Diagnosis */}
            <div className="form-group">
              <label>Diagnosis *</label>
              <input
                type="text"
                name="diagnosis"
                value={formData.diagnosis}
                onChange={handleChange}
                placeholder="Enter diagnosis"
                required
              />
            </div>

            {/* Medications */}
            <div className="medications-section">
              <div className="section-header">
                <h4>Medications</h4>
                <button type="button" className="add-btn" onClick={addMedication}>
                  <FaPlus /> Add Medication
                </button>
              </div>

              {formData.medications.map((med, index) => (
                <div key={index} className="medication-card">
                  <div className="medication-header">
                    <span>Medication #{index + 1}</span>
                    {formData.medications.length > 1 && (
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeMedication(index)}
                      >
                        <FaTrash />
                      </button>
                    )}
                  </div>

                  <div className="medication-grid">
                    <div className="form-field">
                      <label>Medicine Name *</label>
                      <input
                        type="text"
                        value={med.name}
                        onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                        placeholder="e.g., Paracetamol"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label>Dosage *</label>
                      <input
                        type="text"
                        value={med.dosage}
                        onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                        placeholder="e.g., 500mg"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label>Frequency *</label>
                      <input
                        type="text"
                        value={med.frequency}
                        onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                        placeholder="e.g., 3 times daily"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label>Duration *</label>
                      <input
                        type="text"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                        placeholder="e.g., 5 days"
                        required
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Notes */}
            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any additional instructions for the patient..."
                rows="3"
              />
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  <span>Creating Prescription...</span>
                </>
              ) : (
                <>
                  <FaSave />
                  <span>Save Prescription</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        .prescription-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 1rem;
        }

        .prescription-modal {
          background: #140B28;
          border-radius: 20px;
          width: 100%;
          max-width: 800px;
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid rgba(139, 92, 246, 0.3);
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 2rem;
          border-bottom: 1px solid rgba(139, 92, 246, 0.2);
          position: sticky;
          top: 0;
          background: #140B28;
          z-index: 10;
        }

        .header-icon {
          width: 60px;
          height: 60px;
          background: #DC2626;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          color: white;
          box-shadow: 0 8px 20px rgba(220, 38, 38, 0.4);
        }

        .modal-header h3 {
          color: #F5F3FF;
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .modal-header p {
          color: #C7BADF;
          margin: 0.25rem 0 0 0;
          font-size: 0.9rem;
        }

        .modal-header > div {
          flex: 1;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.3);
          border-radius: 10px;
          color: #C7BADF;
          font-size: 1.2rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          background: rgba(236, 72, 153, 0.2);
          color: #DC2626;
          transform: rotate(90deg);
        }

        .prescription-form {
          padding: 2rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          color: #F5F3FF;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(11, 6, 21, 0.5);
          border: 2px solid rgba(139, 92, 246, 0.2);
          border-radius: 10px;
          color: #F5F3FF;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #DC2626;
          background: rgba(20, 11, 40, 0.8);
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #8A7B9A;
        }

        .medications-section {
          margin: 2rem 0;
        }

        .section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .section-header h4 {
          color: #F5F3FF;
          margin: 0;
          font-size: 1.2rem;
        }

        .add-btn {
          background: linear-gradient(135deg, #DC2626, #EF4444);
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(139, 92, 246, 0.4);
        }

        .medication-card {
          background: rgba(11, 6, 21, 0.3);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1rem;
        }

        .medication-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .medication-header span {
          color: #EF4444;
          font-weight: 600;
        }

        .remove-btn {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 0.4rem 0.8rem;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .remove-btn:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .medication-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }

        .form-field label {
          display: block;
          color: #C7BADF;
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 0.4rem;
        }

        .form-field input {
          width: 100%;
          padding: 0.65rem 0.9rem;
          background: rgba(11, 6, 21, 0.5);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 8px;
          color: #F5F3FF;
          font-size: 0.95rem;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 1.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.4);
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(236, 72, 153, 0.5);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .medication-grid {
            grid-template-columns: 1fr;
          }

          .modal-header {
            padding: 1.5rem;
          }

          .prescription-form {
            padding: 1.5rem;
          }
        }
      `}</style>
    </>
  );
}

export default PrescriptionModal;
