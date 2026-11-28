import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaTachometerAlt,
  FaHospital,
  FaCalendarAlt,
  FaUsers,
  FaUserMd,
  FaUserPlus,
  FaUserShield,
  FaEnvelope,
  FaBars,
  FaTimes
} from 'react-icons/fa';

function Sidebar() {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { path: '/', icon: FaTachometerAlt, label: 'Dashboard', color: '#3b82f6' },
    { path: '/hospitals', icon: FaHospital, label: 'Hospitals', color: '#10b981' },
    { path: '/appointments', icon: FaCalendarAlt, label: 'Appointments', color: '#f59e0b' },
    { path: '/users', icon: FaUsers, label: 'Users', color: '#8b5cf6' },
    { path: '/doctors', icon: FaUserMd, label: 'Doctors', color: '#ec4899' },
    { path: '/add-doctor', icon: FaUserPlus, label: 'Add Doctor', color: '#06b6d4' },
    { path: '/add-admin', icon: FaUserShield, label: 'Add Admin', color: '#f43f5e' },
    { path: '/messages', icon: FaEnvelope, label: 'Messages', color: '#6366f1' },
  ];

  return (
    <>
      <div className={`admin-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
        {/* Logo Section */}
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <FaUserShield />
            </div>
            {!isCollapsed && (
              <div className="logo-text">
                <h2>MediSphere</h2>
                <span>Admin Panel</span>
              </div>
            )}
          </div>
          <button 
            className="collapse-btn"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? <FaBars /> : <FaTimes />}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''}`}
                style={{ '--item-color': item.color }}
                title={isCollapsed ? item.label : ''}
              >
                <div className="nav-icon">
                  <Icon />
                </div>
                {!isCollapsed && <span className="nav-label">{item.label}</span>}
                {isActive && <div className="active-indicator"></div>}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        {!isCollapsed && (
          <div className="sidebar-footer">
            <p>© 2024 MediSphere</p>
            <p>Admin Dashboard v1.0</p>
          </div>
        )}
      </div>

      <style>{`
        .admin-sidebar {
          width: 280px;
          height: 100vh;
          background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
          position: fixed;
          left: 0;
          top: 0;
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1000;
          box-shadow: 4px 0 20px rgba(0, 0, 0, 0.3);
        }

        .admin-sidebar.collapsed {
          width: 80px;
        }

        .sidebar-header {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .logo-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #7e22ce 0%, #a855f7 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          box-shadow: 0 4px 15px rgba(126, 34, 206, 0.4);
        }

        .logo-text h2 {
          font-size: 1.3rem;
          font-weight: 800;
          color: white;
          margin: 0;
        }

        .logo-text span {
          font-size: 0.75rem;
          color: rgba(255, 255, 255, 0.6);
          font-weight: 500;
        }

        .collapse-btn {
          width: 36px;
          height: 36px;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          border-radius: 8px;
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .collapse-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .sidebar-nav {
          flex: 1;
          padding: 1.5rem 1rem;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .sidebar-nav::-webkit-scrollbar {
          width: 4px;
        }

        .sidebar-nav::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }

        .sidebar-nav::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.9rem 1rem;
          margin-bottom: 0.5rem;
          border-radius: 12px;
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .nav-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 100%;
          background: var(--item-color);
          transform: scaleY(0);
          transition: transform 0.3s ease;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }

        .nav-item:hover::before {
          transform: scaleY(1);
        }

        .nav-item.active {
          background: rgba(255, 255, 255, 0.15);
          color: white;
        }

        .nav-item.active::before {
          transform: scaleY(1);
        }

        .nav-icon {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          flex-shrink: 0;
        }

        .nav-item.active .nav-icon {
          color: var(--item-color);
        }

        .nav-label {
          font-weight: 600;
          font-size: 0.95rem;
          white-space: nowrap;
        }

        .active-indicator {
          position: absolute;
          right: 1rem;
          width: 8px;
          height: 8px;
          background: var(--item-color);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--item-color);
        }

        .sidebar-footer {
          padding: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
        }

        .sidebar-footer p {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.75rem;
          margin: 0.25rem 0;
        }

        @media (max-width: 768px) {
          .admin-sidebar {
            transform: translateX(-100%);
          }

          .admin-sidebar.collapsed {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}

export default Sidebar;
