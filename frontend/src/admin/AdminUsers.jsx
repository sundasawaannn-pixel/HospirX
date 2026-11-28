import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { 
  FaUsers,
  FaSearch,
  FaEdit,
  FaUserShield,
  FaUserMd,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaTachometerAlt,
  FaHospital
} from 'react-icons/fa';
import API_BASE_URL from '../config';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [hospitals, setHospitals] = useState([]); // New: Store hospitals
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState('');
  const [selectedHospital, setSelectedHospital] = useState(''); // New: Selected hospital
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const userRole = user.role || (user.roles && user.roles[0]);
    if (!userRole || userRole !== 'superadmin') {
      navigate('/');
      return;
    }
    fetchUsers();
    fetchHospitals(); // Fetch hospitals on load
  }, [navigate]);

  const fetchHospitals = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/hospitals`);
      setHospitals(response.data.hospitals || []);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const response = await axios.get(`${API_BASE_URL}/api/users`, config);
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async () => {
    if (!newRole) {
      toast.error('Please select a role');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      
      await axios.put(
        `${API_BASE_URL}/api/users/${selectedUser._id}/roles`,
        { 
          roles: [newRole],
          hospital: selectedHospital || null // Send selected hospital or null
        },
        config
      );

      toast.success('User role updated successfully!');
      setShowModal(false);
      setShowModal(false);
      setSelectedUser(null);
      setNewRole('');
      setSelectedHospital(''); // Reset hospital
      fetchUsers();
    } catch (error) {
      console.error('Error updating role:', error);
      toast.error('Failed to update user role');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const getRoleIcon = (role) => {
    switch(role) {
      case 'superadmin': return <FaUserShield style={{ color: '#ef4444' }} />;
      case 'hospital_admin': return <FaUserShield style={{ color: '#DC2626' }} />;
      case 'doctor': return <FaUserMd style={{ color: '#DC2626' }} />;
      default: return <FaUser style={{ color: '#3b82f6' }} />;
    }
  };

  const getRoleBadgeClass = (role) => {
    switch(role) {
      case 'superadmin': return 'role-superadmin';
      case 'hospital_admin': return 'role-hospital-admin';
      case 'doctor': return 'role-doctor';
      default: return 'role-patient';
    }
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="admin-users-page">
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
          <Link to="/admin/dashboard" className="nav-item">
            <FaTachometerAlt /> Dashboard
          </Link>
          <Link to="/admin/hospitals" className="nav-item">
            <FaHospital /> Manage Hospitals
          </Link>
          <Link to="/admin/users" className="nav-item active">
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
        <div className="admin-topbar">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
            <FaBars />
          </button>
          <h1>Manage Users</h1>
          <button className="logout-btn-mobile" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>

        <div className="admin-content">
          {/* Header with Search and Filter */}
          <div className="content-header">
            <div className="search-bar">
              <FaSearch />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="role-filter"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">All Roles</option>
              <option value="patient">Patients</option>
              <option value="doctor">Doctors</option>
              <option value="hospital_admin">Hospital Admins</option>
              <option value="superadmin">Super Admins</option>
            </select>
          </div>

          {/* Users Table */}
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading users...</p>
            </div>
          ) : filteredUsers.length > 0 ? (
            <div className="users-table-container">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <div className="user-cell">
                          <div className="user-avatar">
                            {getRoleIcon(u.role)}
                          </div>
                          <span>{u.name}</span>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`role-badge ${getRoleBadgeClass(u.role)}`}>
                          {u.role?.replace('_', ' ')}
                        </span>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button 
                          className="btn-edit-role"
                          onClick={() => {
                            setSelectedUser(u);
                            setNewRole(u.role);
                            setSelectedHospital(u.hospital?._id || u.hospital || ''); // Set initial hospital
                            setShowModal(true);
                          }}
                        >
                          <FaEdit /> Change Role
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <FaUsers />
              <p>No users found</p>
            </div>
          )}
        </div>
      </div>

      {/* Role Change Modal */}
      {showModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Change User Role</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="user-info">
                <h3>{selectedUser.name}</h3>
                <p>{selectedUser.email}</p>
                <p className="current-role">
                  Current Role: <span className={`role-badge ${getRoleBadgeClass(selectedUser.role)}`}>
                    {selectedUser.role?.replace('_', ' ')}
                  </span>
                </p>
              </div>
              
              <div className="role-selection">
                <label>Select New Role:</label>
                <select 
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="role-select"
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                  <option value="hospital_admin">Hospital Admin</option>
                  <option value="superadmin">Super Admin</option>
                </select>
              </div>

              {/* Hospital Selection (Visible if generic user management or specific roles) */}
              <div className="role-selection">
                <label>Assign Hospital (Optional):</label>
                <select 
                  value={selectedHospital}
                  onChange={(e) => setSelectedHospital(e.target.value)}
                  className="role-select"
                >
                  <option value="">No Hospital</option>
                  {hospitals.map(h => (
                    <option key={h._id} value={h._id}>{h.name}</option>
                  ))}
                </select>
              </div>

              <div className="modal-actions">
                <button className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn-submit" onClick={handleRoleUpdate}>
                  Update Role
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .admin-users-page {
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
          background: rgba(126, 34, 206, 0.2);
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

        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          gap: 1rem;
        }

        .search-bar {
          flex: 1;
          max-width: 400px;
          position: relative;
          display: flex;
          align-items: center;
          background: white;
          border-radius: 12px;
          padding: 0.75rem 1rem;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .search-bar svg {
          color: #636E72;
          margin-right: 0.75rem;
        }

        .search-bar input {
          border: none;
          outline: none;
          flex: 1;
          font-size: 1rem;
        }

        .role-filter {
          padding: 0.9rem 1.5rem;
          border: 2px solid #E9ECEF;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .role-filter:focus {
          outline: none;
          border-color: #DC2626;
        }

        .users-table-container {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }

        .users-table {
          width: 100%;
          border-collapse: collapse;
        }

        .users-table thead {
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          color: white;
        }

        .users-table th {
          padding: 1.25rem 1rem;
          text-align: left;
          font-weight: 600;
          font-size: 0.95rem;
        }

        .users-table td {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid #F8F9FA;
          font-size: 0.95rem;
          color: #2D3436;
        }

        .users-table tbody tr:hover {
          background: #F8F9FA;
        }

        .user-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          background: #F8F9FA;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .role-badge {
          padding: 0.4rem 0.75rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: capitalize;
        }

        .role-patient {
          background: #dbeafe;
          color: #1e40af;
        }

        .role-doctor {
          background: #ede9fe;
          color: #6b21a8;
        }

        .role-hospital-admin {
          background: #fef3c7;
          color: #92400e;
        }

        .role-superadmin {
          background: #fee2e2;
          color: #991b1b;
        }

        .btn-edit-role {
          background: #E6F2FF;
          color: #DC2626;
          border: none;
          padding: 0.6rem 1rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }

        .btn-edit-role:hover {
          background: #DC2626;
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
          border-top-color: #DC2626;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .empty-state svg {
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
          z-index: 2000;
          padding: 2rem;
        }

        .modal-content {
          background: white;
          border-radius: 20px;
          max-width: 500px;
          width: 100%;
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

        .modal-body {
          padding: 2rem;
        }

        .user-info {
          background: #F8F9FA;
          padding: 1.5rem;
          border-radius: 12px;
          margin-bottom: 1.5rem;
        }

        .user-info h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .user-info p {
          color: #636E72;
          margin: 0.25rem 0;
        }

        .current-role {
          margin-top: 1rem !important;
          font-weight: 600;
        }

        .role-selection {
          margin-bottom: 1.5rem;
        }

        .role-selection label {
          display: block;
          font-weight: 600;
          color: #2D3436;
          margin-bottom: 0.75rem;
        }

        .role-select {
          width: 100%;
          padding: 0.9rem;
          border: 2px solid #E9ECEF;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .role-select:focus {
          outline: none;
          border-color: #DC2626;
          box-shadow: 0 0 0 4px rgba(126, 34, 206, 0.1);
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
        }

        .btn-cancel,
        .btn-submit {
          padding: 0.9rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-cancel {
          background: white;
          color: #636E72;
          border: 2px solid #E9ECEF;
        }

        .btn-cancel:hover {
          border-color: #DC2626;
          color: #DC2626;
        }

        .btn-submit {
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          color: white;
          border: none;
        }

        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(126, 34, 206, 0.4);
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

          .content-header {
            flex-direction: column;
            align-items: stretch;
          }

          .search-bar {
            max-width: 100%;
          }

          .users-table-container {
            overflow-x: auto;
          }

          .users-table {
            min-width: 800px;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminUsers;
