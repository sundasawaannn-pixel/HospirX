import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaStethoscope, FaUserMd, FaUserShield, FaSignOutAlt } from "react-icons/fa";
import { toast } from "react-toastify";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return null;
    
    const userRole = user.role || user.roles?.[0];
    
    if (userRole === 'superadmin' || userRole === 'hospital_admin') {
      return { path: '/admin/dashboard', label: 'Admin Dashboard', icon: FaUserShield };
    } else if (userRole === 'doctor') {
      return { path: '/doctor/dashboard', label: 'Doctor Dashboard', icon: FaUserMd };
    } else {
      // Default to patient dashboard for other authenticated users
      return { path: '/patient/dashboard', label: 'My Dashboard', icon: FaUserMd };
    }
  };

  const dashboardLink = getDashboardLink();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Hospitals", path: "/hospitals" },
    { label: "Roles", path: "/roles" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg fixed-top transition-all ${
          scrolled ? "navbar-scrolled" : "navbar-top"
        }`}
      >
        <div className="container">
          {/* Brand with Icon */}
          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <div className="brand-icon">
              <FaStethoscope />
            </div>
            <span className="brand-text">MediSphere</span>
          </Link>

          {/* Toggler Button (Mobile) */}
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation"
          >
            <span className={`toggler-icon ${isOpen ? "open" : ""}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          {/* Navbar Links */}
          <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto align-items-center">
              {navLinks.map(({ label, path }) => (
                <li className="nav-item mx-2" key={label}>
                  <Link
                    className={`nav-link ${
                      location.pathname === path ? "active" : ""
                    }`}
                    to={path}
                    onClick={() => setIsOpen(false)}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              
              {/* Dashboard Link for logged-in users */}
              {dashboardLink && (
                <li className="nav-item mx-2">
                  <Link
                    className={`nav-link dashboard-link ${
                      location.pathname === dashboardLink.path ? "active" : ""
                    }`}
                    to={dashboardLink.path}
                    onClick={() => setIsOpen(false)}
                  >
                    <dashboardLink.icon className="me-1" />
                    {dashboardLink.label}
                  </Link>
                </li>
              )}

              {/* Login/Logout Button */}
              {user ? (
                <li className="nav-item ms-3">
                  <button
                    onClick={handleLogout}
                    className="btn-logout"
                  >
                    <FaSignOutAlt className="me-1" />
                    Logout
                  </button>
                </li>
              ) : (
                <li className="nav-item ms-3">
                  <Link
                    to="/login"
                    className="btn-login"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      {/* Styles */}
      <style>{`
        .navbar {
          padding: 1rem 0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 1000;
        }

        .navbar-top {
          background: rgba(11, 6, 21, 0.95);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(139, 92, 246, 0.2);
        }

        .navbar-scrolled {
          background: rgba(11, 6, 21, 0.98);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          box-shadow: 0 4px 30px rgba(139, 92, 246, 0.3);
          padding: 0.5rem 0;
        }

        .navbar-brand {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.5rem;
          color: #F5F3FF;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          min-width: 40px;
          min-height: 40px;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          color: white;
          box-shadow: 0 4px 15px rgba(220, 38, 38, 0.4);
          transition: all 0.3s ease;
          flex-shrink: 0;
        }

        .navbar-brand:hover .brand-icon {
          transform: rotate(10deg) scale(1.1);
          box-shadow: 0 6px 20px rgba(220, 38, 38, 0.5);
        }

        .brand-text {
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-link {
          position: relative;
          color: #C7BADF;
          font-weight: 500;
          font-size: 1rem;
          padding: 0.5rem 1rem;
          transition: all 0.3s ease;
          text-decoration: none;
          display: flex;
          align-items: center;
        }

        .nav-link.dashboard-link {
          color: #EF4444;
          font-weight: 600;
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #DC2626, #EF4444);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #F5F3FF;
        }

        .nav-link:hover::before,
        .nav-link.active::before {
          width: 80%;
        }

        .btn-login {
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          color: white;
          padding: 0.6rem 1.8rem;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.95rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
          display: inline-block;
        }

        .btn-login:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(236, 72, 153, 0.5);
          color: white;
        }

        .btn-logout {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
          padding: 0.6rem 1.8rem;
          border-radius: 25px;
          font-weight: 600;
          font-size: 0.95rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(239, 68, 68, 0.3);
          display: inline-flex;
          align-items: center;
        }

        .btn-logout:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(239, 68, 68, 0.4);
        }

        /* Mobile Toggler */
        .navbar-toggler {
          padding: 0;
          width: 30px;
          height: 30px;
          position: relative;
        }

        .toggler-icon {
          display: block;
          width: 100%;
          height: 100%;
          position: relative;
        }

        .toggler-icon span {
          display: block;
          position: absolute;
          height: 3px;
          width: 100%;
          background: linear-gradient(90deg, #DC2626, #EF4444);
          border-radius: 3px;
          opacity: 1;
          left: 0;
          transform: rotate(0deg);
          transition: 0.25s ease-in-out;
        }

        .toggler-icon span:nth-child(1) {
          top: 0px;
        }

        .toggler-icon span:nth-child(2) {
          top: 10px;
        }

        .toggler-icon span:nth-child(3) {
          top: 20px;
        }

        .toggler-icon.open span:nth-child(1) {
          top: 10px;
          transform: rotate(135deg);
        }

        .toggler-icon.open span:nth-child(2) {
          opacity: 0;
          left: -60px;
        }

        .toggler-icon.open span:nth-child(3) {
          top: 10px;
          transform: rotate(-135deg);
        }

        /* Mobile Menu */
        @media (max-width: 991px) {
          .navbar-collapse {
            background: rgba(20, 11, 40, 0.98);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            margin-top: 1rem;
            padding: 1.5rem;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(139, 92, 246, 0.3);
          }

          .navbar-nav {
            gap: 0.5rem;
          }

          .nav-item {
            margin: 0 !important;
          }

          .nav-link {
            padding: 0.75rem 1rem;
            border-radius: 10px;
          }

          .nav-link:hover {
            background: rgba(139, 92, 246, 0.1);
          }

          .btn-login,
          .btn-logout {
            margin-top: 1rem;
            width: 100%;
            text-align: center;
            justify-content: center;
          }
        }

        /* Smooth transitions */
        .transition-all {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </>
  );
}

export default Navbar;
