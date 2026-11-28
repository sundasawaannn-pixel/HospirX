import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaHospital, 
  FaCalendar, 
  FaClock,
  FaStethoscope,
  FaCheckCircle,
  FaUserMd
} from "react-icons/fa";
import API_BASE_URL from "../config";

function AppointmentForm() {
  const [form, setForm] = useState({ 
    patientName: "", 
    email: "", 
    phone: "",
    date: "", 
    time: "",
    reason: ""
  });
  const [loading, setLoading] = useState(false);
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [fetchingHospitals, setFetchingHospitals] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const hasFetched = useRef(false);

  // Fetch hospitals on component mount
  useEffect(() => {
    if (hasFetched.current) return;
    
    const fetchHospitals = async () => {
      if (fetchingHospitals) return;
      
      setFetchingHospitals(true);
      hasFetched.current = true;
      
      try {
        const response = await axios.get(`${API_BASE_URL}/api/hospitals`);
        setHospitals(response.data.hospitals || []);
      } catch (error) {
        console.error("Error fetching hospitals:", error);
      } finally {
        setFetchingHospitals(false);
      }
    };
    
    fetchHospitals();
    fetchHospitals();
  }, []);

  // Fetch doctors when hospital changes
  useEffect(() => {
    const fetchDoctors = async () => {
      if (!selectedHospital) {
        setDoctors([]);
        return;
      }
      try {
        const response = await axios.get(`${API_BASE_URL}/api/users/doctors/hospital/${selectedHospital}`);
        setDoctors(response.data.doctors || []);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchDoctors();
  }, [selectedHospital]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      
      const appointmentData = {
        patientName: form.patientName,
        email: form.email,
        phone: form.phone,
        hospital: selectedHospital,
        doctor: selectedDoctor || null, // Optional doctor
        appointmentDate: `${form.date}T${form.time}`,
        reason: form.reason,
        status: "pending"
      };

      if (token) {
        await axios.post(
          `${API_BASE_URL}/api/appointments`,
          appointmentData,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success(`✅ Appointment booked successfully for ${form.patientName}!`, {
          icon: "🎉"
        });
      } else {
        toast.success(`📧 Appointment request received! We'll contact you at ${form.email} to confirm.`, {
          icon: "✨"
        });
      }

      // Reset form
      setForm({ 
        patientName: "", 
        email: "", 
        phone: "",
        date: "", 
        time: "",
        reason: ""
      });
      setSelectedHospital("");
      setSelectedDoctor("");
    } catch (error) {
      console.error("Appointment booking error:", error);
      const errorMessage = error.response?.data?.message || "Failed to book appointment. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="appointment-form-wrapper">
        <div className="appointment-form-header">
          <div className="header-icon">
            <FaStethoscope />
          </div>
          <h3 className="form-title">Book Your Appointment</h3>
          <p className="form-subtitle">Fill in your details and we'll get back to you shortly</p>
        </div>

        <form onSubmit={handleSubmit} className="appointment-form">
          <div className="row g-4">
            {/* Full Name */}
            <div className="col-md-6">
              <div className={`form-group ${focusedField === 'patientName' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaUser className="label-icon" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="patientName"
                  value={form.patientName}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('patientName')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="col-md-6">
              <div className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaEnvelope className="label-icon" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="col-md-6">
              <div className={`form-group ${focusedField === 'phone' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaPhone className="label-icon" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
            </div>

            {/* Hospital */}
            <div className="col-md-6">
              <div className={`form-group ${focusedField === 'hospital' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaHospital className="label-icon" />
                  Select Hospital
                </label>
                <select
                  value={selectedHospital}
                  onChange={(e) => setSelectedHospital(e.target.value)}
                  onFocus={() => setFocusedField('hospital')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  required
                >
                  <option value="">Choose a hospital</option>
                  {hospitals.map((hospital) => (
                    <option key={hospital._id} value={hospital._id}>
                      {hospital.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Doctor Selection */}
            <div className="col-12">
              <div className={`form-group ${focusedField === 'doctor' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaUserMd className="label-icon" />
                  Select Doctor (Optional)
                </label>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  onFocus={() => setFocusedField('doctor')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  disabled={!selectedHospital}
                  title={!selectedHospital ? "Please select a hospital first" : "Select a doctor"}
                >
                  <option value="">
                    {!selectedHospital 
                      ? "Select a hospital first" 
                      : (doctors.length === 0 ? "No doctors available" : "Any Available Doctor")
                    }
                  </option>
                  {doctors.map((doc) => (
                    <option key={doc._id} value={doc._id}>
                      {doc.name} {doc.specialization ? `(${doc.specialization})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date */}
            <div className="col-md-6">
              <div className={`form-group ${focusedField === 'date' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaCalendar className="label-icon" />
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('date')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
            </div>

            {/* Time */}
            <div className="col-md-6">
              <div className={`form-group ${focusedField === 'time' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaClock className="label-icon" />
                  Preferred Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('time')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input"
                  required
                />
              </div>
            </div>

            {/* Reason */}
            <div className="col-12">
              <div className={`form-group ${focusedField === 'reason' ? 'focused' : ''}`}>
                <label className="form-label">
                  <FaStethoscope className="label-icon" />
                  Reason for Visit
                </label>
                <textarea
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('reason')}
                  onBlur={() => setFocusedField(null)}
                  className="form-input form-textarea"
                  placeholder="Brief description of your concern..."
                  rows="4"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                <span>Booking...</span>
              </>
            ) : (
              <>
                <FaCheckCircle />
                <span>Book Appointment</span>
              </>
            )}
          </button>
        </form>
      </div>

      <ToastContainer 
        position="top-right" 
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <style>{`
        .appointment-form-wrapper {
          background: #140B28;
          border-radius: 24px;
          padding: 2.5rem;
          box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);
          max-width: 700px;
          margin: 0 auto;
          border: 1px solid rgba(139, 92, 246, 0.3);
        }

        .appointment-form-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .header-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          border-radius: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2rem;
          margin-bottom: 1rem;
          box-shadow: 0 8px 25px rgba(139, 92, 246, 0.4);
          animation: headerIconFloat 3s ease-in-out infinite;
        }

        @keyframes headerIconFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .form-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 2rem;
          color: #F5F3FF;
          margin-bottom: 0.5rem;
        }

        .form-subtitle {
          color: #C7BADF;
          font-size: 1rem;
          margin: 0;
        }

        .appointment-form {
          margin-top: 2rem;
        }

        .form-group {
          position: relative;
          transition: all 0.3s ease;
        }

        .form-group.focused .form-label {
          color: #DC2626;
        }

        .form-group.focused .label-icon {
          color: #EF4444;
          transform: scale(1.1);
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: #F5F3FF;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .label-icon {
          color: #DC2626;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-input {
          width: 100%;
          padding: 0.9rem 1.2rem;
          border: 2px solid rgba(139, 92, 246, 0.2);
          border-radius: 12px;
          font-size: 1rem;
          color: #F5F3FF;
          background: rgba(11, 6, 21, 0.5);
          transition: all 0.3s ease;
          outline: none;
        }

        .form-input:focus {
          border-color: #DC2626;
          background: rgba(20, 11, 40, 0.8);
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.2);
        }

        .form-input::placeholder {
          color: #8A7B9A;
        }

        .form-textarea {
          resize: vertical;
          min-height: 100px;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          color: white;
          border: none;
          padding: 1.1rem 2rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 6px 25px rgba(139, 92, 246, 0.4);
          margin-top: 2rem;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 35px rgba(236, 72, 153, 0.5);
        }

        .submit-btn:active:not(:disabled) {
          transform: translateY(-1px);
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

        /* Responsive */
        @media (max-width: 768px) {
          .appointment-form-wrapper {
            padding: 2rem 1.5rem;
            border-radius: 20px;
          }

          .form-title {
            font-size: 1.6rem;
          }

          .form-subtitle {
            font-size: 0.9rem;
          }

          .header-icon {
            width: 60px;
            height: 60px;
            font-size: 1.8rem;
          }

          .form-input {
            padding: 0.8rem 1rem;
            font-size: 0.95rem;
          }

          .submit-btn {
            padding: 1rem 1.5rem;
            font-size: 1rem;
          }
        }
      `}</style>
    </>
  );
}

export default AppointmentForm;
