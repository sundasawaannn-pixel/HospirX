import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { 
  FaUser,
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash,
  FaStethoscope,
  FaCheckCircle,
  FaShieldAlt,
  FaUserMd
} from "react-icons/fa";
import API_BASE_URL from "../config";

function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "patient"
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (!agreedToTerms) {
      toast.error("Please agree to the terms and conditions");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/register`, {
        name: form.name,
        email: form.email,
        password: form.password,
        roles: [form.role]
      });

      toast.success("🎉 Account created successfully! Please login.");
      
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      console.error("Signup error:", error);
      const errorMessage = error.response?.data?.message || "Registration failed. Please try again.";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const password = form.password;
    if (!password) return { strength: 0, label: "", color: "" };
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    const labels = ["", "Weak", "Fair", "Good", "Strong"];
    const colors = ["", "#D63031", "#FDCB6E", "#DC2626", "#DC2626"];
    
    return { strength, label: labels[strength], color: colors[strength] };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <>
      <div className="signup-page">
        {/* Left Side - Branding */}
        <div className="signup-left">
          <div className="brand-content">
            <Link to="/" className="brand-logo">
              <div className="logo-icon">
                <FaStethoscope />
              </div>
              <h1>MediSphere</h1>
            </Link>

            <div className="brand-features">
              <div className="feature-item">
                <FaUserMd className="feature-icon" />
                <div>
                  <h4>Join Our Network</h4>
                  <p>Connect with 500+ healthcare professionals</p>
                </div>
              </div>

              <div className="feature-item">
                <FaShieldAlt className="feature-icon" />
                <div>
                  <h4>Secure & Private</h4>
                  <p>Your data is encrypted and protected</p>
                </div>
              </div>

              <div className="feature-item">
                <FaCheckCircle className="feature-icon" />
                <div>
                  <h4>Easy Access</h4>
                  <p>Book appointments and manage health records</p>
                </div>
              </div>
            </div>

            <div className="brand-quote">
              <p>"Start your healthcare journey with MediSphere today"</p>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="signup-right">
          <div className="signup-form-wrapper">
            <div className="form-header">
              <h2>Create Account</h2>
              <p>Join MediSphere and experience better healthcare</p>
            </div>

            <form onSubmit={handleSubmit} className="signup-form">
              {/* Full Name */}
              <div className="form-group">
                <label className="form-label">
                  <FaUser className="label-icon" />
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label">
                  <FaEnvelope className="label-icon" />
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Role Selection */}
              <div className="form-group">
                <label className="form-label">
                  <FaUserMd className="label-icon" />
                  I am a
                </label>
                <select
                  name="role"
                  className="form-input"
                  value={form.role}
                  onChange={handleChange}
                  required
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                  <option value="hospital_admin">Hospital Admin</option>
                </select>
              </div>

              {/* Password */}
              <div className="form-group">
                <label className="form-label">
                  <FaLock className="label-icon" />
                  Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-input"
                    placeholder="Create a strong password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {form.password && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div 
                        className="strength-fill" 
                        style={{ 
                          width: `${(passwordStrength.strength / 4) * 100}%`,
                          backgroundColor: passwordStrength.color
                        }}
                      ></div>
                    </div>
                    <span className="strength-label" style={{ color: passwordStrength.color }}>
                      {passwordStrength.label}
                    </span>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label className="form-label">
                  <FaLock className="label-icon" />
                  Confirm Password
                </label>
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    className="form-input"
                    placeholder="Confirm your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="terms-checkbox">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                  />
                  <span>
                    I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Privacy Policy</a>
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <FaCheckCircle />
                  </>
                )}
              </button>

              {/* Login Link */}
              <div className="form-footer">
                <p>
                  Already have an account?{" "}
                  <Link to="/login" className="login-link">
                    Login here
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      <ToastContainer 
        position="top-right" 
        autoClose={3000}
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
        .signup-page {
          display: flex;
          min-height: 100vh;
          background: white;
        }

        /* Left Side - Branding */
        .signup-left {
          flex: 1;
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          padding: 3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .signup-left::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          opacity: 0.4;
        }

        .brand-content {
          position: relative;
          z-index: 1;
          color: white;
          max-width: 500px;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 3rem;
          text-decoration: none;
          color: white;
        }

        .logo-icon {
          width: 60px;
          height: 60px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .brand-logo h1 {
          font-family: 'Poppins', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          margin: 0;
        }

        .brand-features {
          margin-bottom: 3rem;
        }

        .feature-item {
          display: flex;
          align-items: start;
          gap: 1.25rem;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .feature-item:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateX(10px);
        }

        .feature-icon {
          font-size: 2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-top: 0.25rem;
        }

        .feature-item h4 {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .feature-item p {
          margin: 0;
          opacity: 0.9;
          font-size: 0.95rem;
        }

        .brand-quote {
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-left: 4px solid rgba(255, 255, 255, 0.5);
          border-radius: 8px;
        }

        .brand-quote p {
          margin: 0;
          font-size: 1.1rem;
          font-style: italic;
          opacity: 0.95;
        }

        /* Right Side - Form */
        .signup-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem;
          background: #F8F9FA;
          overflow-y: auto;
        }

        .signup-form-wrapper {
          width: 100%;
          max-width: 500px;
          background: white;
          padding: 3rem;
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }

        .form-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .form-header h2 {
          font-family: 'Poppins', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: #2D3436;
          margin-bottom: 0.5rem;
        }

        .form-header p {
          color: #636E72;
          font-size: 1rem;
          margin: 0;
        }

        .signup-form {
          margin-top: 2rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: #2D3436;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
        }

        .label-icon {
          color: #DC2626;
          font-size: 1rem;
        }

        .form-input {
          width: 100%;
          padding: 0.9rem 1.2rem;
          border: 2px solid #E9ECEF;
          border-radius: 12px;
          font-size: 1rem;
          color: #2D3436;
          background: #F8F9FA;
          transition: all 0.3s ease;
          outline: none;
        }

        .form-input:focus {
          border-color: #DC2626;
          background: white;
          box-shadow: 0 0 0 4px rgba(0, 102, 204, 0.1);
        }

        .password-input-wrapper {
          position: relative;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #636E72;
          cursor: pointer;
          font-size: 1.2rem;
          padding: 0.5rem;
          transition: color 0.3s ease;
        }

        .password-toggle:hover {
          color: #DC2626;
        }

        .password-strength {
          margin-top: 0.75rem;
        }

        .strength-bar {
          height: 4px;
          background: #E9ECEF;
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .strength-fill {
          height: 100%;
          transition: all 0.3s ease;
        }

        .strength-label {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .terms-checkbox {
          margin-bottom: 1.5rem;
        }

        .checkbox-label {
          display: flex;
          align-items: start;
          gap: 0.75rem;
          cursor: pointer;
          font-size: 0.9rem;
          color: #636E72;
        }

        .checkbox-label input[type="checkbox"] {
          margin-top: 0.25rem;
          width: 18px;
          height: 18px;
          cursor: pointer;
          accent-color: #DC2626;
        }

        .checkbox-label a {
          color: #DC2626;
          text-decoration: none;
          font-weight: 600;
        }

        .checkbox-label a:hover {
          text-decoration: underline;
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
          box-shadow: 0 6px 25px rgba(0, 102, 204, 0.3);
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 35px rgba(0, 102, 204, 0.4);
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

        .form-footer {
          text-align: center;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #E9ECEF;
        }

        .form-footer p {
          color: #636E72;
          margin: 0;
        }

        .login-link {
          color: #DC2626;
          text-decoration: none;
          font-weight: 700;
          transition: color 0.3s ease;
        }

        .login-link:hover {
          color: #DC2626;
        }

        /* Responsive */
        @media (max-width: 991px) {
          .signup-page {
            flex-direction: column;
          }

          .signup-left {
            padding: 2rem;
            min-height: 40vh;
          }

          .brand-features {
            display: none;
          }

          .brand-quote {
            display: none;
          }

          .signup-right {
            padding: 2rem;
          }

          .signup-form-wrapper {
            padding: 2rem;
          }
        }

        @media (max-width: 768px) {
          .signup-left {
            min-height: 30vh;
          }

          .brand-logo h1 {
            font-size: 2rem;
          }

          .logo-icon {
            width: 50px;
            height: 50px;
            font-size: 1.5rem;
          }

          .form-header h2 {
            font-size: 1.6rem;
          }

          .signup-form-wrapper {
            padding: 1.5rem;
          }
        }
      `}</style>
    </>
  );
}

export default Signup;
