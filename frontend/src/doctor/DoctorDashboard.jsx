import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { 
  FaCalendarAlt,
  FaUsers,
  FaCheckCircle,
  FaClock,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaUserMd,
  FaHome,
  FaPrescription,
  FaCamera
} from 'react-icons/fa';
import API_BASE_URL from '../config';
import PrescriptionModal from './PrescriptionModal';

function DoctorDashboard() {
  const [stats, setStats] = useState({
    totalAppointments: 0,
    todayAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0
  });
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [prescriptionModal, setPrescriptionModal] = useState({ isOpen: false, appointment: null });
  const [avatarUrl, setAvatarUrl] = useState(null);
  const fileInputRef = React.useRef(null);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    // Check if user is doctor
    if (!user.roles?.includes('doctor') && user.role !== 'doctor') {
      navigate('/');
      return;
    }
    fetchDoctorData();
    // Load avatar from user data
    if (user.avatarUrl) setAvatarUrl(user.avatarUrl);
  }, [navigate]);

  const fetchDoctorData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      // Get doctor's appointments
      const userId = user.id || user._id;
      if (!userId) {
        console.error("User ID missing from local storage");
        return;
      }
      const response = await axios.get(`${API_BASE_URL}/api/appointments/user/${userId}`, config);
      const allAppointments = response.data.appointments || [];

      const today = new Date().toDateString();
      const todayAppts = allAppointments.filter(a => 
        new Date(a.appointmentDate).toDateString() === today
      );
      const pending = allAppointments.filter(a => a.status === 'pending');
      const completed = allAppointments.filter(a => a.status === 'completed');

      setStats({
        totalAppointments: allAppointments.length,
        todayAppointments: todayAppts.length,
        pendingAppointments: pending.length,
        completedAppointments: completed.length
      });

      // Show recent appointments
      setAppointments(allAppointments.sort((a, b) => new Date(b.appointmentDate) - new Date(a.appointmentDate)));

    } catch (error) {
      console.error('Error fetching doctor data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appointmentId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      await axios.put(
        `${API_BASE_URL}/api/appointments/${appointmentId}/status`,
        { status: newStatus },
        config
      );

      toast.success(`Appointment ${newStatus} successfully!`);
      fetchDoctorData();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update appointment status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // Get user ID securely (handle both _id and id)
    const userId = user._id || user.id;
    
    if (!userId) {
      console.error('User ID is missing from user object:', user);
      toast.error('User validation failed. Please log out and log in again.');
      return;
    }

    const formData = new FormData();
    formData.append('avatar', file);
    
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(
        `${API_BASE_URL}/api/users/${userId}/avatar`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      const newUrl = res.data.avatarUrl;
      setAvatarUrl(newUrl);
      
      // Update localStorage
      const updatedUser = { ...user, avatarUrl: newUrl };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      toast.success('Profile image updated!');
    } catch (err) {
      toast.error('Failed to upload image');
      console.error(err);
    }
  };

  const statCards = [
    { title: 'Total Appointments', value: stats.totalAppointments, icon: FaCalendarAlt, color: '#DC2626' },
    { title: "Today's Appointments", value: stats.todayAppointments, icon: FaClock, color: '#DC2626' },
    { title: 'Pending', value: stats.pendingAppointments, icon: FaClock, color: '#DC2626' },
    { title: 'Completed', value: stats.completedAppointments, icon: FaCheckCircle, color: '#DC2626' }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div className="doctor-loading">
        <div className="spinner-large"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <>
      <div className="doctor-dashboard-page">
      {/* Sidebar */}
      <div className={`doctor-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="doctor-logo">
            <FaUserMd />
            <h2>Doctor Panel</h2>
          </div>
          <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
            <FaTimes />
          </button>
        </div>
        
        <div className="doctor-profile">
          <div className="profile-avatar" onClick={() => fileInputRef.current?.click()} style={{ cursor: 'pointer', position: 'relative' }}>
            {avatarUrl ? (
              <img src={avatarUrl.startsWith('http') ? avatarUrl : `${API_BASE_URL}${avatarUrl}`} alt="Doctor" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
            ) : (
              <FaUserMd />
            )}
            <div className="camera-overlay">
              <FaCamera />
            </div>
          </div>
          <input type="file" ref={fileInputRef} onChange={handleAvatarUpload} accept="image/*" style={{ display: 'none' }} />
          <h3>Dr. {user.name}</h3>
          <p>{user.specialization || 'General Physician'}</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.6, marginTop: '0.5rem' }}>Click photo to change</p>
        </div>

        <nav className="sidebar-nav">
          <a href="/doctor/dashboard" className="nav-item active">
            <FaUserMd /> My Dashboard
          </a>
          <a href="/" className="nav-item">
            <FaHome /> Back to Site
          </a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="doctor-main">
        {/* Top Bar */}
        <div className="doctor-topbar">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
            <FaBars />
          </button>
          <h1>Doctor Dashboard</h1>
          <button className="logout-btn-mobile" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>

        {/* Content */}
        <div className="doctor-content">
          <div className="welcome-section">
            <h2>Welcome back, Dr. {user.name}!</h2>
            <p>Here are your appointments</p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card" style={{ '--card-color': stat.color }}>
                  <div className="stat-icon"><Icon /></div>
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-title">{stat.title}</p>
                </div>
              );
            })}
          </div>

          {/* Appointments List */}
          {/* Appointments List */}
          {/* Confirmed Appointments Section (Top Priority) */}
          <div className="appointments-section" style={{ marginBottom: '2rem' }}>
            <h3>Confirmed Appointments</h3>
            {appointments.filter(a => a.status === 'confirmed').length > 0 ? (
              <div className="appointments-table">
                {appointments
                  .filter(a => a.status === 'confirmed')
                  .map((appointment) => (
                  <div key={appointment._id} className="appointment-card" style={{ borderLeft: '4px solid #DC2626' }}>
                    <div className="appointment-header">
                      <div className="patient-info">
                        <FaUsers className="patient-icon" style={{ background: '#DC2626' }} />
                        <div>
                          <h4>{appointment.patientName}</h4>
                          <p>{appointment.email}</p>
                        </div>
                      </div>
                      <span className="status-badge status-confirmed">Confirmed</span>
                    </div>
                    
                    <div className="appointment-details">
                      <div className="detail-item">
                        <FaCalendarAlt />
                        <span>{formatDate(appointment.appointmentDate)}</span>
                      </div>
                      {appointment.reason && (
                        <div className="detail-item">
                          <strong>Reason:</strong> {appointment.reason}
                        </div>
                      )}
                    </div>

                    <div className="appointment-actions">
                      <button 
                        className="btn-complete"
                        onClick={() => handleStatusUpdate(appointment._id, 'completed')}
                      >
                        <FaCheckCircle /> Mark Complete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <FaCalendarAlt />
                <p>No confirmed appointments yet</p>
              </div>
            )}
          </div>

          {/* Pending Requests Section */}
          <div className="appointments-section">
            <h3>Pending Requests</h3>
            {appointments.filter(a => a.status === 'pending').length > 0 ? (
              <div className="appointments-table">
                {appointments
                  .filter(a => a.status === 'pending')
                  .map((appointment) => (
                  <div key={appointment._id} className="appointment-card" style={{ borderLeft: '4px solid #DC2626' }}>
                    <div className="appointment-header">
                      <div className="patient-info">
                        <FaUsers className="patient-icon" style={{ background: '#DC2626' }} />
                        <div>
                          <h4>{appointment.patientName}</h4>
                          <p>{appointment.email}</p>
                        </div>
                      </div>
                      <span className="status-badge status-pending">Pending</span>
                    </div>
                    
                    <div className="appointment-details">
                      <div className="detail-item">
                        <FaCalendarAlt />
                        <span>{formatDate(appointment.appointmentDate)}</span>
                      </div>
                      {appointment.reason && (
                        <div className="detail-item">
                          <strong>Reason:</strong> {appointment.reason}
                        </div>
                      )}
                    </div>

                    <div className="appointment-actions">
                      <button 
                        className="btn-confirm"
                        onClick={() => handleStatusUpdate(appointment._id, 'confirmed')}
                      >
                        <FaCheckCircle /> Confirm
                      </button>
                      <button 
                        className="btn-cancel"
                        onClick={() => handleStatusUpdate(appointment._id, 'cancelled')}
                      >
                        <FaTimes /> Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <FaClock />
                <p>No new appointment requests</p>
              </div>
            )}
          </div>

          {/* Completed Appointments Section */}
          <div className="appointments-section" style={{ marginTop: '2rem' }}>
            <h3>Completed Appointments</h3>
            {appointments.filter(a => a.status === 'completed').length > 0 ? (
              <div className="appointments-table">
                {appointments
                  .filter(a => a.status === 'completed')
                  .map((appointment) => (
                  <div key={appointment._id} className="appointment-card completed-card">
                    <div className="appointment-header">
                      <div className="patient-info">
                        <FaUsers className="patient-icon" style={{ background: '#DC2626' }} />
                        <div>
                          <h4>{appointment.patientName}</h4>
                          <p>{appointment.email}</p>
                        </div>
                      </div>
                      <span className="status-badge status-completed">
                        Completed
                      </span>
                    </div>
                    
                    <div className="appointment-details">
                      <div className="detail-item">
                        <FaCalendarAlt />
                        <span>{formatDate(appointment.appointmentDate)}</span>
                      </div>
                      <div className="detail-item">
                        <FaCheckCircle />
                        <span>Completed on {new Date(appointment.updatedAt || Date.now()).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="appointment-actions">
                      <button 
                        className="btn-prescription"
                        onClick={() => setPrescriptionModal({ isOpen: true, appointment })}
                      >
                        <FaPrescription /> Write Prescription
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <FaCheckCircle />
                <p>No completed appointments yet</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .doctor-dashboard-page {
          display: flex;
          min-height: 100vh;
          background: #F8F9FA;
        }

        .doctor-sidebar {
          width: 280px;
          background: linear-gradient(180deg, #0f766e 0%, #134e4a 100%);
          position: fixed;
          left: 0;
          top: 0;
          height: 100vh;
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
          transition: transform 0.3s ease;
          z-index: 1000;
        }

        .sidebar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .doctor-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: white;
        }

        .doctor-logo svg {
          font-size: 2rem;
          color: #DC2626;
        }

        .doctor-logo h2 {
          font-size: 1.5rem;
          font-weight: 800;
          margin: 0;
        }

        .close-sidebar {
          display: none;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1.2rem;
        }

        .doctor-profile {
          background: rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
          border-radius: 16px;
          text-align: center;
          margin-bottom: 2rem;
        }

        .profile-avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem;
          font-size: 2.5rem;
          color: white;
          overflow: hidden;
          position: relative;
        }

        .camera-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 50%;
          background: rgba(0,0,0,0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          font-size: 1rem;
        }

        .profile-avatar:hover .camera-overlay {
          opacity: 1;
        }

        .doctor-profile h3 {
          color: white;
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .doctor-profile p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.9rem;
          margin: 0;
        }

        .sidebar-nav {
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          border-radius: 12px;
          margin-bottom: 0.5rem;
          transition: all 0.3s ease;
        }

        .nav-item:hover,
        .nav-item.active {
          background: rgba(220, 38, 38, 0.2);
          color: white;
        }

        .logout-btn,
        .logout-btn-mobile {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
          border: none;
          padding: 1rem;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .logout-btn:hover {
          transform: translateY(-2px);
        }

        .doctor-main {
          flex: 1;
          margin-left: 280px;
          transition: margin-left 0.3s ease;
        }

        .doctor-topbar {
          background: white;
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .menu-btn {
          display: none;
          background: #F8F9FA;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1.2rem;
        }

        .doctor-topbar h1 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #2D3436;
          margin: 0;
        }

        .logout-btn-mobile {
          display: none;
        }

        .doctor-content {
          padding: 2rem;
        }

        .welcome-section {
          margin-bottom: 2rem;
        }

        .welcome-section h2 {
          font-size: 2rem;
          font-weight: 800;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .welcome-section p {
          color: #636E72;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 1.75rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          text-align: center;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          background: var(--card-color);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.8rem;
          margin: 0 auto 1rem;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 800;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .stat-title {
          color: #636E72;
          font-size: 0.95rem;
          font-weight: 600;
          margin: 0;
        }

        .appointments-section {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .appointments-section h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1.5rem;
        }

        .appointments-table {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .appointment-card {
          background: #F8F9FA;
          border-radius: 12px;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }

        .appointment-card:hover {
          background: #E9ECEF;
        }

        .appointment-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .patient-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .patient-icon {
          width: 40px;
          height: 40px;
          background: #DC2626;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          padding: 10px;
        }

        .patient-info h4 {
          font-size: 1.1rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 0.25rem;
        }

        .patient-info p {
          font-size: 0.85rem;
          color: #636E72;
          margin: 0;
        }

        .status-badge {
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: capitalize;
        }

        .status-pending { background: #fef3c7; color: #92400e; }
        .status-confirmed { background: #dbeafe; color: #1e40af; }
        .status-completed { background: #d1fae5; color: #065f46; }
        .status-cancelled { background: #fee2e2; color: #991b1b; }

        .appointment-details {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #636E72;
          font-size: 0.95rem;
        }

        .detail-item svg {
          color: #DC2626;
        }

        .appointment-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .btn-confirm,
        .btn-cancel,
        .btn-complete {
          flex: 1;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .btn-confirm {
          background: #DC2626;
          color: white;
        }

        .btn-confirm:hover {
          background: #B91C1C;
        }

        .btn-cancel {
          background: #ef4444;
          color: white;
        }

        .btn-cancel:hover {
          background: #dc2626;
        }

        .btn-complete {
          background: #3b82f6;
          color: white;
        }

        .btn-complete:hover {
          background: #2563eb;
        }

        .btn-prescription {
          flex: 1;
          padding: 0.75rem 1rem;
          border: none;
          border-radius: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.95rem;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          color: white;
          box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
        }

        .btn-prescription:hover {
          background: linear-gradient(135deg, #DC2626, #EF4444);
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(236, 72, 153, 0.4);
        }

        .empty-state {
          text-align: center;
          padding: 3rem;
          color: #636E72;
        }

        .empty-state svg {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.3;
        }

        .doctor-loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }

        .spinner-large {
          width: 60px;
          height: 60px;
          border: 5px solid #E9ECEF;
          border-top-color: #DC2626;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 1rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .doctor-sidebar {
            transform: translateX(-100%);
          }

          .doctor-sidebar.open {
            transform: translateX(0);
          }

          .close-sidebar {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .doctor-main {
            margin-left: 0;
          }

          .menu-btn {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .logout-btn {
            display: none;
          }

          .logout-btn-mobile {
            display: flex;
            padding: 0.75rem;
          }

          .doctor-content {
            padding: 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .appointment-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>

    <PrescriptionModal 
      isOpen={prescriptionModal.isOpen}
      onClose={() => setPrescriptionModal({ isOpen: false, appointment: null })}
      appointment={prescriptionModal.appointment}
      onSuccess={fetchDoctorData}
    />
  </>
  );
}

export default DoctorDashboard;
