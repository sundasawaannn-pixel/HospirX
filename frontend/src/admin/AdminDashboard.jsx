import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { 
  FaHospital,
  FaCalendarAlt,
  FaUsers,
  FaUserMd,
  FaArrowUp,
  FaClock,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaTachometerAlt
} from 'react-icons/fa';
import API_BASE_URL from '../config';

function AdminDashboard() {
  const [stats, setStats] = useState({
    hospitals: 0,
    appointments: 0,
    users: 0,
    doctors: 0,
    todayAppointments: 0,
    pendingAppointments: 0
  });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is admin
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userRole = user.role || (user.roles && user.roles[0]);
    
    if (!userRole || 
        (userRole !== 'superadmin' && 
         userRole !== 'hospital_admin' && 
         userRole !== 'doctor')) {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [navigate]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      const [hospitalsRes, appointmentsRes, usersRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/hospitals`, config),
        axios.get(`${API_BASE_URL}/api/appointments`, config),
        axios.get(`${API_BASE_URL}/api/users`, config)
      ]);

      const hospitals = hospitalsRes.data.hospitals || [];
      const appointments = appointmentsRes.data.appointments || [];
      const users = usersRes.data.users || [];

      const doctors = users.filter(u => u.roles?.includes('doctor'));
      const today = new Date().toDateString();
      const todayAppts = appointments.filter(a => 
        new Date(a.appointmentDate).toDateString() === today
      );
      const pending = appointments.filter(a => a.status === 'pending');

      setStats({
        hospitals: hospitals.length,
        appointments: appointments.length,
        users: users.length,
        doctors: doctors.length,
        todayAppointments: todayAppts.length,
        pendingAppointments: pending.length
      });

      const recent = appointments
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
      setRecentAppointments(recent);

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const statCards = [
    { title: 'Total Hospitals', value: stats.hospitals, icon: FaHospital, color: '#DC2626', trend: '+12%' },
    { title: 'Total Appointments', value: stats.appointments, icon: FaCalendarAlt, color: '#DC2626', trend: '+8%' },
    { title: 'Total Users', value: stats.users, icon: FaUsers, color: '#DC2626', trend: '+15%' },
    { title: 'Total Doctors', value: stats.doctors, icon: FaUserMd, color: '#DC2626', trend: '+5%' }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner-large"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      {/* Sidebar */}
      <div className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="admin-logo">
            <FaTachometerAlt />
            <h2>Admin Panel</h2>
          </div>
          <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
            <FaTimes />
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <Link to="/admin/dashboard" className="nav-item active">
            <FaTachometerAlt /> Dashboard
          </Link>
          <Link to="/admin/hospitals" className="nav-item">
            <FaHospital /> Manage Hospitals
          </Link>
          <Link to="/admin/users" className="nav-item">
            <FaUsers /> Manage Users
          </Link>
          <Link to="/" className="nav-item">
            <FaHospital /> Back to Site
          </Link>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="admin-main">
        {/* Top Bar */}
        <div className="admin-topbar">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
            <FaBars />
          </button>
          <h1>Admin Dashboard</h1>
          <button className="logout-btn-mobile" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>

        {/* Content */}
        <div className="admin-content">
          <div className="welcome-section">
            <h2>Welcome back!</h2>
            <p>Here's what's happening today</p>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="stat-card" style={{ '--card-color': stat.color }}>
                  <div className="stat-header">
                    <div className="stat-icon"><Icon /></div>
                    <span className="trend"><FaArrowUp /> {stat.trend}</span>
                  </div>
                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-title">{stat.title}</p>
                </div>
              );
            })}
          </div>

          {/* Quick Stats */}
          <div className="quick-stats">
            <div className="quick-stat-card" style={{ '--stat-color': '#DC2626' }}>
              <h4>{stats.todayAppointments}</h4>
              <p>Today's Appointments</p>
            </div>
            <div className="quick-stat-card" style={{ '--stat-color': '#DC2626' }}>
              <h4>{stats.pendingAppointments}</h4>
              <p>Pending Appointments</p>
            </div>
          </div>

          {/* Recent Appointments */}
          <div className="recent-section">
            <h3>Recent Appointments</h3>
            {recentAppointments.length > 0 ? (
              <div className="appointments-list">
                {recentAppointments.map((appointment) => (
                  <div key={appointment._id} className="appointment-item">
                    <div className="appointment-info">
                      <h4>{appointment.patientName}</h4>
                      <p>{appointment.email}</p>
                    </div>
                    <div className="appointment-meta">
                      <span className="date">{formatDate(appointment.appointmentDate)}</span>
                      <span className={`status status-${appointment.status}`}>{appointment.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <FaCalendarAlt />
                <p>No recent appointments</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .admin-dashboard-page {
          display: flex;
          min-height: 100vh;
          background: #F8F9FA;
        }

        .admin-sidebar {
          width: 280px;
          background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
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

        .admin-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: white;
        }

        .admin-logo svg {
          font-size: 2rem;
          color: #DC2626;
        }

        .admin-logo h2 {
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

        .admin-main {
          flex: 1;
          margin-left: 280px;
          transition: margin-left 0.3s ease;
        }

        .admin-topbar {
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

        .admin-topbar h1 {
          font-size: 1.8rem;
          font-weight: 800;
          color: #2D3436;
          margin: 0;
        }

        .logout-btn-mobile {
          display: none;
        }

        .admin-content {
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
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          border-radius: 16px;
          padding: 1.75rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border-left: 4px solid var(--card-color);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .stat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          background: var(--card-color);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
        }

        .trend {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.85rem;
          font-weight: 700;
          padding: 0.4rem 0.75rem;
          border-radius: 20px;
          background: #d1fae5;
          color: #065f46;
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

        .quick-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .quick-stat-card {
          background: var(--stat-color);
          border-radius: 16px;
          padding: 1.5rem;
          color: white;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        }

        .quick-stat-card h4 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .quick-stat-card p {
          font-size: 0.95rem;
          opacity: 0.9;
          margin: 0;
        }

        .recent-section {
          background: white;
          border-radius: 16px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }

        .recent-section h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1.5rem;
        }

        .appointments-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .appointment-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem;
          background: #F8F9FA;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .appointment-item:hover {
          background: #E9ECEF;
        }

        .appointment-info h4 {
          font-size: 1rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 0.25rem;
        }

        .appointment-info p {
          font-size: 0.85rem;
          color: #636E72;
          margin: 0;
        }

        .appointment-meta {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .date {
          font-size: 0.85rem;
          color: #636E72;
          font-weight: 600;
        }

        .status {
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: capitalize;
        }

        .status-pending { background: #fef3c7; color: #92400e; }
        .status-confirmed { background: #dbeafe; color: #1e40af; }
        .status-completed { background: #d1fae5; color: #065f46; }
        .status-cancelled { background: #fee2e2; color: #991b1b; }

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

        .admin-loading {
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
          .admin-sidebar {
            transform: translateX(-100%);
          }

          .admin-sidebar.open {
            transform: translateX(0);
          }

          .close-sidebar {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .admin-main {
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

          .admin-content {
            padding: 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .appointment-item {
            flex-direction: column;
            align-items: start;
            gap: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminDashboard;
