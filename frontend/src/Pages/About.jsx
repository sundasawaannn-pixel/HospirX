import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { 
  FaHeartbeat, 
  FaShieldAlt, 
  FaUsers, 
  FaAward,
  FaRocket,
  FaLightbulb,
  FaHandshake
} from "react-icons/fa";

function About() {
  const stats = [
    { number: "10,000+", label: "Happy Patients", icon: <FaUsers /> },
    { number: "500+", label: "Expert Doctors", icon: <FaHeartbeat /> },
    { number: "50+", label: "Partner Hospitals", icon: <FaShieldAlt /> },
    { number: "15+", label: "Years Experience", icon: <FaAward /> },
  ];

  const values = [
    {
      icon: <FaHeartbeat />,
      title: "Patient-Centered Care",
      description: "We put patients first, ensuring personalized and compassionate healthcare for everyone."
    },
    {
      icon: <FaShieldAlt />,
      title: "Security & Privacy",
      description: "Your health data is encrypted and protected with industry-leading security standards."
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "Leveraging AI and cutting-edge technology to revolutionize healthcare delivery."
    },
    {
      icon: <FaHandshake />,
      title: "Trust & Reliability",
      description: "Building lasting relationships through consistent, high-quality healthcare services."
    }
  ];

  const timeline = [
    { year: "2020", event: "MediSphere Founded", description: "Started with a vision to transform healthcare" },
    { year: "2021", event: "AI Integration", description: "Launched AI-powered health assistant" },
    { year: "2022", event: "50+ Hospitals", description: "Expanded network across the country" },
    { year: "2023", event: "10K+ Patients", description: "Reached milestone of serving 10,000+ patients" },
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        
        <div className="container hero-content">
          <div className="hero-badge">
            <FaRocket className="badge-icon" />
            <span>About MediSphere</span>
          </div>
          
          <h1 className="hero-title">
            Transforming Healthcare
            <span className="gradient-text"> One Patient at a Time</span>
          </h1>
          
          <p className="hero-description">
            We're on a mission to make quality healthcare accessible, affordable, and efficient
            through innovative technology and compassionate care.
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

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="row g-4">
            {stats.map((stat, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="stat-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="stat-icon">{stat.icon}</div>
                  <h3 className="stat-number">{stat.number}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="mission-image">
                <img 
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" 
                  alt="Healthcare Team"
                />
                <div className="image-overlay"></div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="section-badge">
                <span>Our Mission</span>
              </div>
              <h2 className="section-title">Empowering Better Health Through Technology</h2>
              <p className="section-description">
                MediSphere was founded with a simple yet powerful vision: to bridge the gap between
                patients and healthcare providers using innovative technology. We believe that everyone
                deserves access to quality healthcare, regardless of their location or circumstances.
              </p>
              <p className="section-description">
                Our platform connects patients with expert doctors, provides AI-powered health assistance,
                and streamlines the entire healthcare journey from booking appointments to accessing
                medical records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>

          <div className="row g-4">
            {values.map((value, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="value-card" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="value-icon">{value.icon}</div>
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-description">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">
              Milestones that shaped MediSphere
            </p>
          </div>

          <div className="timeline">
            {timeline.map((item, index) => (
              <div key={index} className="timeline-item" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h4 className="timeline-event">{item.event}</h4>
                  <p className="timeline-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        /* Hero Section */
        .about-hero {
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

        /* Stats Section */
        .stats-section {
          padding: 5rem 0;
          background: #000000;
        }

        .stat-card {
          text-align: center;
          padding: 2.5rem 2rem;
          background: #1a1a1a;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 2px solid rgba(220, 38, 38, 0.3);
          transition: all 0.3s ease;
          animation: fadeInUp 0.6s ease-out both;
        }

        .stat-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(220, 38, 38, 0.3);
        }

        .stat-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          border-radius: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
        }

        .stat-number {
          font-family: 'Poppins', sans-serif;
          font-size: 3rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #9CA3AF;
          font-size: 1.1rem;
          margin: 0;
        }

        /* Mission Section */
        .mission-section {
          padding: 5rem 0;
          background: linear-gradient(180deg, #0a0a0a 0%, #000000 100%);
        }

        .mission-image {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
        }

        .mission-image img {
          width: 100%;
          height: 500px;
          object-fit: cover;
          display: block;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.2) 0%, rgba(239, 68, 68, 0.2) 100%);
        }

        .section-badge {
          display: inline-block;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.2) 0%, rgba(239, 68, 68, 0.2) 100%);
          color: #DC2626;
          padding: 0.5rem 1.25rem;
          border-radius: 20px;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .section-title {
          font-family: 'Poppins', sans-serif;
          font-size: 2.8rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 1.5rem;
          line-height: 1.3;
        }

        .section-description {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #E5E5E5;
          margin-bottom: 1.5rem;
        }

        /* Values Section */
        .values-section {
          padding: 5rem 0;
          background: #000000;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-subtitle {
          font-size: 1.2rem;
          color: #636E72;
          max-width: 600px;
          margin: 0 auto;
        }

        .value-card {
          text-align: center;
          padding: 2.5rem 2rem;
          background: #1a1a1a;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 2px solid rgba(220, 38, 38, 0.3);
          transition: all 0.3s ease;
          height: 100%;
          animation: fadeInUp 0.6s ease-out both;
        }

        .value-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(220, 38, 38, 0.3);
          border-color: rgba(220, 38, 38, 0.5);
        }

        .value-icon {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          border-radius: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
        }

        .value-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 1rem;
        }

        .value-description {
          color: #E5E5E5;
          line-height: 1.7;
          margin: 0;
        }

        /* Timeline Section */
        .timeline-section {
          padding: 5rem 0;
          background: linear-gradient(180deg, #0a0a0a 0%, #000000 100%);
        }

        .timeline {
          position: relative;
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem 0;
        }

        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(180deg, #DC2626 0%, #EF4444 100%);
          transform: translateX(-50%);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 3rem;
          animation: fadeInUp 0.6s ease-out both;
        }

        .timeline-item:nth-child(odd) .timeline-content {
          margin-left: auto;
          margin-right: 0;
          padding-left: 3rem;
        }

        .timeline-item:nth-child(even) .timeline-content {
          margin-right: auto;
          margin-left: 0;
          padding-right: 3rem;
          text-align: right;
        }

        .timeline-dot {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translateX(-50%);
          width: 20px;
          height: 20px;
          background: white;
          border: 4px solid #DC2626;
          border-radius: 50%;
          z-index: 2;
          box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.3);
        }

        .timeline-content {
          width: 50%;
          background: #1a1a1a;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 2px solid rgba(220, 38, 38, 0.3);
        }

        .timeline-year {
          display: inline-block;
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          color: white;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .timeline-event {
          font-family: 'Poppins', sans-serif;
          font-size: 1.4rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 0.75rem;
        }

        .timeline-description {
          color: #E5E5E5;
          margin: 0;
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
          .about-hero {
            min-height: 50vh;
            padding: 6rem 0 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .section-title {
            font-size: 2.2rem;
          }

          .stat-number {
            font-size: 2.5rem;
          }

          .mission-image img {
            height: 300px;
          }

          .timeline::before {
            left: 20px;
          }

          .timeline-dot {
            left: 20px;
          }

          .timeline-item:nth-child(odd) .timeline-content,
          .timeline-item:nth-child(even) .timeline-content {
            width: calc(100% - 60px);
            margin-left: 60px;
            margin-right: 0;
            padding: 1.5rem;
            text-align: left;
          }
        }
      `}</style>
    </>
  );
}

export default About;