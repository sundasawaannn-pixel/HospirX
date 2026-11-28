import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUserCircle, FaSignOutAlt, FaBell, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  return (
    <div className="admin-navbar">
      <div className="navbar-left">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
          />
        </div>
      </div>

      <div className="navbar-right">
        {/* Notifications */}
        <button className="nav-btn notification-btn">
          <FaBell />
          <span className="badge">3</span>
        </button>

        {/* User Profile */}
        <div className="user-profile">
          <div className="user-avatar">
            <FaUserCircle />
          </div>
          <div className="user-info">
            <p className="user-name">{user?.name || 'Admin'}</p>
            <p className="user-role">
              {user?.roles?.includes('superadmin') ? 'Super Admin' : 'Admin'}
            </p>
          </div>
        </div>

        {/* Logout Button */}
        <button className="nav-btn logout-btn" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>

      <style>{`
        .admin-navbar {
          height: 70px;
          background: white;
          border-bottom: 1px solid #E9ECEF;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
        }

        .navbar-left {
          flex: 1;
        }

        .search-bar {
          position: relative;
          max-width: 400px;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #636E72;
          font-size: 1rem;
        }

        .search-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.75rem;
          border: 2px solid #E9ECEF;
          border-radius: 12px;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          background: #F8F9FA;
        }

        .search-input:focus {
          outline: none;
          border-color: #7e22ce;
          background: white;
          box-shadow: 0 0 0 4px rgba(126, 34, 206, 0.1);
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-btn {
          background: #F8F9FA;
          border: none;
          padding: 0.75rem 1.25rem;
          border-radius: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          font-size: 0.95rem;
          color: #2D3436;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-btn:hover {
          background: #E9ECEF;
        }

        .notification-btn {
          padding: 0.75rem;
          font-size: 1.2rem;
        }

        .badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #ef4444;
          color: white;
          font-size: 0.7rem;
          padding: 0.2rem 0.4rem;
          border-radius: 10px;
          font-weight: 700;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 1rem;
          background: #F8F9FA;
          border-radius: 12px;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #7e22ce 0%, #a855f7 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-weight: 700;
          font-size: 0.95rem;
          color: #2D3436;
          margin: 0;
        }

        .user-role {
          font-size: 0.75rem;
          color: #636E72;
          margin: 0;
        }

        .logout-btn {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
        }

        .logout-btn:hover {
          background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
        }

        @media (max-width: 768px) {
          .admin-navbar {
            padding: 0 1rem;
          }

          .search-bar {
            display: none;
          }

          .user-info {
            display: none;
          }

          .logout-btn span {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default Navbar;
