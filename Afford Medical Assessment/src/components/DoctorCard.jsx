import React from 'react';
import './DoctorCard.css';

export const DoctorCard = ({ doctor, onViewDetails }) => {
  const { name, specialization, experience, fee, available, image, clinic } = doctor;

  const getInitials = (fullName) => {
    return fullName
      .replace('Dr. ', '')
      .split(' ')
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <div className={`doctor-card glassmorphism fade-in-up ${available ? '' : 'card-unavailable'}`}>
      <div className="card-image-container">
        {image ? (
          <img
            src={image}
            alt={name}
            className="doctor-img"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div className="avatar-fallback">{getInitials(name)}</div>
        )}

        <div className={`availability-badge ${available ? 'status-online' : 'status-offline'}`}>
          <span className="badge-pulse"></span>
          {available ? 'Available' : 'Unavailable'}
        </div>
      </div>

      <div className="card-info">
        <div className="specialization-pill">{specialization}</div>
        <h3 className="doctor-name">{name}</h3>
        <p className="doctor-clinic">🏥 {clinic}</p>

        <div className="doctor-stats">
          <div className="stat-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-icon">
              <path d="M22 10v6M2 10l10-5 10 5-10 5zM6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
            </svg>
            <div>
              <span className="stat-label">Experience</span>
              <span className="stat-value">{experience} Years</span>
            </div>
          </div>

          <div className="stat-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stat-icon">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <div>
              <span className="stat-label">Consultation Fee</span>
              <span className="stat-value">₹{fee}</span>
            </div>
          </div>
        </div>

        <button className="view-profile-btn" onClick={() => onViewDetails(doctor)}>
          {available ? 'Book Appointment' : 'View Profile'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-arrow">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};
