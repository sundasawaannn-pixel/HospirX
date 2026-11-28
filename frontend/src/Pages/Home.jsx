import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import HospitalCard from "../components/HospitalCard";
import AppointmentForm from "../components/AppointmentForm";
import Chatbot from "../components/chatbot.jsx";
import { FaHeartbeat, FaUserMd, FaLaptopMedical, FaAmbulance, FaCheckCircle } from "react-icons/fa";

import axios from "axios";
import API_BASE_URL from "../config";

function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingHospitals, setLoadingHospitals] = useState(true);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    
    // Fetch Hospitals
    const fetchHospitals = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/hospitals`);
        const data = response.data.hospitals || [];
        // Process images and take first 3 for display
        const processedHospitals = data.slice(0, 3).map(hospital => ({
          ...hospital,
          image: hospital.image 
            ? (hospital.image.startsWith('http') ? hospital.image : `${API_BASE_URL}${hospital.image}`)
            : null
        }));
        setHospitals(processedHospitals);
      } catch (error) {
        console.error("Error fetching hospitals:", error);
      } finally {
        setLoadingHospitals(false);
      }
    };

    fetchHospitals();
    
    // Fetch Doctors
    const fetchDoctors = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/users/doctors`);
        const data = response.data.doctors || [];
        setDoctors(data.slice(0, 6)); // Display first 6 doctors
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoadingDoctors(false);
      }
    };
    
    fetchDoctors();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { number: "10K+", label: "Happy Patients" },
    { number: "500+", label: "Expert Doctors" },
    { number: "50+", label: "Partner Hospitals" },
    { number: "24/7", label: "Emergency Care" },
  ];

  const services = [
    {
      title: "Cardiology",
      description: "Expert cardiac care with advanced monitoring systems and experienced specialists.",
      icon: <FaHeartbeat />,
    },
    {
      title: "Diagnostics",
      description: "Fast and accurate medical testing powered by AI and cutting-edge technology.",
      icon: <FaLaptopMedical />,
    },
    {
      title: "Specialist Doctors",
      description: "Connect with top-certified healthcare professionals across all specialties.",
      icon: <FaUserMd />,
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background" style={{ transform: `translateY(${scrollY * 0.5}px)` }}></div>
        <div className="hero-overlay"></div>
        
        <div className="container hero-content">
          <div className="row align-items-center">
            <div className="col-lg-6 hero-text">
              <div className="hero-badge">
                <FaCheckCircle className="badge-icon" />
                <span>Trusted Healthcare Platform</span>
              </div>
              
              <h1 className="hero-title">
                Your Health,
                <span className="gradient-text"> Our Priority</span>
              </h1>
              
              <p className="hero-description">
                Experience world-class healthcare with MediSphere. Connect with expert doctors,
                book appointments instantly, and access AI-powered health assistance 24/7.
              </p>
              
              <div className="hero-buttons">
                <a href="#appointment" className="btn-primary-hero">
                  <span>Book Appointment</span>
                  <FaCheckCircle />
                </a>
                <a href="#services" className="btn-secondary-hero">
                  <span>Our Services</span>
                </a>
              </div>

              {/* Visitor CTA */}
              <div className="visitor-cta">
                {localStorage.getItem('token') ? (
                  <Link to="/patient/dashboard" className="cta-box glass-effect">
                    <div className="cta-icon">
                      <FaUserMd />
                    </div>
                    <div>
                      <span className="cta-label">Welcome Back!</span>
                      <span className="cta-text">Go to your Dashboard</span>
                    </div>
                    <FaCheckCircle className="cta-arrow" />
                  </Link>
                ) : (
                  <Link to="/login" className="cta-box glass-effect">
                    <div className="cta-icon">
                      <FaHeartbeat />
                    </div>
                    <div>
                      <span className="cta-label">Existing Patient?</span>
                      <span className="cta-text">Login to view appointments</span>
                    </div>
                    <FaCheckCircle className="cta-arrow" />
                  </Link>
                )}
              </div>

              {/* Stats */}
              <div className="hero-stats">
                {stats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <h3 className="stat-number">{stat.number}</h3>
                    <p className="stat-label">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6 hero-image">
              <div className="floating-card card-1">
                <FaHeartbeat className="float-icon" />
                <div>
                  <h6>Heart Rate</h6>
                  <p>Normal - 72 BPM</p>
                </div>
              </div>
              
              <div className="floating-card card-2">
                <FaUserMd className="float-icon" />
                <div>
                  <h6>Expert Doctors</h6>
                  <p>500+ Specialists</p>
                </div>
              </div>
              
              <div className="floating-card card-3">
                <FaAmbulance className="float-icon" />
                <div>
                  <h6>Emergency</h6>
                  <p>24/7 Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>


      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Key Services</h2>
            <p className="section-subtitle">
              Comprehensive healthcare solutions tailored to your needs
            </p>
          </div>

          <div className="row g-4">
            {services.map((service, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="service-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
                  <ServiceCard {...service} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="doctors-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Expert Doctors</h2>
            <p className="section-subtitle">
              Meet our team of highly qualified medical professionals
            </p>
          </div>

          <div className="row g-4">
            {loadingDoctors ? (
              <div className="loading-doctors">
                <div className="spinner"></div>
                <p>Loading doctors...</p>
              </div>
            ) : doctors.length > 0 ? (
              doctors.map((doctor, index) => (
                <div key={doctor._id || index} className="col-lg-4 col-md-6">
                  <div className="doctor-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="doctor-card">
                      <div className="doctor-image-container">
                        {(doctor.avatarUrl || doctor.image) ? (
                          <img src={(() => { const url = doctor.avatarUrl || doctor.image; return url.startsWith('http') ? url : `${API_BASE_URL}${url}`; })()} alt={doctor.name} className="doctor-image" />
                        ) : (
                          <div className="doctor-icon-placeholder">
                            <FaUserMd />
                          </div>
                        )}
                      </div>
                      <div className="doctor-info">
                        <h4 className="doctor-name">Dr. {doctor.name}</h4>
                        <p className="doctor-specialty">{doctor.specialization || 'General Physician'}</p>
                      </div>
                      <div className="doctor-details">
                        <div className="detail-row">
                          <FaCheckCircle className="check-icon" />
                          <span>Certified Professional</span>
                        </div>
                        <div className="detail-row">
                          <FaHeartbeat className="check-icon" />
                          <span>{doctor.qualifications || 'MBBS, MD'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-doctors">
                <FaUserMd />
                <p>No doctors available at the moment</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Partner Hospitals Section */}
      <section className="hospitals-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Partner Hospitals</h2>
            <p className="section-subtitle">
              Trusted healthcare facilities across the country
            </p>
          </div>

          <div className="row g-4">
            {hospitals.map((hospital, index) => (
              <div key={index} className="col-lg-4 col-md-6">
                <div className="hospital-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
                  <HospitalCard {...hospital} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Section */}
      <section id="appointment" className="appointment-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Book Your Appointment</h2>
            <p className="section-subtitle">
              Schedule a consultation with our expert doctors
            </p>
          </div>

          <AppointmentForm />
        </div>
      </section>

      <Chatbot />
      <Footer />

      <style>{`
        /* Hero Section */
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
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
          padding: 4rem 0;
        }

        .hero-text {
          color: white;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 0.6rem 1.2rem;
          border-radius: 25px;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(255, 255, 255, 0.3);
          animation: fadeInDown 0.8s ease-out;
        }

        .badge-icon {
          color: #DC2626;
        }

        .hero-title {
          font-family: 'Poppins', sans-serif;
          font-size: 4rem;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 1.5rem;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .gradient-text {
          background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.2rem;
          line-height: 1.8;
          margin-bottom: 2.5rem;
          opacity: 0.95;
          max-width: 90%;
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          animation: fadeInUp 0.8s ease-out 0.6s both;
        }

        .btn-primary-hero {
          background: white;
          color: #DC2626;
          padding: 1rem 2rem;
          border-radius: 14px;
          font-weight: 700;
          font-size: 1.1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);
        }

        .btn-primary-hero:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 35px rgba(220, 38, 38, 0.4);
          color: #DC2626;
        }

        .btn-secondary-hero {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: white;
          padding: 1rem 2rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .btn-secondary-hero:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: translateY(-3px);
          color: white;
        }

        .visitor-cta {
          margin-bottom: 3rem;
          animation: fadeInUp 0.8s ease-out 0.7s both;
        }

        .cta-box {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          border-radius: 16px;
          text-decoration: none;
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
          color: white;
        }

        .cta-box:hover {
          background: rgba(255, 255, 255, 0.25);
          transform: translateX(5px);
          color: white;
        }

        .cta-icon {
          font-size: 1.5rem;
          color: #FFD700;
        }

        .cta-label {
          display: block;
          font-size: 0.8rem;
          opacity: 0.9;
        }

        .cta-text {
          display: block;
          font-size: 1rem;
          font-weight: 600;
        }

        .cta-arrow {
          margin-left: 0.5rem;
          opacity: 0.8;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          animation: fadeInUp 0.8s ease-out 0.8s both;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-family: 'Poppins', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
          color: white;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.9;
          margin: 0;
        }

        .hero-image {
          position: relative;
          height: 500px;
        }

        .hero-image .floating-card {
          position: absolute;
          padding: 1.2rem 1.5rem;
          /* Removed background/border to fix "reflection" issue user reported */
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          display: flex;
          align-items: center;
          gap: 1rem;
          animation: float 3s ease-in-out infinite;
          z-index: 2;
        }

        .floating-card h6 {
          margin: 0;
          font-weight: 700;
          font-size: 0.95rem;
          color: #FFFFFF;
        }

        .floating-card p {
          margin: 0;
          font-size: 0.85rem;
          color: #E5E5E5;
        }

        .float-icon {
          font-size: 2rem;
          color: #DC2626;
        }

        .card-1 {
          top: 10%;
          left: 5%;
          animation-delay: 0s;
        }

        .card-2 {
          top: 50%;
          right: 5%;
          animation-delay: 0.5s;
        }

        .card-3 {
          bottom: 10%;
          left: 10%;
          animation-delay: 1s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }



        .services-section,
        .appointment-section {
          padding: 5rem 0;
          background: #000000;
        }

        .hospitals-section,
        .doctors-section {
          padding: 5rem 0;
        }

        .doctors-section {
          background: linear-gradient(180deg, #000000 0%, #1a1a1a 100%);
        }

        .hospitals-section {
          background: linear-gradient(180deg, #1a1a1a 0%, #000000 100%);
        }

        .doctor-card {
          background: var(--bg-card);
          border-radius: 20px;
          padding: 2.5rem;
          text-align: center;
          border: 1px solid rgba(220, 38, 38, 0.2);
          box-shadow: 0 10px 30px rgba(220, 38, 38, 0.2);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .doctor-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #DC2626 0%, #EF4444 100%);
          transform: scaleX(0);
          transition: transform 0.4s ease;
        }

        .doctor-card:hover::before {
          transform: scaleX(1);
        }

        .doctor-card:hover {
          transform: translateY(-10px);
          border-color: rgba(220, 38, 38, 0.4);
          box-shadow: 0 20px 50px rgba(220, 38, 38, 0.3);
        }

        .doctor-icon {
          width: 100px;
          height: 100px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          color: white;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
          transition: all 0.3s ease;
        }

        .doctor-image-container {
          width: 100px;
          height: 100px;
          margin: 0 auto 1.5rem;
          border-radius: 50%;
          overflow: hidden;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
          transition: all 0.3s ease;
        }

        .doctor-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .doctor-icon-placeholder {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          color: white;
        }

        .doctor-card:hover .doctor-image-container {
          transform: scale(1.1);
          box-shadow: 0 12px 35px rgba(220, 38, 38, 0.5);
        }

        .doctor-card:hover .doctor-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 12px 35px rgba(220, 38, 38, 0.5);
        }

        .doctor-name {
          font-size: 1.5rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 0.5rem;
        }

        .doctor-specialty {
          font-size: 1.1rem;
          color: #DC2626;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .doctor-details {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .detail-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #E5E5E5;
          font-size: 0.95rem;
        }

        .check-icon {
          color: #DC2626;
          font-size: 1.1rem;
        }

        .loading-doctors,
        .empty-doctors {
          text-align: center;
          padding: 4rem;
          color: #E5E5E5;
          width: 100%;
        }

        .loading-doctors .spinner,
        .empty-doctors svg {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #DC2626;
        }

        .spinner {
          width: 60px;
          height: 60px;
          border: 5px solid rgba(220, 38, 38, 0.2);
          border-top-color: #DC2626;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .doctor-wrapper {
          animation: fadeInUp 0.6s ease-out both;
        }


        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title {
          font-family: 'Poppins', sans-serif;
          font-size: 2.8rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          font-size: 1.2rem;
          color: #E5E5E5;
          max-width: 600px;
          margin: 0 auto;
        }

        .service-wrapper,
        .hospital-wrapper {
          animation: fadeInUp 0.6s ease-out both;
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
        @media (max-width: 991px) {
          .hero-title {
            font-size: 3rem;
          }

          .hero-description {
            font-size: 1.1rem;
            max-width: 100%;
          }

          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .hero-image {
            display: none;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .btn-primary-hero,
          .btn-secondary-hero {
            justify-content: center;
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            min-height: auto;
            padding: 6rem 0 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .section-title {
            font-size: 2.2rem;
          }

          .stat-number {
            font-size: 2rem;
          }

          .services-section,
          .hospitals-section,
          .appointment-section {
            padding: 3rem 0;
          }
        }
      `}</style>
    </>
  );
}

export default Home;
