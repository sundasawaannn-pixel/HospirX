import React from "react";
import { FaArrowRight } from "react-icons/fa";

function RoleCard({ title, description, icon, gradient }) {
  // Default gradients for different roles
  const gradients = {
    patient: "linear-gradient(135deg, #DC2626 0%, #991B1B 100%)",
    doctor: "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
    hospital: "linear-gradient(135deg, #EF4444 0%, #B91C1C 100%)",
    default: "linear-gradient(135deg, #DC2626 0%, #EF4444 100%)",
  };

  const cardGradient = gradient || gradients.default;

  return (
    <>
      <div className="role-card" style={{ "--card-gradient": cardGradient }}>
        <div className="role-card-inner">
          <div className="role-icon-wrapper">
            <div className="role-icon">{icon}</div>
            <div className="icon-glow"></div>
          </div>
          
          <h5 className="role-title">{title}</h5>
          <p className="role-description">{description}</p>
          
          <button className="role-select-btn">
            <span>Select Role</span>
            <FaArrowRight className="btn-arrow" />
          </button>
        </div>
        
        <div className="role-card-bg"></div>
      </div>

      <style>{`
        .role-card {
          position: relative;
          background: white;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          text-align: center;
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          border: 2px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          cursor: pointer;
        }

        .role-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: var(--card-gradient);
          transition: height 0.5s ease;
        }

        .role-card:hover {
          transform: translateY(-15px) scale(1.02);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
          border-color: transparent;
        }

        .role-card:hover::before {
          height: 100%;
          opacity: 0.05;
        }

        .role-card-inner {
          position: relative;
          z-index: 2;
        }

        .role-card-bg {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          background: var(--card-gradient);
          border-radius: 50%;
          opacity: 0;
          filter: blur(60px);
          transition: all 0.5s ease;
          z-index: 0;
        }

        .role-card:hover .role-card-bg {
          opacity: 0.15;
          width: 300px;
          height: 300px;
        }

        .role-icon-wrapper {
          position: relative;
          display: inline-block;
          margin-bottom: 1.5rem;
        }

        .role-icon {
          position: relative;
          width: 90px;
          height: 90px;
          background: var(--card-gradient);
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          color: white;
          transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          z-index: 2;
        }

        .icon-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 110px;
          height: 110px;
          background: var(--card-gradient);
          border-radius: 50%;
          opacity: 0.3;
          filter: blur(20px);
          transition: all 0.5s ease;
          z-index: 1;
        }

        .role-card:hover .role-icon {
          transform: scale(1.15) rotate(10deg);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        .role-card:hover .icon-glow {
          opacity: 0.5;
          width: 140px;
          height: 140px;
        }

        .role-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.6rem;
          color: #2D3436;
          margin-bottom: 1rem;
          transition: all 0.3s ease;
        }

        .role-card:hover .role-title {
          background: var(--card-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .role-description {
          color: #636E72;
          line-height: 1.7;
          font-size: 1rem;
          margin-bottom: 1.5rem;
          transition: all 0.3s ease;
        }

        .role-card:hover .role-description {
          color: #2D3436;
        }

        .role-select-btn {
          background: var(--card-gradient);
          color: white;
          border: none;
          padding: 0.85rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          opacity: 0;
          transform: translateY(10px);
        }

        .role-card:hover .role-select-btn {
          opacity: 1;
          transform: translateY(0);
        }

        .role-select-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        .btn-arrow {
          transition: transform 0.3s ease;
        }

        .role-select-btn:hover .btn-arrow {
          transform: translateX(5px);
        }

        /* Animation for icon rotation */
        @keyframes iconFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .role-card:hover .role-icon {
          animation: iconFloat 2s ease-in-out infinite;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .role-card {
            padding: 2rem 1.5rem;
          }

          .role-icon {
            width: 80px;
            height: 80px;
            font-size: 2.2rem;
          }

          .icon-glow {
            width: 100px;
            height: 100px;
          }

          .role-title {
            font-size: 1.4rem;
          }

          .role-description {
            font-size: 0.95rem;
          }

          .role-select-btn {
            padding: 0.75rem 1.75rem;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </>
  );
}

export default RoleCard;