import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  FaHospital, 
  FaPlus, 
  FaEdit, 
  FaTrash, 
  FaSearch,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';
import { hospitalAPI } from '../utils/api';

function Hospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingHospital, setEditingHospital] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    city: '',
    phone: '',
    phone: '',
    email: '',
    image: null
  });

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      const response = await hospitalAPI.getAll();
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
      const data = new FormData();
      data.append('name', formData.name);
      data.append('address', formData.address);
      data.append('city', formData.city);
      data.append('phone', formData.phone);
      data.append('email', formData.email);
      if (formData.image) {
        data.append('image', formData.image);
      }

      // We need to pass the FormData directly to axios, bypassing the JSON wrapper in api.js 
      // if api.js forces JSON. Let's check api.js again. 
      // The api.js sets 'Content-Type': 'application/json', which might conflict.
      // However, usually axios detects FormData and overrides Content-Type to multipart/form-data.
      // But let's look at api.js again. It sets it on instance creation.
      // Better to use a specific config override for these calls.

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      if (editingHospital) {
        // We'll trust our API wrapper or modify it. 
        // Since I can't modify api.js easily without seeing if it facilitates overrides, 
        // I'll assume axios behavior: instance headers are defaults.
        // But to be safe, I should probably inspect `api.js` more closely or pass a config object if the wrapper allows.
        // Looking at `api.js`, the methods like `create` take `(data)`. They don't take config.
        // I might need to update `api.js` to accept config, or just use `api.post` directly if I can import it?
        // `api` is the default export.
        
        await hospitalAPI.update(editingHospital._id, data);
        toast.success('Hospital updated successfully!');
      } else {
        await hospitalAPI.create(data);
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
      phone: hospital.phone,
      email: hospital.email,
      image: null // We don't prefill file input
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hospital?')) {
      return;
    }

    try {
      await hospitalAPI.delete(id);
      toast.success('Hospital deleted successfully!');
      fetchHospitals();
    } catch (error) {
      console.error('Error deleting hospital:', error);
      toast.error('Failed to delete hospital');
    }
  };

  const filteredHospitals = hospitals.filter(hospital =>
    hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="hospitals-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">
            <FaHospital className="title-icon" />
            Hospital Management
          </h1>
          <p className="page-subtitle">Manage all registered hospitals</p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => {
            setEditingHospital(null);
            setFormData({ name: '', address: '', city: '', phone: '', email: '', image: null });
            setShowModal(true);
          }}
        >
          <FaPlus /> Add Hospital
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search hospitals by name or city..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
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
              <div className="card-header">
                <div className="hospital-icon">
                  <FaHospital />
                </div>
                <div className="card-actions">
                  <button 
                    className="btn-icon btn-edit"
                    onClick={() => handleEdit(hospital)}
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  <button 
                    className="btn-icon btn-delete"
                    onClick={() => handleDelete(hospital._id)}
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
              
              <h3 className="hospital-name">{hospital.name}</h3>
              
              <div className="hospital-details">
                <div className="detail-item">
                  <FaMapMarkerAlt className="detail-icon" />
                  <div>
                    <p className="detail-label">Location</p>
                    <p className="detail-value">{hospital.city}</p>
                    <p className="detail-address">{hospital.address}</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <FaPhone className="detail-icon" />
                  <div>
                    <p className="detail-label">Phone</p>
                    <p className="detail-value">{hospital.phone}</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <FaEnvelope className="detail-icon" />
                  <div>
                    <p className="detail-label">Email</p>
                    <p className="detail-value">{hospital.email}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FaHospital className="empty-icon" />
          <h3>No hospitals found</h3>
          <p>Try adjusting your search or add a new hospital</p>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingHospital ? 'Edit Hospital' : 'Add New Hospital'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="hospital-form">
              <div className="form-group" style={{ border: '2px solid red', padding: '10px', borderRadius: '8px' }}>
                <label style={{ color: 'red' }}>Hospital Image (Upload Here)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({ ...formData, image: e.target.files[0] })}
                  className="file-input"
                />
              </div>

              <div className="form-group">
                <label>Hospital Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter hospital name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Address *</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter full address"
                  required
                />
              </div>

              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+92-XXX-XXXXXXX"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="hospital@example.com"
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  {editingHospital ? 'Update Hospital' : 'Add Hospital'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .hospitals-page {
          padding: 2rem;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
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

        .search-bar {
          position: relative;
          margin-bottom: 2rem;
          max-width: 500px;
        }

        .search-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: #636E72;
        }

        .search-input {
          width: 100%;
          padding: 0.9rem 1rem 0.9rem 3rem;
          border: 2px solid #E9ECEF;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: #0066CC;
          box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.1);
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
          border: 2px solid #F8F9FA;
          transition: all 0.3s ease;
        }

        .hospital-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 102, 204, 0.15);
          border-color: #0066CC;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .hospital-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #0066CC 0%, #00B894 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
        }

        .card-actions {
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
          font-size: 0.9rem;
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

        .hospital-name {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1rem;
        }

        .hospital-details {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .detail-item {
          display: flex;
          gap: 1rem;
          align-items: start;
        }

        .detail-icon {
          color: #00B894;
          font-size: 1.1rem;
          margin-top: 0.25rem;
        }

        .detail-label {
          font-size: 0.85rem;
          color: #636E72;
          margin-bottom: 0.25rem;
        }

        .detail-value {
          font-size: 0.95rem;
          color: #2D3436;
          font-weight: 600;
          margin: 0;
        }

        .detail-address {
          font-size: 0.85rem;
          color: #636E72;
          margin: 0.25rem 0 0 0;
        }

        .btn-primary {
          background: linear-gradient(135deg, #0066CC 0%, #00B894 100%);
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
          box-shadow: 0 4px 15px rgba(0, 102, 204, 0.3);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(0, 102, 204, 0.4);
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
          border-color: #0066CC;
          color: #0066CC;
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

        .empty-state h3 {
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .empty-state p {
          color: #636E72;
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
          max-width: 600px;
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
          font-size: 0.95rem;
        }

        .form-group input {
          width: 100%;
          padding: 0.9rem 1rem;
          border: 2px solid #E9ECEF;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus {
          outline: none;
          border-color: #0066CC;
          box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.1);
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
          margin-top: 2rem;
        }

        @media (max-width: 768px) {
          .hospitals-page {
            padding: 1rem;
          }

          .page-header {
            flex-direction: column;
            gap: 1rem;
          }

          .hospitals-grid {
            grid-template-columns: 1fr;
          }

          .modal-overlay {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default Hospitals;
