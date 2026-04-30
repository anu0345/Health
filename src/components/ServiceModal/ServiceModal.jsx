import { useState } from "react";
import "./ServiceModal.css";

export default function ServiceModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const openModal = (service) => {
    setSelectedService(service);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setSelectedService(null);
  };

  if (!isOpen) return null;

  return (
    <div className="sm-backdrop" onClick={closeModal}>
      <div className="sm-card" onClick={(e) => e.stopPropagation()}>
        <button className="sm-close" onClick={closeModal}>
          <i className="fas fa-times" />
        </button>

        <div className="sm-header">
          <div className="sm-icon-wrap">
            <i className="fas fa-stethoscope" />
          </div>
          <div>
            <p className="sm-eyebrow">Service Details</p>
            <h2 className="sm-title">Home Care Services</h2>
          </div>
        </div>

        <p className="sm-intro">
          Professional healthcare services delivered to your doorstep with
          compassion and excellence.
        </p>

        <div className="sm-divider" />

        <div className="sm-sections">
          <div className="sm-section">
            <h3 className="sm-section-title">
              <span className="sm-section-dot" />
              What's Included
            </h3>
            <ul className="sm-items">
              <li className="sm-item">
                <span className="sm-item-label">
                  <i className="fas fa-check-circle" /> 24/7 Nursing Care
                </span>
                <span className="sm-item-text">
                  Round-the-clock professional nursing assistance
                </span>
              </li>
              <li className="sm-item">
                <span className="sm-item-label">
                  <i className="fas fa-check-circle" /> Doctor Visits
                </span>
                <span className="sm-item-text">
                  Regular check-ups by qualified physicians
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="sm-footer">
          <button className="sm-close-text" onClick={closeModal}>
            Close
          </button>
          <a href="#contact" className="btn btn-primary">
            <i className="fas fa-phone-alt" /> Enquire Now
          </a>
        </div>
      </div>
    </div>
  );
}
