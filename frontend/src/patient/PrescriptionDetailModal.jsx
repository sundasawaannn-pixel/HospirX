// frontend/src/patient/PrescriptionDetailModal.jsx
import React from 'react';
import { FaTimes, FaPrescription, FaPills, FaUserMd, FaCalendar } from 'react-icons/fa';

function PrescriptionDetailModal({ isOpen, onClose, prescription }) {
  if (!isOpen || !prescription) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <div className="prescription-detail-overlay" onClick={onClose}>
        <div className="prescription-detail-modal" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <div className="header-icon">
              <FaPrescription />
            </div>
            <div className="header-info">
              <h3>Prescription Details</h3>
              <p>Issued by Dr. {prescription.doctor?.name}</p>
            </div>
            <button className="close-btn" onClick={onClose}>
              <FaTimes />
            </button>
          </div>

          <div className="modal-body">
            {/* Diagnosis */}
            <div className="detail-section">
              <h4 className="section-title">Diagnosis</h4>
              <p className="diagnosis-text">{prescription.diagnosis}</p>
            </div>

            {/* Medications */}
            <div className="detail-section">
              <h4 className="section-title">
                <FaPills /> Prescribed Medications
              </h4>
              <div className="medications-list">
                {prescription.medications?.map((med, index) => (
                  <div key={index} className="medication-item">
                    <div className="medication-header">
                      <span className="medication-number">#{index + 1}</span>
                      <h5>{med.name}</h5>
                    </div>
                    <div className="medication-details">
                      <div className="detail">
                        <label>Dosage:</label>
                        <span>{med.dosage}</span>
                      </div>
                      <div className="detail">
                        <label>Frequency:</label>
                        <span>{med.frequency}</span>
                      </div>
                      <div className="detail">
                        <label>Duration:</label>
                        <span>{med.duration}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Notes */}
            {prescription.notes && (
              <div className="detail-section">
                <h4 className="section-title">Additional Instructions</h4>
                <p className="notes-text">{prescription.notes}</p>
              </div>
            )}

            {/* Footer Info */}
            <div className="modal-footer">
              <div className="footer-item">
                <FaUserMd />
                <div>
                  <label>Prescribed by</label>
                  <span>Dr. {prescription.doctor?.name}</span>
                </div>
              </div>
              <div className="footer-item">
                <FaCalendar />
                <div>
                  <label>Date Issued</label>
                  <span>{formatDate(prescription.prescriptionDate || prescription.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .prescription-detail-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 1rem;
        }

        .prescription-detail-modal {
          background: #140B28;
          border-radius: 20px;
          width: 100%;
          max-width: 700px;
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid rgba(139, 92, 246, 0.3);
          box-shadow: 0 20px 60px rgba(139, 92, 246, 0.3);
        }

        .modal-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 2rem;
          border-bottom: 1px solid rgba(139, 92, 246, 0.2);
          position: sticky;
          top: 0;
          background: #140B28;
          z-index: 10;
        }

        .header-icon {
          width: 60px;
          height: 60px;
          background: #DC2626;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          color: white;
          box-shadow: 0 8px 20px rgba(220, 38, 38, 0.4);
        }

        .header-info {
          flex: 1;
        }

        .header-info h3 {
          color: #F5F3FF;
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .header-info p {
          color: #C7BADF;
          margin: 0.25rem 0 0 0;
          font-size: 0.9rem;
        }

        .close-btn {
          width: 40px;
          height: 40px;
          background: rgba(139, 92, 246, 0.1);
          border: 1px solid rgba(139, 92, 246, 0.3);
          border-radius: 10px;
          color: #C7BADF;
          font-size: 1.2rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .close-btn:hover {
          background: rgba(236, 72, 153, 0.2);
          color: #EF4444;
          transform: rotate(90deg);
        }

        .modal-body {
          padding: 2rem;
        }

        .detail-section {
          margin-bottom: 2rem;
        }

        .section-title {
          color: #F5F3FF;
          font-size: 1.2rem;
          font-weight: 600;
          margin: 0 0 1rem 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .section-title svg {
          color: #DC2626;
        }

        .diagnosis-text {
          background: rgba(11, 6, 21, 0.5);
          padding: 1rem;
          border-radius: 10px;
          color: #F5F3FF;
          border-left: 4px solid #DC2626;
          margin: 0;
        }

        .medications-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .medication-item {
          background: rgba(11, 6, 21, 0.3);
          border: 1px solid rgba(139, 92, 246, 0.2);
          border-radius: 12px;
          padding: 1.5rem;
        }

        .medication-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .medication-number {
          background: linear-gradient(135deg, #DC2626, #EF4444);
          color: white;
          font-weight: 600;
          font-size: 0.85rem;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
        }

        .medication-header h5 {
          color: #F5F3FF;
          margin: 0;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .medication-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
        }

        .medication-details .detail {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .medication-details .detail label {
          color: #8A7B9A;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .medication-details .detail span {
          color: #F5F3FF;
          font-size: 0.95rem;
          font-weight: 600;
        }

        .notes-text {
          background: rgba(11, 6, 21, 0.5);
          padding: 1rem;
          border-radius: 10px;
          color: #C7BADF;
          border-left: 4px solid #EF4444;
          margin: 0;
          line-height: 1.6;
        }

        .modal-footer {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(139, 92, 246, 0.2);
          margin-top: 1rem;
        }

        .footer-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .footer-item svg {
          font-size: 1.5rem;
          color: #DC2626;
        }

        .footer-item div {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .footer-item label {
          color: #8A7B9A;
          font-size: 0.85rem;
        }

        .footer-item span {
          color: #F5F3FF;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .modal-header {
            padding: 1.5rem;
          }

          .modal-body {
            padding: 1.5rem;
          }

          .medication-details {
            grid-template-columns: 1fr;
          }

          .modal-footer {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

export default PrescriptionDetailModal;
