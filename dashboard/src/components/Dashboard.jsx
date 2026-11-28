import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  FaHospital,
  FaCalendarAlt,
  FaUsers,
  FaUserMd,
  FaArrowUp,
  FaArrowDown,
  FaClock
} from 'react-icons/fa';
import { hospitalAPI, appointmentAPI, userAPI } from '../utils/api';

function Dashboard() {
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

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [hospitalsRes, appointmentsRes, usersRes] = await Promise.all([
        hospitalAPI.getAll(),
        appointmentAPI.getAll(),
        userAPI.getAll()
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

      // Get recent appointments (last 5)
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

  const statCards = [
    {
      title: 'Total Hospitals',
      value: stats.hospitals,
      icon: FaHospital,
      color: '#10b981',
      trend: '+12%',
      trendUp: true
    },
    {
      title: 'Total Appointments',
      value: stats.appointments,
      icon: FaCalendarAlt,
      color: '#f59e0b',
      trend: '+8%',
      trendUp: true
    },
    {
      title: 'Total Users',
      value: stats.users,
      icon: FaUsers,
      color: '#8b5cf6',
      trend: '+15%',
      trendUp: true
    },
    {
      title: 'Total Doctors',
      value: stats.doctors,
      icon: FaUserMd,
      color: '#ec4899',
      trend: '+5%',
      trendUp: true
    }
  ];

  const quickStats = [
    {
      label: 'Today\'s Appointments',
      value: stats.todayAppointments,
      color: '#3b82f6'
    },
    {
      label: 'Pending Appointments',
      value: stats.pendingAppointments,
      color: '#f59e0b'
    }
  ];

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner-large"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
        <button className="refresh-btn" onClick={fetchDashboardData}>
          <FaClock /> Refresh Data
        </button>
      </div>

      {/* Main Stats Grid */}
      <div className="stats-grid">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="stat-card" style={{ '--card-color': stat.color }}>
              <div className="stat-header">
                <div className="stat-icon">
                  <Icon />
                </div>
                <span className={`trend ${stat.trendUp ? 'up' : 'down'}`}>
                  {stat.trendUp ? <FaArrowUp /> : <FaArrowDown />}
                  {stat.trend}
                </span>
              </div>
              <h3 className="stat-value">{stat.value}</h3>
              <p className="stat-title">{stat.title}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        {quickStats.map((stat, index) => (
          <div key={index} className="quick-stat-card" style={{ '--stat-color': stat.color }}>
            <h4>{stat.value}</h4>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Appointments */}
      <div className="recent-section">
        <div className="section-header">
          <h2>Recent Appointments</h2>
          <a href="/appointments" className="view-all">View All →</a>
        </div>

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
                  <span className={`status status-${appointment.status}`}>
                    {appointment.status}
                  </span>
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

      <style>{`
        .dashboard-page {
          padding: 2rem;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 2rem;
        }

        .dashboard-header h1 {
          font-size: 2rem;
          font-weight: 800;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .dashboard-header p {
          color: #636E72;
          font-size: 1rem;
        }

        .refresh-btn {
          background: linear-gradient(135deg, #7e22ce 0%, #a855f7 100%);
          color: white;
          border: none;
          padding: 0.9rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(126, 34, 206, 0.3);
        }

        .refresh-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(126, 34, 206, 0.4);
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
        }

        .trend.up {
          background: #d1fae5;
          color: #065f46;
        }

        .trend.down {
          background: #fee2e2;
          color: #991b1b;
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
          background: linear-gradient(135deg, var(--stat-color) 0%, var(--stat-color) 100%);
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

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .section-header h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2D3436;
          margin: 0;
        }

        .view-all {
          color: #7e22ce;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .view-all:hover {
          color: #a855f7;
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

        .status-pending {
          background: #fef3c7;
          color: #92400e;
        }

        .status-confirmed {
          background: #dbeafe;
          color: #1e40af;
        }

        .status-completed {
          background: #d1fae5;
          color: #065f46;
        }

        .status-cancelled {
          background: #fee2e2;
          color: #991b1b;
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

        .loading-screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 400px;
        }

        .spinner-large {
          width: 60px;
          height: 60px;
          border: 5px solid #E9ECEF;
          border-top-color: #7e22ce;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 1rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .dashboard-page {
            padding: 1rem;
          }

          .dashboard-header {
            flex-direction: column;
            gap: 1rem;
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

export default Dashboard;
