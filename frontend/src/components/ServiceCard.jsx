import React from "react";

function ServiceCard({ title, description, icon }) {
  return (
    <>
      <div className="service-card">
        <div className="service-icon-wrapper">
          <div className="service-icon">{icon}</div>
          <div className="icon-bg"></div>
        </div>
        <h5 className="service-title">{title}</h5>
        <p className="service-description">{description}</p>
        <div className="service-hover-overlay"></div>
      </div>

      <style>{`
        .service-card {
          position: relative;
          background: #1a1a1a;
          border-radius: 20px;
          padding: 2.5rem 2rem;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          border: 1px solid rgba(220, 38, 38, 0.2);
          box-shadow: 0 4px 20px rgba(220, 38, 38, 0.15);
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(220, 38, 38, 0.3);
          border-color: rgba(220, 38, 38, 0.4);
        }

        .service-card:hover::before {
          opacity: 0.1;
        }

        .service-icon-wrapper {
          position: relative;
          display: inline-block;
          margin-bottom: 1.5rem;
          z-index: 1;
        }

        .service-icon {
          position: relative;
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          color: white;
          transition: all 0.4s ease;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
          z-index: 2;
        }

        .icon-bg {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.15) 0%, rgba(239, 68, 68, 0.15) 100%);
          border-radius: 50%;
          transition: all 0.4s ease;
          z-index: 1;
        }

        .service-card:hover .service-icon {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 12px 35px rgba(220, 38, 38, 0.5);
        }

        .service-card:hover .icon-bg {
          transform: translate(-50%, -50%) scale(1.3);
          opacity: 0.7;
        }

        .service-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.4rem;
          color: #FFFFFF;
          margin-bottom: 1rem;
          position: relative;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .service-card:hover .service-title {
          color: #DC2626;
        }

        .service-description {
          color: #E5E5E5;
          line-height: 1.7;
          font-size: 1rem;
          position: relative;
          z-index: 1;
          transition: all 0.3s ease;
        }

        .service-card:hover .service-description {
          color: #FFFFFF;
        }

        .service-hover-overlay {
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          border-radius: 20px;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: -1;
        }

        .service-card:hover .service-hover-overlay {
          opacity: 0.15;
        }

        /* Animation for icon pulse */
        @keyframes iconPulse {
          0%, 100% {
            box-shadow: 0 8px 25px rgba(220, 38, 38, 0.4);
          }
          50% {
            box-shadow: 0 8px 35px rgba(220, 38, 38, 0.6);
          }
        }

        .service-card:hover .service-icon {
          animation: iconPulse 2s ease-in-out infinite;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .service-card {
            padding: 2rem 1.5rem;
          }

          .service-icon {
            width: 70px;
            height: 70px;
            font-size: 1.8rem;
          }

          .icon-bg {
            width: 90px;
            height: 90px;
          }

          .service-title {
            font-size: 1.2rem;
          }

          .service-description {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </>
  );
}

export default ServiceCard;