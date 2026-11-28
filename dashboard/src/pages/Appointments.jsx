import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  FaCalendarAlt, 
  FaSearch,
  FaFilter,
  FaEye,
  FaCheck,
  FaTimes,
  FaClock
} from 'react-icons/fa';
import { appointmentAPI } from '../utils/api';

function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedAppointment, setSelectedAppointment] = useState(null);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await appointmentAPI.getAll();
      setAppointments(response.data.appointments || []);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await appointmentAPI.updateStatus(id, newStatus);
      toast.success(`Appointment ${newStatus} successfully!`);
      fetchAppointments();
      setSelectedAppointment(null);
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update appointment status');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#FDCB6E',
      confirmed: '#0066CC',
      completed: '#00B894',
      cancelled: '#D63031'
    };
    return colors[status] || '#636E72';
  };

  const getStatusIcon = (status) => {
    const icons = {
      pending: FaClock,
      confirmed: FaCheck,
      completed: FaCheck,
      cancelled: FaTimes
    };
    const Icon = icons[status] || FaClock;
    return <Icon />;
  };

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = 
      appointment.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="appointments-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <FaCalendarAlt className="title-icon" />
            Appointment Management
          </h1>
          <p className="page-subtitle">View and manage all appointments</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by patient name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <FaFilter className="filter-icon" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {['pending', 'confirmed', 'completed', 'cancelled'].map(status => {
          const count = appointments.filter(a => a.status === status).length;
          return (
            <div key={status} className="stat-card" style={{ '--status-color': getStatusColor(status) }}>
              <div className="stat-icon">{getStatusIcon(status)}</div>
              <div className="stat-info">
                <h3 className="stat-number">{count}</h3>
                <p className="stat-label">{status.charAt(0).toUpperCase() + status.slice(1)}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Appointments Table */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading appointments...</p>
        </div>
      ) : filteredAppointments.length > 0 ? (
        <div className="table-container">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>Patient Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment._id}>
                  <td className="patient-name">{appointment.patientName}</td>
                  <td>{appointment.email}</td>
                  <td>{appointment.phone}</td>
                  <td>{formatDate(appointment.appointmentDate)}</td>
                  <td>
                    <span 
                      className="status-badge" 
                      style={{ backgroundColor: getStatusColor(appointment.status) }}
                    >
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn-view"
                      onClick={() => setSelectedAppointment(appointment)}
                    >
                      <FaEye /> View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <FaCalendarAlt className="empty-icon" />
          <h3>No appointments found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="modal-overlay" onClick={() => setSelectedAppointment(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Appointment Details</h2>
              <button className="modal-close" onClick={() => setSelectedAppointment(null)}>×</button>
            </div>
            
            <div className="appointment-details">
              <div className="detail-section">
                <h3>Patient Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Name:</span>
                    <span className="value">{selectedAppointment.patientName}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Email:</span>
                    <span className="value">{selectedAppointment.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Phone:</span>
                    <span className="value">{selectedAppointment.phone}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Appointment Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="label">Date & Time:</span>
                    <span className="value">{formatDate(selectedAppointment.appointmentDate)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Status:</span>
                    <span 
                      className="status-badge" 
                      style={{ backgroundColor: getStatusColor(selectedAppointment.status) }}
                    >
                      {selectedAppointment.status}
                    </span>
                  </div>
                  {selectedAppointment.reason && (
                    <div className="detail-item full-width">
                      <span className="label">Reason:</span>
                      <span className="value">{selectedAppointment.reason}</span>
                    </div>
                  )}
                </div>
              </div>

              {selectedAppointment.status === 'pending' && (
                <div className="action-buttons">
                  <button 
                    className="btn-confirm"
                    onClick={() => handleStatusUpdate(selectedAppointment._id, 'confirmed')}
                  >
                    <FaCheck /> Confirm Appointment
                  </button>
                  <button 
                    className="btn-cancel"
                    onClick={() => handleStatusUpdate(selectedAppointment._id, 'cancelled')}
                  >
                    <FaTimes /> Cancel Appointment
                  </button>
                </div>
              )}

              {selectedAppointment.status === 'confirmed' && (
                <div className="action-buttons">
                  <button 
                    className="btn-complete"
                    onClick={() => handleStatusUpdate(selectedAppointment._id, 'completed')}
                  >
                    <FaCheck /> Mark as Completed
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .appointments-page {
          padding: 2rem;
        }

        .page-header {
          margin-bottom: 2rem;
        }

        .page-title {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 2rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .title-icon {
          color: #0066CC;
        }

        .page-subtitle {
          color: #636E72;
          font-size: 1rem;
        }

        .filters-bar {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .search-bar {
          position: relative;
          flex: 1;
          min-width: 300px;
        }

        .search-icon,
        .filter-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: #636E72;
        }

        .search-input,
        .filter-select {
          width: 100%;
          padding: 0.9rem 1rem 0.9rem 3rem;
          border: 2px solid #E9ECEF;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .search-input:focus,
        .filter-select:focus {
          outline: none;
          border-color: #0066CC;
          box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.1);
        }

        .filter-group {
          position: relative;
          min-width: 200px;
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
          padding: 1.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          gap: 1rem;
          border-left: 4px solid var(--status-color);
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          background: var(--status-color);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
        }

        .stat-number {
          font-size: 2rem;
          font-weight: 800;
          color: #2D3436;
          margin: 0;
        }

        .stat-label {
          color: #636E72;
          font-size: 0.9rem;
          margin: 0;
          text-transform: capitalize;
        }

        .table-container {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }

        .appointments-table {
          width: 100%;
          border-collapse: collapse;
        }

        .appointments-table thead {
          background: linear-gradient(135deg, #0066CC 0%, #00B894 100%);
          color: white;
        }

        .appointments-table th {
          padding: 1.25rem 1rem;
          text-align: left;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .appointments-table td {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid #F8F9FA;
          font-size: 0.95rem;
          color: #2D3436;
        }

        .appointments-table tbody tr:hover {
          background: #F8F9FA;
        }

        .patient-name {
          font-weight: 600;
          color: #2D3436;
        }

        .status-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          color: white;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: capitalize;
        }

        .btn-view {
          background: #E6F2FF;
          color: #0066CC;
          border: none;
          padding: 0.6rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .btn-view:hover {
          background: #0066CC;
          color: white;
        }

        .loading-state,
        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #E9ECEF;
          border-top-color: #0066CC;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .empty-icon {
          font-size: 4rem;
          color: #E9ECEF;
          margin-bottom: 1rem;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
        }

        .modal-content {
          background: white;
          border-radius: 20px;
          max-width: 700px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2rem 2rem 1rem;
          border-bottom: 2px solid #F8F9FA;
        }

        .modal-header h2 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2D3436;
          margin: 0;
        }

        .modal-close {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: none;
          background: #F8F9FA;
          color: #636E72;
          font-size: 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .modal-close:hover {
          background: #D63031;
          color: white;
        }

        .appointment-details {
          padding: 2rem;
        }

        .detail-section {
          margin-bottom: 2rem;
        }

        .detail-section h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1rem;
        }

        .detail-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .detail-item.full-width {
          grid-column: 1 / -1;
        }

        .detail-item .label {
          font-size: 0.85rem;
          color: #636E72;
          font-weight: 600;
        }

        .detail-item .value {
          font-size: 1rem;
          color: #2D3436;
        }

        .action-buttons {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-confirm,
        .btn-cancel,
        .btn-complete {
          flex: 1;
          padding: 1rem 1.5rem;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .btn-confirm {
          background: #0066CC;
          color: white;
        }

        .btn-confirm:hover {
          background: #0052A3;
        }

        .btn-cancel {
          background: #D63031;
          color: white;
        }

        .btn-cancel:hover {
          background: #B71C1C;
        }

        .btn-complete {
          background: #00B894;
          color: white;
        }

        .btn-complete:hover {
          background: #009975;
        }

        @media (max-width: 768px) {
          .appointments-page {
            padding: 1rem;
          }

          .filters-bar {
            flex-direction: column;
          }

          .search-bar,
          .filter-group {
            min-width: 100%;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .table-container {
            overflow-x: auto;
          }

          .appointments-table {
            min-width: 800px;
          }

          .action-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}

export default Appointments;
