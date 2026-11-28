import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaUser,
  FaPaperPlane,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram
} from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      toast.success("✨ Message sent successfully! We'll get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
      setLoading(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Visit Us",
      details: ["123 Healthcare Avenue", "Medical City, MC 12345"],
      color: "#DC2626"
    },
    {
      icon: <FaPhone />,
      title: "Call Us",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
      color: "#DC2626"
    },
    {
      icon: <FaEnvelope />,
      title: "Email Us",
      details: ["support@medisphere.com", "info@medisphere.com"],
      color: "#DC2626"
    },
    {
      icon: <FaClock />,
      title: "Working Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat - Sun: 10:00 AM - 4:00 PM"],
      color: "#DC2626"
    }
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, href: "#", color: "#DC2626" },
    { icon: <FaTwitter />, href: "#", color: "#DC2626" },
    { icon: <FaLinkedinIn />, href: "#", color: "#DC2626" },
    { icon: <FaInstagram />, href: "#", color: "#DC2626" }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        
        <div className="container hero-content">
          <div className="hero-badge">
            <FaEnvelope className="badge-icon" />
            <span>Get In Touch</span>
          </div>
          
          <h1 className="hero-title">
            We'd Love to
            <span className="gradient-text"> Hear From You</span>
          </h1>
          
          <p className="hero-description">
            Have questions? Need support? Our team is here to help you 24/7.
            Reach out and we'll respond as soon as possible.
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

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="row g-4">
            {contactInfo.map((info, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="info-card" style={{ animationDelay: `${index * 0.1}s`, '--card-color': info.color }}>
                  <div className="info-icon">{info.icon}</div>
                  <h4 className="info-title">{info.title}</h4>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="info-detail">{detail}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="row g-5 align-items-center">
            {/* Left Side - Info */}
            <div className="col-lg-5">
              <div className="form-info">
                <h2 className="section-title">Send Us a Message</h2>
                <p className="section-description">
                  Fill out the form and our team will get back to you within 24 hours.
                  We're committed to providing you with the best support possible.
                </p>

                <div className="social-section">
                  <h5>Follow Us</h5>
                  <div className="social-links">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        className="social-link"
                        style={{ '--social-color': social.color }}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="response-time">
                  <FaClock className="clock-icon" />
                  <div>
                    <h6>Quick Response Time</h6>
                    <p>We typically respond within 2-4 hours during business hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="col-lg-7">
              <div className="contact-form-wrapper">
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="row g-4">
                    {/* Name */}
                    <div className="col-md-6">
                      <div className={`form-group ${focusedField === 'name' ? 'focused' : ''}`}>
                        <label className="form-label">
                          <FaUser className="label-icon" />
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className="form-input"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="col-md-6">
                      <div className={`form-group ${focusedField === 'email' ? 'focused' : ''}`}>
                        <label className="form-label">
                          <FaEnvelope className="label-icon" />
                          Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="form-input"
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="col-12">
                      <div className={`form-group ${focusedField === 'subject' ? 'focused' : ''}`}>
                        <label className="form-label">
                          <FaPaperPlane className="label-icon" />
                          Subject
                        </label>
                        <input
                          type="text"
                          name="subject"
                          value={form.subject}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('subject')}
                          onBlur={() => setFocusedField(null)}
                          className="form-input"
                          placeholder="How can we help you?"
                          required
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="col-12">
                      <div className={`form-group ${focusedField === 'message' ? 'focused' : ''}`}>
                        <label className="form-label">
                          <FaEnvelope className="label-icon" />
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={form.message}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          className="form-input form-textarea"
                          placeholder="Tell us more about your inquiry..."
                          rows="5"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <FaPaperPlane />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <ToastContainer 
        position="top-right" 
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <style>{`
        /* Hero Section */
        .contact-hero {
          position: relative;
          min-height: 50vh;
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

        /* Contact Info Section */
        .contact-info-section {
          padding: 5rem 0 3rem;
          background: #000000;
        }

        .info-card {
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

        .info-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
          border-color: var(--card-color);
        }

        .info-icon {
          width: 70px;
          height: 70px;
          background: var(--card-color);
          border-radius: 18px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 2rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
        }

        .info-title {
          font-family: 'Poppins', sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 1rem;
        }

        .info-detail {
          color: #E5E5E5;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .info-detail:last-child {
          margin-bottom: 0;
        }

        /* Contact Form Section */
        .contact-form-section {
          padding: 5rem 0;
          background: linear-gradient(180deg, #0a0a0a 0%, #000000 100%);
        }

        .form-info {
          padding-right: 2rem;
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
          margin-bottom: 2.5rem;
        }

        .social-section {
          margin-bottom: 2.5rem;
        }

        .social-section h5 {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 1rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          width: 50px;
          height: 50px;
          background: #1a1a1a;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #E5E5E5;
          font-size: 1.3rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          text-decoration: none;
        }

        .social-link:hover {
          background: var(--social-color);
          color: white;
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .response-time {
          display: flex;
          align-items: start;
          gap: 1rem;
          padding: 1.5rem;
          background: rgba(220, 38, 38, 0.1);
          border-radius: 16px;
          border-left: 4px solid #DC2626;
        }

        .clock-icon {
          font-size: 2rem;
          color: #DC2626;
          margin-top: 0.25rem;
        }

        .response-time h6 {
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 0.5rem;
        }

        .response-time p {
          color: #E5E5E5;
          margin: 0;
          font-size: 0.95rem;
        }

        .contact-form-wrapper {
          background: #1a1a1a;
          padding: 3rem;
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .contact-form {
          margin-top: 1rem;
        }

        .form-group {
          position: relative;
          transition: all 0.3s ease;
        }

        .form-group.focused .form-label {
          color: #DC2626;
        }

        .form-group.focused .label-icon {
          color: #DC2626;
          transform: scale(1.1);
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: #FFFFFF;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          transition: all 0.3s ease;
        }

        .label-icon {
          color: #DC2626;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-input {
          width: 100%;
          padding: 0.9rem 1.2rem;
          border: 2px solid #333;
          border-radius: 12px;
          font-size: 1rem;
          color: #2D3436;
          background: #111;
          transition: all 0.3s ease;
          outline: none;
        }

        .form-input:focus {
          border-color: #DC2626;
          background: #1a1a1a;
          box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.2);
        }

        .form-input::placeholder {
          color: #ADB5BD;
        }

        .form-textarea {
          resize: vertical;
          min-height: 120px;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #DC2626 0%, #EF4444 100%);
          color: white;
          border: none;
          padding: 1.1rem 2rem;
          border-radius: 14px;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 6px 25px rgba(220, 38, 38, 0.4);
          margin-top: 1.5rem;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 35px rgba(220, 38, 38, 0.5);
        }

        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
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
          .form-info {
            padding-right: 0;
            margin-bottom: 3rem;
          }

          .contact-form-wrapper {
            padding: 2rem;
          }
        }

        @media (max-width: 768px) {
          .contact-hero {
            min-height: 40vh;
            padding: 6rem 0 4rem;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .section-title {
            font-size: 2.2rem;
          }

          .contact-info-section {
            padding: 3rem 0 2rem;
          }

          .contact-form-section {
            padding: 3rem 0;
          }

          .contact-form-wrapper {
            padding: 1.5rem;
          }
        }
      `}</style>
    </>
  );
}

export default Contact;