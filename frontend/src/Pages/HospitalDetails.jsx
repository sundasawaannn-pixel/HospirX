import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaStar, FaArrowLeft, FaHospital } from "react-icons/fa";
import API_BASE_URL from "../config";

function HospitalDetails() {
  const { id } = useParams();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHospital = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/hospitals/${id}`);
        // Handle different response structures potentially
        const data = response.data.hospital || response.data;
        setHospital(data);
      } catch (err) {
        console.error("Error fetching hospital details:", err);
        setError("Failed to load hospital details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchHospital();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading hospital details...</p>
        </div>
        <Footer />
        <style>{`
          .loading-container {
            min-height: 60vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding-top: 80px;
          }
          .spinner {
            width: 50px;
            height: 50px;
            border: 4px solid #f3f3f3;
            border-top: 4px solid #DC2626;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin-bottom: 1rem;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </>
    );
  }

  if (error || !hospital) {
    return (
      <>
        <Navbar />
        <div className="error-container">
          <h2>Hospital not found</h2>
          <p className="error-message">{error || "The requested hospital could not be found."}</p>
          <div className="debug-info">
            <small>Requested ID: {id}</small>
          </div>
          <Link to="/hospitals" className="btn-back">
            <FaArrowLeft /> Back to Hospitals
          </Link>
        </div>
        <Footer />
        <style>{`
          .error-container {
            min-height: 60vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding-top: 80px;
            text-align: center;
          }
          .error-message {
            color: #d63031;
            margin: 1rem 0;
          }
          .debug-info {
            background: #f1f2f6;
            padding: 0.5rem 1rem;
            border-radius: 4px;
            color: #636e72;
            margin-bottom: 1rem;
          }
          .btn-back {
            margin-top: 1.5rem;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            text-decoration: none;
            color: #DC2626;
            font-weight: 600;
          }
        `}</style>
      </>
    );
  }

  // Helper to resolve image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"; // Fallback
    if (imagePath.startsWith("http")) return imagePath;
    return `${API_BASE_URL}${imagePath}`;
  };

  return (
    <>
      <Navbar />
      
      <div className="hospital-details-page">
        {/* Banner Image */}
        <div className="hospital-banner" style={{ backgroundImage: `url(${getImageUrl(hospital.image)})` }}>
          <div className="banner-overlay"></div>
          <div className="container banner-content">
            <Link to="/hospitals" className="back-link">
              <FaArrowLeft /> Back to List
            </Link>
            <h1 className="hospital-name">{hospital.name}</h1>
            <div className="hospital-location">
              <FaMapMarkerAlt /> {hospital.city}, {hospital.address}
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="container content-section">
          <div className="row">
            {/* Left Column: Main Info */}
            <div className="col-lg-8">
              <div className="info-card">
                <div className="section-header">
                  <div className="icon-box">
                    <FaHospital />
                  </div>
                  <h3>About the Hospital</h3>
                </div>
                
                <div className="description-content">
                  <p>{hospital.description || "No description available for this hospital."}</p>
                </div>
                
                <div className="stats-grid">
                  <div className="stat-box">
                    <span className="stat-value">24/7</span>
                    <span className="stat-label">Emergency</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-value">50+</span>
                    <span className="stat-label">Specialists</span>
                  </div>
                  <div className="stat-box">
                    <span className="stat-value">4.5</span>
                    <span className="stat-label">Rating</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact & Sidebar */}
            <div className="col-lg-4">
              <div className="contact-card">
                <h3>Contact Information</h3>
                <div className="contact-list">
                  <div className="contact-item">
                    <FaMapMarkerAlt className="contact-icon" />
                    <div>
                      <label>Address</label>
                      <p>{hospital.address}, {hospital.city}</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaPhone className="contact-icon" />
                    <div>
                      <label>Phone</label>
                      <p>{hospital.phone}</p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <FaEnvelope className="contact-icon" />
                    <div>
                      <label>Email</label>
                      <p>{hospital.email}</p>
                    </div>
                  </div>
                </div>
                <Link to="/#appointment" className="btn-book-appointment">
                  Book Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        .hospital-details-page {
          min-height: 100vh;
          background: #f8f9fa;
          padding-top: 80px;
        }

        .hospital-banner {
          height: 400px;
          background-size: cover;
          background-position: center;
          position: relative;
          display: flex;
          align-items: flex-end;
          padding-bottom: 4rem;
        }

        .banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.8));
        }

        .banner-content {
          position: relative;
          z-index: 2;
          color: white;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          margin-bottom: 1.5rem;
          font-weight: 500;
          transition: color 0.3s;
        }

        .back-link:hover {
          color: white;
        }

        .hospital-name {
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }

        .hospital-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.2rem;
          opacity: 0.9;
        }

        .content-section {
          transform: translateY(-50px);
          position: relative;
          z-index: 3;
        }

        .info-card {
          background: white;
          padding: 2.5rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
          margin-bottom: 2rem;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .icon-box {
          width: 50px;
          height: 50px;
          background: rgba(0, 102, 204, 0.1);
          color: #DC2626;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
        }

        .section-header h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2D3436;
          margin: 0;
        }

        .description {
          line-height: 1.8;
          color: #636E72;
          font-size: 1.1rem;
          margin-bottom: 2.5rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .stat-box {
          background: #F8F9FA;
          padding: 1.5rem;
          border-radius: 16px;
          text-align: center;
        }

        .stat-value {
          display: block;
          font-size: 1.8rem;
          font-weight: 700;
          color: #DC2626;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          color: #636E72;
          font-weight: 500;
        }

        .contact-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.05);
          position: sticky;
          top: 100px;
        }

        .contact-card h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1.5rem;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .contact-item {
          display: flex;
          gap: 1rem;
        }

        .contact-icon {
          font-size: 1.2rem;
          color: #DC2626;
          margin-top: 0.2rem;
        }

        .contact-item label {
          display: block;
          font-size: 0.9rem;
          font-weight: 600;
          color: #2D3436;
          margin-bottom: 0.2rem;
        }

        .contact-item p {
          margin: 0;
          color: #636E72;
          font-size: 0.95rem;
        }

        .btn-book-appointment {
          width: 100%;
          background: linear-gradient(135deg, #DC2626 0%, #DC2626 100%);
          color: white;
          border: none;
          padding: 1rem;
          border-radius: 12px;
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-book-appointment:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 102, 204, 0.3);
        }

        @media (max-width: 991px) {
          .hospital-banner {
            height: 300px;
          }
          .hospital-name {
            font-size: 2rem;
          }
          .content-section {
            transform: translateY(-30px);
          }
        }
      `}</style>
    </>
  );
}

export default HospitalDetails;
