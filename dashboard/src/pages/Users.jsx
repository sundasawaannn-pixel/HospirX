import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  FaUsers,
  FaSearch,
  FaFilter,
  FaEdit,
  FaTrash,
  FaUserShield,
  FaUserMd,
  FaUser
} from 'react-icons/fa';
import { userAPI } from '../utils/api';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await userAPI.getAll();
      setUsers(response.data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleUpdate = async (userId, newRoles) => {
    try {
      await userAPI.updateRoles(userId, newRoles);
      toast.success('User roles updated successfully!');
      fetchUsers();
      setShowRoleModal(false);
      setSelectedUser(null);
    } catch (error) {
      console.error('Error updating roles:', error);
      toast.error('Failed to update user roles');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await userAPI.delete(userId);
      toast.success('User deleted successfully!');
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Failed to delete user');
    }
  };

  const getRoleIcon = (roles) => {
    if (roles.includes('superadmin')) return <FaUserShield />;
    if (roles.includes('doctor')) return <FaUserMd />;
    return <FaUser />;
  };

  const getRoleColor = (roles) => {
    if (roles.includes('superadmin')) return '#ef4444';
    if (roles.includes('doctor')) return '#8b5cf6';
    if (roles.includes('hospital_admin')) return '#f59e0b';
    return '#3b82f6';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.roles?.includes(roleFilter);
    return matchesSearch && matchesRole;
  });

  return (
    <div className="users-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <FaUsers className="title-icon" />
            User Management
          </h1>
          <p className="page-subtitle">Manage all registered users and their roles</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <FaFilter className="filter-icon" />
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Roles</option>
            <option value="patient">Patients</option>
            <option value="doctor">Doctors</option>
            <option value="hospital_admin">Hospital Admins</option>
            <option value="superadmin">Super Admins</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      ) : filteredUsers.length > 0 ? (
        <div className="table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Roles</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="user-cell">
                      <div className="user-avatar" style={{ background: getRoleColor(user.roles) }}>
                        {getRoleIcon(user.roles)}
                      </div>
                      <span className="user-name">{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <div className="roles-list">
                      {user.roles?.map((role, idx) => (
                        <span key={idx} className={`role-badge role-${role}`}>
                          {role.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon btn-edit"
                        onClick={() => {
                          setSelectedUser(user);
                          setShowRoleModal(true);
                        }}
                        title="Edit Roles"
                      >
                        <FaEdit />
                      </button>
                      <button 
                        className="btn-icon btn-delete"
                        onClick={() => handleDeleteUser(user._id)}
                        title="Delete User"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <FaUsers className="empty-icon" />
          <h3>No users found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Role Edit Modal */}
      {showRoleModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowRoleModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit User Roles</h2>
              <button className="modal-close" onClick={() => setShowRoleModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <div className="user-details">
                <h4>{selectedUser.name}</h4>
                <p>{selectedUser.email}</p>
              </div>

              <div className="roles-selection">
                <h5>Select Roles:</h5>
                {['patient', 'doctor', 'hospital_admin', 'superadmin'].map(role => (
                  <label key={role} className="role-checkbox">
                    <input
                      type="checkbox"
                      checked={selectedUser.roles?.includes(role)}
                      onChange={(e) => {
                        const newRoles = e.target.checked
                          ? [...(selectedUser.roles || []), role]
                          : selectedUser.roles.filter(r => r !== role);
                        setSelectedUser({ ...selectedUser, roles: newRoles });
                      }}
                    />
                    <span>{role.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>

              <div className="modal-actions">
                <button 
                  className="btn-secondary" 
                  onClick={() => setShowRoleModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn-primary"
                  onClick={() => handleRoleUpdate(selectedUser._id, selectedUser.roles)}
                >
                  Update Roles
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .users-page {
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
          color: #8b5cf6;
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
          border-color: #8b5cf6;
          box-shadow: 0 0 0 4px rgba(139, 92, 246, 0.1);
        }

        .filter-group {
          position: relative;
          min-width: 200px;
        }

        .table-container {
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
          background: linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%);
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
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.2rem;
        }

        .user-name {
          font-weight: 600;
        }

        .roles-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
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

        .role-hospital_admin {
          background: #fef3c7;
          color: #92400e;
        }

        .role-superadmin {
          background: #fee2e2;
          color: #991b1b;
        }

        .status-badge {
          padding: 0.4rem 0.75rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .status-badge.active {
          background: #d1fae5;
          color: #065f46;
        }

        .status-badge.inactive {
          background: #fee2e2;
          color: #991b1b;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .btn-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-edit {
          background: #E6F2FF;
          color: #0066CC;
        }

        .btn-edit:hover {
          background: #0066CC;
          color: white;
        }

        .btn-delete {
          background: #FFE6E6;
          color: #D63031;
        }

        .btn-delete:hover {
          background: #D63031;
          color: white;
        }

        .btn-primary {
          background: linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%);
          color: white;
          border: none;
          padding: 0.9rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(139, 92, 246, 0.4);
        }

        .btn-secondary {
          background: white;
          color: #636E72;
          border: 2px solid #E9ECEF;
          padding: 0.9rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-secondary:hover {
          border-color: #8b5cf6;
          color: #8b5cf6;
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
          border-top-color: #8b5cf6;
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
          max-width: 500px;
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

        .modal-body {
          padding: 2rem;
        }

        .user-details {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: #F8F9FA;
          border-radius: 12px;
        }

        .user-details h4 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .user-details p {
          color: #636E72;
          margin: 0;
        }

        .roles-selection h5 {
          font-size: 1rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1rem;
        }

        .role-checkbox {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem;
          margin-bottom: 0.5rem;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .role-checkbox:hover {
          background: #F8F9FA;
        }

        .role-checkbox input {
          width: 20px;
          height: 20px;
          cursor: pointer;
          accent-color: #8b5cf6;
        }

        .role-checkbox span {
          font-weight: 600;
          color: #2D3436;
          text-transform: capitalize;
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 2rem;
        }

        @media (max-width: 768px) {
          .users-page {
            padding: 1rem;
          }

          .filters-bar {
            flex-direction: column;
          }

          .search-bar,
          .filter-group {
            min-width: 100%;
          }

          .table-container {
            overflow-x: auto;
          }

          .users-table {
            min-width: 900px;
          }
        }
      `}</style>
    </div>
  );
}

export default Users;
