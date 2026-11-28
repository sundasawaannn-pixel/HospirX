import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { 
  FaHospital,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaTachometerAlt,
  FaUsers
} from 'react-icons/fa';
import API_BASE_URL from '../config';

function AdminHospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingHospital, setEditingHospital] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    phone: '',
    email: '',
    description: '',
    image: null
  });

  useEffect(() => {
    const userRole = user.role || (user.roles && user.roles[0]);
    if (!userRole || (userRole !== 'superadmin' && userRole !== 'hospital_admin')) {
      navigate('/');
      return;
    }
    fetchHospitals();
  }, [navigate]);

  const fetchHospitals = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const response = await axios.get(`${API_BASE_URL}/api/hospitals`, config);
      setHospitals(response.data.hospitals || []);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
      toast.error('Failed to load hospitals');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      // Create FormData
      const data = new FormData();
      data.append('name', formData.name);
      data.append('address', formData.address);
      data.append('city', formData.city);
      data.append('phone', formData.phone);
      data.append('email', formData.email);
      data.append('description', formData.description);
      if (formData.image) {
        data.append('image', formData.image);
      }

      // Axios automatically sets Content-Type to multipart/form-data when data is FormData
      const config = { 
        headers: { 
          Authorization: `Bearer ${token}` 
        } 
      };

      if (editingHospital) {
        await axios.put(`${API_BASE_URL}/api/hospitals/${editingHospital._id}`, data, config);
        toast.success('Hospital updated successfully!');
      } else {
        await axios.post(`${API_BASE_URL}/api/hospitals`, data, config);
        toast.success('Hospital added successfully!');
      }

      setShowModal(false);
      setEditingHospital(null);
      setFormData({ name: '', address: '', city: '', phone: '', email: '', image: null });
      fetchHospitals();
    } catch (error) {
      console.error('Error saving hospital:', error);
      toast.error(error.response?.data?.message || 'Failed to save hospital');
    }
  };

  const handleEdit = (hospital) => {
    setEditingHospital(hospital);
    setFormData({
      name: hospital.name,
      address: hospital.address,
      city: hospital.city,
      phone: hospital.phone,
      email: hospital.email,
      description: hospital.description || '',
      image: null
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hospital?')) return;

    try {
      const token = localStorage.getItem('token');
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`${API_BASE_URL}/api/hospitals/${id}`, config);
      toast.success('Hospital deleted successfully!');
      fetchHospitals();
    } catch (error) {
      console.error('Error deleting hospital:', error);
      toast.error('Failed to delete hospital');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const filteredHospitals = hospitals.filter(h =>
    h.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-hospitals-page">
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
          <Link to="/admin/hospitals" className="nav-item active">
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
        <div className="admin-topbar">
          <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
            <FaBars />
          </button>
          <h1>Manage Hospitals</h1>
          <button className="logout-btn-mobile" onClick={handleLogout}>
            <FaSignOutAlt />
          </button>
        </div>

        <div className="admin-content">
          {/* Header with Search and Add Button */}
          <div className="content-header">
            <div className="search-bar">
              <FaSearch />
              <input
                type="text"
                placeholder="Search hospitals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="btn-add" onClick={() => {
              setEditingHospital(null);
              setFormData({ name: '', address: '', city: '', phone: '', email: '', image: null });
              setShowModal(true);
            }}>
              <FaPlus /> Add Hospital
            </button>
          </div>

          {/* Hospitals Grid */}
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading hospitals...</p>
            </div>
          ) : filteredHospitals.length > 0 ? (
            <div className="hospitals-grid">
              {filteredHospitals.map((hospital) => (
                <div key={hospital._id} className="hospital-card">
                  {hospital.image && (
                    <img 
                      src={`${API_BASE_URL}${hospital.image}`} 
                      alt={hospital.name}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                  <div className="hospital-header">
                    <FaHospital className="hospital-icon" />
                    <h3>{hospital.name}</h3>
                  </div>
                  <div className="hospital-details">
                    <p><strong>City:</strong> {hospital.city}</p>
                    <p><strong>Address:</strong> {hospital.address}</p>
                    <p><strong>Phone:</strong> {hospital.phone}</p>
                    <p><strong>Email:</strong> {hospital.email}</p>
                  </div>
                  <div className="hospital-actions">
                    <button className="btn-edit" onClick={() => handleEdit(hospital)}>
                      <FaEdit /> Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(hospital._id)}>
                      <FaTrash /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <FaHospital />
              <p>No hospitals found</p>
              <button className="btn-add" onClick={() => setShowModal(true)}>
                <FaPlus /> Add First Hospital
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingHospital ? 'Edit Hospital' : 'Add New Hospital'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="hospital-form">
              <div className="form-group" style={{ border: '2px solid red', padding: '10px', borderRadius: '8px', marginBottom: '1.5rem' }}>
                <label style={{ color: 'red' }}>Hospital Image (Upload Here)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                  style={{ border: 'none', padding: '0' }}
                />
              </div>
              <div className="form-group">
                <label>Hospital Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Enter hospital name"
                />
              </div>
              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                  placeholder="Enter address"
                />
              </div>
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  required
                  placeholder="Enter city"
                />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  placeholder="Enter phone number"
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="Enter email"
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter hospital description"
                  rows="4"
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    border: '2px solid #E9ECEF',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    resize: 'vertical'
                  }}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  {editingHospital ? 'Update Hospital' : 'Add Hospital'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .admin-hospitals-page {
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

        .btn-add {
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          color: white;
          border: none;
          padding: 0.9rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(126, 34, 206, 0.3);
        }

        .btn-add:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(126, 34, 206, 0.4);
        }

        .hospitals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 1.5rem;
        }

        .hospital-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .hospital-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .hospital-card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 12px;
          margin-bottom: 1rem;
        }

        .hospital-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 2px solid #F8F9FA;
        }

        .hospital-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          padding: 12px;
        }

        .hospital-header h3 {
          font-size: 1.2rem;
          font-weight: 700;
          color: #2D3436;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.4;
          height: 2.8em;
        }

        .hospital-details {
          margin-bottom: 1rem;
        }

        .hospital-details p {
          margin: 0.5rem 0;
          color: #636E72;
          font-size: 0.95rem;
        }

        .hospital-details strong {
          color: #2D3436;
        }

        .hospital-actions {
          display: flex;
          gap: 0.75rem;
        }

        .btn-edit,
        .btn-delete {
          flex: 1;
          padding: 0.75rem;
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

        .btn-edit {
          background: #E6F2FF;
          color: #DC2626;
        }

        .btn-edit:hover {
          background: #DC2626;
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

        .empty-state p {
          color: #636E72;
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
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

        .hospital-form {
          padding: 2rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .form-group input {
          width: 100%;
          padding: 0.9rem;
          border: 2px solid #E9ECEF;
          border-radius: 8px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: #DC2626;
          box-shadow: 0 0 0 4px rgba(126, 34, 206, 0.1);
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 2rem;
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

          .hospitals-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default AdminHospitals;
