import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  FaCalendarAlt, 
  FaUserMd, 
  FaHospital, 
  FaClock, 
  FaCheckCircle, 
  FaTimesCircle,
  FaHourglassHalf,
  FaNotesMedical,
  FaPrescription,
  FaPills
} from 'react-icons/fa';
import API_BASE_URL from '../config';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PrescriptionDetailModal from './PrescriptionDetailModal';

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingPrescriptions, setLoadingPrescriptions] = useState(true);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      toast.error('Please login to access the dashboard');
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    const userId = parsedUser._id || parsedUser.id;
    fetchAppointments(userId, token);
    fetchPrescriptions(userId, token);
  }, [navigate]);

  const fetchAppointments = async (userId, token) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/appointments/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setAppointments(response.data.appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchPrescriptions = async (userId, token) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/prescriptions/patient/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPrescriptions(response.data.prescriptions || []);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
      // Don't show error toast for prescriptions as it's not critical
    } finally {
      setLoadingPrescriptions(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="status-badge success"><FaCheckCircle /> Confirmed</span>;
      case 'cancelled':
        return <span className="status-badge danger"><FaTimesCircle /> Cancelled</span>;
      case 'completed':
        return <span className="status-badge info"><FaCheckCircle /> Completed</span>;
      default:
        return <span className="status-badge warning"><FaHourglassHalf /> Pending</span>;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Navbar />
      
      <div className="dashboard-container">
        {/* Welcome Section */}
        <div className="welcome-banner">
          <div className="welcome-content">
            <h1>Welcome back, {user?.name}!</h1>
            <p>Manage your appointments and track your health journey.</p>
          </div>
          <div className="welcome-stats">
            <div className="stat-card">
              <h3>{appointments.length}</h3>
              <p>Total Appointments</p>
            </div>
            <div className="stat-card">
              <h3>{appointments.filter(a => a.status === 'confirmed').length}</h3>
              <p>Confirmed</p>
            </div>
          </div>
        </div>

        {/* Prescriptions Section */}
        <div className="prescriptions-section">
          <h2 className="section-title">
            <FaPrescription className="icon" /> My Prescriptions
          </h2>

          {loadingPrescriptions ? (
            <div className="loading-box">
              <div className="spinner-small"></div>
              <p>Loading prescriptions...</p>
            </div>
          ) : prescriptions.length === 0 ? (
            <div className="no-prescriptions">
              <FaPills className="empty-icon" />
              <h3>No prescriptions yet</h3>
              <p>Your prescriptions from doctors will appear here.</p>
            </div>
          ) : (
            <div className="prescriptions-grid">
              {prescriptions.map((prescription) => (
                <div 
                  key={prescription._id} 
                  className="prescription-card"
                  onClick={() => setSelectedPrescription(prescription)}
                >
                  <div className="prescription-header">
                    <div className="prescription-icon">
                      <FaPrescription />
                    </div>
                    <div className="prescription-info">
                      <h4>{prescription.diagnosis}</h4>
                      <p>
                        <FaUserMd /> Dr. {prescription.doctor?.name}
                      </p>
                    </div>
                  </div>

                  <div className="prescription-body">
                    <div className="medications-count">
                      <FaPills />
                      <span>{prescription.medications?.length || 0} Medication{prescription.medications?.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="prescription-date">
                      <FaCalendarAlt />
                      <span>{new Date(prescription.prescriptionDate || prescription.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="prescription-footer">
                    <button className="view-btn">
                      View Details →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Appointments List */}
        <div className="appointments-section">
          <h2 className="section-title">
            <FaCalendarAlt className="icon" /> Your Appointments
          </h2>

          {appointments.length === 0 ? (
            <div className="no-appointments">
              <FaCalendarAlt className="empty-icon" />
              <h3>No appointments yet</h3>
              <p>Book your first consultation with our expert doctors.</p>
              <button onClick={() => navigate('/#appointment')} className="btn-book">
                Book Now
              </button>
            </div>
          ) : (
            <div className="appointments-grid">
              {appointments.map((appointment) => (
                <div key={appointment._id} className="appointment-card">
                  <div className="card-header">
                    <span className="date">
                      <FaClock /> {formatDate(appointment.appointmentDate)}
                    </span>
                    {getStatusBadge(appointment.status)}
                  </div>
                  
                  <div className="card-body">
                    <div className="info-row">
                      <FaUserMd className="info-icon" />
                      <div>
                        <label>Doctor</label>
                        <h4>{appointment.doctor?.name || 'Not assigned'}</h4>
                      </div>
                    </div>
                    
                    <div className="info-row">
                      <FaHospital className="info-icon" />
                      <div>
                        <label>Hospital</label>
                        <h4>{appointment.hospital?.name || 'Online'}</h4>
                        <p>{appointment.hospital?.city}</p>
                      </div>
                    </div>

                    {appointment.reason && (
                      <div className="reason-box">
                        <FaNotesMedical className="reason-icon" />
                        <p>"{appointment.reason}"</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <PrescriptionDetailModal 
        isOpen={!!selectedPrescription}
        onClose={() => setSelectedPrescription(null)}
        prescription={selectedPrescription}
      />

      <Footer />
      <ToastContainer position="bottom-right" theme="colored" />

      <style>{`
        .dashboard-page {
          background-color: #f8f9fa;
          min-height: 100vh;
          padding-top: 80px;
        }

        .dashboard-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
        }

        .loading-screen {
          height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #f8f9fa;
        }

        .welcome-banner {
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          border-radius: 20px;
          padding: 3rem;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
          box-shadow: 0 10px 30px rgba(0, 102, 204, 0.2);
        }

        .welcome-content h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .welcome-content p {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .welcome-stats {
          display: flex;
          gap: 2rem;
        }

        .stat-card {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          padding: 1.5rem;
          border-radius: 15px;
          text-align: center;
          min-width: 120px;
        }

        .stat-card h3 {
          font-size: 2rem;
          margin-bottom: 0.25rem;
          font-weight: 700;
        }

        .stat-card p {
          font-size: 0.9rem;
          margin: 0;
          opacity: 0.9;
        }

        .section-title {
          font-size: 1.8rem;
          color: #2D3436;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .section-title .icon {
          color: #DC2626;
        }

        .appointments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        .appointment-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease;
          border: 1px solid #eee;
        }

        .appointment-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }

        .card-header {
          padding: 1.5rem;
          border-bottom: 1px solid #f0f0f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fafafa;
        }

        .date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: #2D3436;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .status-badge.success { background: #E6F9F0; color: #DC2626; }
        .status-badge.warning { background: #FFF4E5; color: #FFA502; }
        .status-badge.danger { background: #FFECEC; color: #FF4757; }
        .status-badge.info { background: #E8F4FF; color: #DC2626; }

        .card-body {
          padding: 1.5rem;
        }

        .info-row {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .info-icon {
          font-size: 1.5rem;
          color: #DC2626;
          margin-top: 0.2rem;
        }

        .info-row label {
          display: block;
          font-size: 0.85rem;
          color: #636E72;
          margin-bottom: 0.2rem;
        }

        .info-row h4 {
          margin: 0;
          font-size: 1.1rem;
          color: #2D3436;
          font-weight: 600;
        }

        .info-row p {
          margin: 0;
          font-size: 0.9rem;
          color: #636E72;
        }

        .reason-box {
          background: #F8F9FA;
          padding: 1rem;
          border-radius: 10px;
          display: flex;
          gap: 0.8rem;
          align-items: flex-start;
          margin-top: 1rem;
        }

        .reason-icon {
          color: #636E72;
          margin-top: 0.2rem;
        }

        .reason-box p {
          margin: 0;
          font-size: 0.95rem;
          color: #636E72;
          font-style: italic;
        }

        .no-appointments {
          text-align: center;
          padding: 4rem;
          background: white;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        .empty-icon {
          font-size: 4rem;
          color: #dfe6e9;
          margin-bottom: 1.5rem;
        }

        .no-appointments h3 {
          font-size: 1.5rem;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .no-appointments p {
          color: #636E72;
          margin-bottom: 2rem;
        }

        .btn-book {
          background: #DC2626;
          color: white;
          border: none;
          padding: 0.8rem 2rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-book:hover {
          background: #0052a3;
          transform: translateY(-2px);
        }

        .prescriptions-section {
          margin-bottom: 3rem;
        }

        .prescriptions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .prescription-card {
          background: #140B28;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(139, 92, 246, 0.2);
          transition: all 0.3s ease;
          border: 1px solid rgba(139, 92, 246, 0.3);
          cursor: pointer;
        }

        .prescription-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(236, 72, 153, 0.3);
          border-color: rgba(236, 72, 153, 0.4);
        }

        .prescription-header {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(139, 92, 246, 0.2);
          display: flex;
          gap: 1rem;
          align-items: start;
        }

        .prescription-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .prescription-info {
          flex: 1;
        }

        .prescription-info h4 {
          color: #F5F3FF;
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
        }

        .prescription-info p {
          color: #C7BADF;
          font-size: 0.9rem;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .prescription-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .medications-count,
        .prescription-date {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #C7BADF;
          font-size: 0.95rem;
        }

        .medications-count svg,
        .prescription-date svg {
          color: #DC2626;
          font-size: 1.1rem;
        }

        .prescription-footer {
          padding: 1rem 1.5rem;
          border-top: 1px solid rgba(139, 92, 246, 0.2);
        }

        .view-btn {
          width: 100%;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          color: white;
          border: none;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .view-btn:hover {
          background: linear-gradient(135deg, #DC2626, #EF4444);
          transform: translateY(-2px);
        }

        .no-prescriptions {
          text-align: center;
          padding: 3rem;
          background: #140B28;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(139, 92, 246, 0.2);
          border: 2px dashed rgba(139, 92, 246, 0.3);
        }

        .no-prescriptions .empty-icon {
          font-size: 3.5rem;
          color: rgba(139, 92, 246, 0.3);
          margin-bottom: 1rem;
        }

        .no-prescriptions h3 {
          color: #F5F3FF;
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
        }

        .no-prescriptions p {
          color: #C7BADF;
        }

        .loading-box {
          text-align: center;
          padding: 2rem;
          background: rgba(139, 92, 246, 0.05);
          border-radius: 12px;
          border: 1px dashed rgba(139, 92, 246, 0.3);
        }

        .spinner-small {
          width: 30px;
          height: 30px;
          border: 3px solid rgba(139, 92, 246, 0.2);
          border-top-color: #DC2626;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin: 0 auto 1rem;
        }

        .loading-box p {
          color: #C7BADF;
          margin: 0;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .welcome-banner {
            flex-direction: column;
            text-align: center;
            gap: 2rem;
          }

          .welcome-stats {
            width: 100%;
            justify-content: center;
          }

          .appointments-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default PatientDashboard;
