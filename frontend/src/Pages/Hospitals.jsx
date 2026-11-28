import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HospitalCard from "../components/HospitalCard";
import { FaHospital, FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import API_BASE_URL from "../config";

function Hospitals() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("all");

  useEffect(() => {
    fetchHospitals();
  }, []);

  const fetchHospitals = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/hospitals`);
      const data = response.data.hospitals || [];
      const processedHospitals = data.map(hospital => ({
        ...hospital,
        image: hospital.image 
          ? (hospital.image.startsWith('http') ? hospital.image : `${API_BASE_URL}${hospital.image}`)
          : null
      }));
      setHospitals(processedHospitals);
    } catch (error) {
      console.error("Error fetching hospitals:", error);
      // Fallback data
      setHospitals([
        {
          _id: "1",
          name: "CityCare Hospital",
          location: "Islamabad",
          image: "https://plus.unsplash.com/premium_photo-1664472724750-85f113ff246e?auto=format&fit=crop&w=900&q=80",
          rating: 4.8,
        },
        {
          _id: "2",
          name: "Wellness Clinic",
          location: "Lahore",
          image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80",
          rating: 4.6,
        },
        {
          _id: "3",
          name: "LifeLine Medical Center",
          location: "Karachi",
          image: "https://images.unsplash.com/photo-1580281657642-69aabb86e6a7?auto=format&fit=crop&w=900&q=80",
          rating: 4.9,
        },
        {
          _id: "4",
          name: "Metro Health Hospital",
          location: "Islamabad",
          image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80",
          rating: 4.7,
        },
        {
          _id: "5",
          name: "Prime Care Medical",
          location: "Lahore",
          image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80",
          rating: 4.5,
        },
        {
          _id: "6",
          name: "Advanced Healthcare",
          location: "Karachi",
          image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=900&q=80",
          rating: 4.8,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const cities = ["all", ...new Set(hospitals.map(h => h.location))];

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = selectedCity === "all" || hospital.location === selectedCity;
    return matchesSearch && matchesCity;
  });

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hospitals-hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        
        <div className="container hero-content">
          <div className="hero-badge">
            <FaHospital className="badge-icon" />
            <span>Partner Network</span>
          </div>
          
          <h1 className="hero-title">
            Our Partner
            <span className="gradient-text"> Hospitals</span>
          </h1>
          
          <p className="hero-description">
            MediSphere connects with leading healthcare institutions across the country,
            ensuring that patients receive trusted, quality care from the best medical providers.
          </p>

          {/* Search Bar */}
          <div className="search-wrapper">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search hospitals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-box">
              <FaMapMarkerAlt className="filter-icon" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="filter-select"
              >
                {cities.map(city => (
                  <option key={city} value={city}>
                    {city === "all" ? "All Cities" : city}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#ffffff"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Hospitals Grid */}
      <section className="hospitals-section">
        <div className="container">
          {loading ? (
            <div className="loading-state">
              <div className="spinner-large"></div>
              <p>Loading hospitals...</p>
            </div>
          ) : filteredHospitals.length > 0 ? (
            <>
              <div className="results-info">
                <h3>Found {filteredHospitals.length} hospitals</h3>
              </div>
              <div className="row g-4">
                {filteredHospitals.map((hospital, index) => (
                  <div key={hospital._id} className="col-lg-4 col-md-6">
                    <div className="hospital-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
                      <HospitalCard {...hospital} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="no-results">
              <FaHospital className="no-results-icon" />
              <h3>No hospitals found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      <Footer />

      <style>{`
        /* Hero Section */
        .hospitals-hero {
          position: relative;
          min-height: 70vh;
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
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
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
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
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

        .badge-icon {
          color: #FFD700;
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
          background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-description {
          font-size: 1.2rem;
          line-height: 1.8;
          opacity: 0.95;
          max-width: 700px;
          margin: 0 auto 3rem;
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }

        .search-wrapper {
          display: flex;
          gap: 1rem;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out 0.6s both;
        }

        .search-box,
        .filter-box {
          position: relative;
          flex: 1;
        }

        .filter-box {
          flex: 0 0 200px;
        }

        .search-icon,
        .filter-icon {
          position: absolute;
          left: 1.25rem;
          top: 50%;
          transform: translateY(-50%);
          color: #636E72;
          font-size: 1.1rem;
          z-index: 1;
        }

        .search-input,
        .filter-select {
          width: 100%;
          padding: 1rem 1rem 1rem 3.5rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 14px;
          font-size: 1rem;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          color: #2D3436;
          outline: none;
          transition: all 0.3s ease;
        }

        .search-input:focus,
        .filter-select:focus {
          border-color: white;
          background: white;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .search-input::placeholder {
          color: #ADB5BD;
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

        /* Hospitals Section */
        .hospitals-section {
          padding: 5rem 0;
          background: white;
        }

        .results-info {
          text-align: center;
          margin-bottom: 3rem;
        }

        .results-info h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #2D3436;
        }

        .hospital-wrapper {
          animation: fadeInUp 0.6s ease-out both;
        }

        .loading-state {
          text-align: center;
          padding: 5rem 0;
        }

        .spinner-large {
          width: 60px;
          height: 60px;
          border: 5px solid #E9ECEF;
          border-top-color: #DC2626;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1.5rem;
        }

        .loading-state p {
          color: #636E72;
          font-size: 1.1rem;
        }

        .no-results {
          text-align: center;
          padding: 5rem 0;
        }

        .no-results-icon {
          font-size: 5rem;
          color: #E9ECEF;
          margin-bottom: 1.5rem;
        }

        .no-results h3 {
          font-family: 'Poppins', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          color: #2D3436;
          margin-bottom: 1rem;
        }

        .no-results p {
          color: #636E72;
          font-size: 1.1rem;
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

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hospitals-hero {
            min-height: 60vh;
            padding: 6rem 0 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .search-wrapper {
            flex-direction: column;
          }

          .filter-box {
            flex: 1;
          }

          .hospitals-section {
            padding: 3rem 0;
          }
        }
      `}</style>
    </>
  );
}

export default Hospitals;