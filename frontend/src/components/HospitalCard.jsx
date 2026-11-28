import React from "react";
import { FaMapMarkerAlt, FaStar, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

function HospitalCard({ _id, name, location, image, rating = 4.5 }) {
  return (
    <>
      <div className="hospital-card">
        <div className="hospital-image-wrapper">
          <img src={image} alt={name} className="hospital-image" />
          <div className="image-overlay"></div>
          <div className="rating-badge">
            <FaStar className="star-icon" />
            <span>{rating}</span>
          </div>
        </div>
        
        <div className="hospital-content">
          <h5 className="hospital-name">{name}</h5>
          <div className="hospital-location">
            <FaMapMarkerAlt className="location-icon" />
            <span>{location}</span>
          </div>
          
          <Link to={`/hospital/${_id}`} className="view-details-btn">
            <span>View Details</span>
            <FaArrowRight className="arrow-icon" />
          </Link>
        </div>
      </div>

      <style>{`
        .hospital-card {
          background: #140B28;
          border-radius: 20px;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 4px 20px rgba(139, 92, 246, 0.2);
          border: 1px solid rgba(139, 92, 246, 0.2);
        }

        .hospital-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 40px rgba(236, 72, 153, 0.3);
          border-color: rgba(236, 72, 153, 0.4);
        }

        .hospital-image-wrapper {
          position: relative;
          width: 100%;
          height: 220px;
          overflow: hidden;
        }

        .hospital-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .hospital-card:hover .hospital-image {
          transform: scale(1.15);
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            180deg,
            rgba(11, 6, 21, 0.2) 0%,
            rgba(11, 6, 21, 0.5) 100%
          );
          transition: opacity 0.4s ease;
        }

        .hospital-card:hover .image-overlay {
          background: linear-gradient(
            180deg,
            rgba(139, 92, 246, 0.3) 0%,
            rgba(236, 72, 153, 0.4) 100%
          );
        }

        .rating-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          padding: 0.5rem 1rem;
          border-radius: 25px;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-weight: 600;
          color: #2D3436;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .hospital-card:hover .rating-badge {
          transform: scale(1.1);
          background: white;
        }

        .star-icon {
          color: #FFD700;
          font-size: 0.9rem;
        }

        .hospital-content {
          padding: 1.5rem;
        }

        .hospital-name {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 1.3rem;
          color: #F5F3FF;
          margin-bottom: 0.75rem;
          transition: color 0.3s ease;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.4;
          height: 2.8em; /* Force height for 2 lines */
        }

        .hospital-card:hover .hospital-name {
          color: #DC2626;
        }

        .hospital-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #C7BADF;
          margin-bottom: 1.25rem;
          font-size: 0.95rem;
        }

        .location-icon {
          color: #DC2626;
          font-size: 1rem;
        }

        .view-details-btn {
          width: 100%;
          background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
          text-decoration: none;
        }

        .view-details-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(236, 72, 153, 0.5);
        }

        .arrow-icon {
          transition: transform 0.3s ease;
        }

        .view-details-btn:hover .arrow-icon {
          transform: translateX(5px);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .hospital-image-wrapper {
            height: 200px;
          }

          .hospital-content {
            padding: 1.25rem;
          }

          .hospital-name {
            font-size: 1.2rem;
          }

          .view-details-btn {
            padding: 0.65rem 1.25rem;
            font-size: 0.95rem;
          }
        }
      `}</style>
    </>
  );
}

export default HospitalCard;