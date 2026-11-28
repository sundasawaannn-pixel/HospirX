import React from "react";
import { Link } from "react-router-dom";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaInstagram,
  FaStethoscope,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaHeart
} from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="footer-modern">
        {/* Main Footer Content */}
        <div className="footer-content">
          <div className="container">
            <div className="row g-4">
              {/* About Section */}
              <div className="col-lg-4 col-md-6">
                <div className="footer-section">
                  <div className="footer-brand">
                    <div className="brand-icon">
                      <FaStethoscope />
                    </div>
                    <h4>MediSphere</h4>
                  </div>
                  <p className="footer-description">
                    Your digital healthcare partner — securely connecting hospitals,
                    patients, and doctors through AI-powered services for a healthier tomorrow.
                  </p>
                  <div className="social-links">
                    {[
                      { icon: FaFacebookF, href: "#", color: "#1877F2" },
                      { icon: FaTwitter, href: "#", color: "#1DA1F2" },
                      { icon: FaLinkedinIn, href: "#", color: "#0A66C2" },
                      { icon: FaInstagram, href: "#", color: "#E4405F" },
                    ].map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="social-link"
                        style={{ "--social-color": social.color }}
                        aria-label={`Social link ${index + 1}`}
                      >
                        <social.icon />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="col-lg-2 col-md-6">
                <div className="footer-section">
                  <h5 className="footer-title">Quick Links</h5>
                  <ul className="footer-links">
                    {[
                      { label: "Home", path: "/" },
                      { label: "About Us", path: "/about" },
                      { label: "Hospitals", path: "/hospitals" },
                      { label: "Roles", path: "/roles" },
                      { label: "Contact", path: "/contact" },
                    ].map((link) => (
                      <li key={link.label}>
                        <Link to={link.path}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Services */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-section">
                  <h5 className="footer-title">Our Services</h5>
                  <ul className="footer-links">
                    <li><a href="#appointment">Book Appointment</a></li>
                    <li><a href="#doctors">Find Doctors</a></li>
                    <li><a href="#hospitals">Partner Hospitals</a></li>
                    <li><a href="#chatbot">AI Health Assistant</a></li>
                    <li><a href="#emergency">Emergency Care</a></li>
                  </ul>
                </div>
              </div>

              {/* Contact Info */}
              <div className="col-lg-3 col-md-6">
                <div className="footer-section">
                  <h5 className="footer-title">Contact Us</h5>
                  <ul className="contact-info">
                    <li>
                      <FaMapMarkerAlt />
                      <span>123 Healthcare Ave, Medical City</span>
                    </li>
                    <li>
                      <FaPhone />
                      <span>+1 (555) 123-4567</span>
                    </li>
                    <li>
                      <FaEnvelope />
                      <span>support@medisphere.com</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6 text-center text-md-start">
                <p className="copyright">
                  © {currentYear} <strong>MediSphere</strong>. All Rights Reserved.
                </p>
              </div>
              <div className="col-md-6 text-center text-md-end">
                <p className="made-with">
                  Made with <FaHeart className="heart-icon" /> for better healthcare
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Styles */}
      <style>{`
        .footer-modern {
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          color: white;
          margin-top: 5rem;
          position: relative;
          overflow: hidden;
        }

        .footer-modern::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.4;
        }

        .footer-content {
          padding: 4rem 0 2rem;
          position: relative;
          z-index: 1;
        }

        .footer-section {
          margin-bottom: 2rem;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .footer-brand .brand-icon {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .footer-brand .brand-icon:hover {
          transform: rotate(10deg) scale(1.1);
          background: rgba(255, 255, 255, 0.3);
        }

        .footer-brand h4 {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.8rem;
          color: white;
        }

        .footer-description {
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .social-link:hover {
          background: var(--social-color);
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
          color: white;
        }

        .footer-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          color: white;
          position: relative;
          padding-bottom: 0.5rem;
        }

        .footer-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: rgba(255, 255, 255, 0.5);
          border-radius: 2px;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 0.75rem;
        }

        .footer-links a {
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-block;
          position: relative;
          padding-left: 1rem;
        }

        .footer-links a::before {
          content: '→';
          position: absolute;
          left: 0;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .footer-links a:hover {
          color: white;
          padding-left: 1.5rem;
        }

        .footer-links a:hover::before {
          opacity: 1;
          left: 0;
        }

        .contact-info {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .contact-info li {
          display: flex;
          align-items: start;
          gap: 1rem;
          margin-bottom: 1rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .contact-info li svg {
          margin-top: 0.25rem;
          font-size: 1.1rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .footer-bottom {
          background: rgba(0, 0, 0, 0.2);
          padding: 1.5rem 0;
          position: relative;
          z-index: 1;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .copyright,
        .made-with {
          margin: 0;
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.95rem;
        }

        .copyright strong {
          color: white;
          font-weight: 600;
        }

        .heart-icon {
          color: #ff6b6b;
          animation: heartbeat 1.5s ease-in-out infinite;
          margin: 0 0.25rem;
        }

        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.2);
          }
          50% {
            transform: scale(1);
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .footer-content {
            padding: 3rem 0 1.5rem;
          }

          .footer-brand {
            justify-content: center;
            text-align: center;
          }

          .footer-description {
            text-align: center;
          }

          .social-links {
            justify-content: center;
          }

          .footer-title {
            text-align: center;
          }

          .footer-title::after {
            left: 50%;
            transform: translateX(-50%);
          }

          .footer-links {
            text-align: center;
          }

          .footer-links a {
            padding-left: 0;
          }

          .footer-links a:hover {
            padding-left: 0;
          }

          .footer-links a::before {
            display: none;
          }

          .contact-info {
            text-align: center;
          }

          .contact-info li {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}

export default Footer;
