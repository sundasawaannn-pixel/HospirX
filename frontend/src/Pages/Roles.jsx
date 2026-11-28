import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RoleCard from "../components/RoleCard";
import { FaUserMd, FaHospital, FaUser, FaArrowRight } from "react-icons/fa";

function Roles() {
  const roles = [
    {
      title: "Patient",
      description: "Book appointments, communicate with doctors, view medical history, and access AI health assistance 24/7.",
      icon: <FaUser />,
      gradient: "linear-gradient(135deg, #DC2626 0%, #991B1B 100%)",
      features: ["Book Appointments", "Medical Records", "AI Chatbot", "Prescription Access"]
    },
    {
      title: "Doctor",
      description: "Manage appointments, access patient data, update medical records, and provide expert care securely.",
      icon: <FaUserMd />,
      gradient: "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
      features: ["Patient Management", "Appointment Scheduling", "Medical Records", "Secure Communication"]
    },
    {
      title: "Hospital Admin",
      description: "Oversee hospital operations, manage staff, monitor appointments, and ensure smooth healthcare workflows.",
      icon: <FaHospital />,
      gradient: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
      features: ["Staff Management", "Analytics Dashboard", "Resource Planning", "System Administration"]
    },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="roles-hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        
        <div className="container hero-content">
          <div className="hero-badge">
            <span>Choose Your Role</span>
          </div>
          
          <h1 className="hero-title">
            Join MediSphere as a
            <span className="gradient-text"> Healthcare Professional</span>
          </h1>
          
          <p className="hero-description">
            Each user in MediSphere has a unique role to ensure smooth, secure,
            and collaborative healthcare management. Select your role to get started.
          </p>
        </div>

        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#000000"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Roles Section */}
      <section className="roles-section">
        <div className="container">
          <div className="row g-4">
            {roles.map((role, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="role-wrapper" style={{ animationDelay: `${index * 0.15}s` }}>
                  <RoleCard {...role} />
                  
                  {/* Features List */}
                  <div className="role-features">
                    <h6>Key Features:</h6>
                    <ul>
                      {role.features.map((feature, idx) => (
                        <li key={idx}>
                          <FaArrowRight className="feature-arrow" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="roles-cta">
            <h3>Ready to Get Started?</h3>
            <p>Create your account and join thousands of healthcare professionals</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn-primary-cta">
                <span>Sign Up Now</span>
                <FaArrowRight />
              </Link>
              <Link to="/login" className="btn-secondary-cta">
                <span>Already have an account?</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        /* Hero Section */
        .roles-hero {
          position: relative;
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding-top: 80px;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: white;
          padding: 3rem 0;
        }

        .hero-badge {
          display: inline-block;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 0.6rem 1.5rem;
          border-radius: 25px;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
          animation: fadeInDown 0.8s ease-out;
        }

        .hero-title {
          font-family: 'Poppins', sans-serif;
          font-size: 3.5rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 1.5rem;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .gradient-text {
          background: linear-gradient(135deg, #EF4444 0%, #DC2626 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.2rem;
          line-height: 1.8;
          opacity: 0.95;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        .hero-wave {
          position: absolute;
          bottom: -1px;
          left: 0;
          width: 100%;
          z-index: 2;
        }

        .hero-wave svg {
          display: block;
          width: 100%;
          height: 120px;
        }

        /* Roles Section */
        .roles-section {
          padding: 5rem 0;
          background: #000000;
        }

        .role-wrapper {
          animation: fadeInUp 0.6s ease-out both;
          margin-bottom: 2rem;
        }

        .role-features {
          background: #1a1a1a;
          border-radius: 16px;
          padding: 1.5rem;
          margin-top: 1rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 2px solid rgba(220, 38, 38, 0.3);
        }

        .role-features h6 {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 1rem;
          font-size: 1rem;
        }

        .role-features ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .role-features li {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 0;
          color: #E5E5E5;
          font-size: 0.95rem;
        }

        .feature-arrow {
          color: #DC2626;
          font-size: 0.8rem;
        }

        /* CTA Section */
        .roles-cta {
          text-align: center;
          margin-top: 5rem;
          padding: 3rem;
          background: rgba(220, 38, 38, 0.1);
          border-radius: 24px;
          border: 2px solid rgba(220, 38, 38, 0.3);
        }

        .roles-cta h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 1rem;
        }

        .roles-cta p {
          font-size: 1.2rem;
          color: #E5E5E5;
          margin-bottom: 2rem;
        }

        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn-primary-cta {
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          color: white;
          padding: 1rem 2.5rem;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1.1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
        }

        .btn-primary-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(220, 38, 38, 0.5);
          color: white;
        }

        .btn-secondary-cta {
          background: transparent;
          color: #DC2626;
          padding: 1rem 2.5rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          border: 2px solid #DC2626;
        }

        .btn-secondary-cta:hover {
          background: #DC2626;
          color: white;
          transform: translateY(-3px);
        }

        /* Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .roles-hero {
            min-height: 50vh;
            padding: 6rem 0 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-description {
            font-size: 1.1rem;
          }

          .roles-section {
            padding: 3rem 0;
          }

          .roles-cta {
            padding: 2rem 1.5rem;
            margin-top: 3rem;
          }

          .roles-cta h3 {
            font-size: 2rem;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .btn-primary-cta,
          .btn-secondary-cta {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}

export default Roles;