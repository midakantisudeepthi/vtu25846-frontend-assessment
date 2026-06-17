import React, { useState, useEffect } from 'react';
import './DoctorModal.css';

const TIME_SLOTS = ['09:00 AM', '10:30 AM', '11:30 AM', '02:00 PM', '03:30 PM', '04:30 PM'];

export const DoctorModal = ({ doctor, onClose, onBookSuccess }) => {
  const [patientName, setPatientName] = useState('');
  const [reason, setReason] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!doctor) {
    return null;
  }

  const { name, specialization, experience, fee, available, image, clinic, email, phone, website, address, companyPhrase } = doctor;

  const getTodayDateString = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const year = today.getFullYear();
    return `${year}-${month}-${day}`;
  };

  const getInitials = (fullName) => {
    return fullName
      .replace('Dr. ', '')
      .split(' ')
      .map((word) => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  const handleBookingSubmit = (event) => {
    event.preventDefault();
    setFormError('');

    if (!patientName.trim()) {
      setFormError('Please enter the patient name.');
      return;
    }

    if (!selectedDate) {
      setFormError('Please select an appointment date.');
      return;
    }

    if (!selectedSlot) {
      setFormError('Please select a preferred time slot.');
      return;
    }

    setBookingLoading(true);
    setTimeout(() => {
      setBookingLoading(false);
      setBookingConfirmed(true);
      const id = 'BK-' + Math.random().toString(36).slice(2, 11).toUpperCase();
      setBookingId(id);
      if (onBookSuccess) {
        onBookSuccess(doctor.id);
      }
    }, 1500);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content glassmorphism" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {!bookingConfirmed ? (
          <div className="modal-body-grid">
            <div className="doctor-detail-section">
              <div className="detail-avatar-container">
                {image ? (
                  <img
                    src={image}
                    alt={name}
                    className="detail-doctor-img"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="detail-avatar-fallback">{getInitials(name)}</div>
                )}

                <div className={`detail-availability-badge ${available ? 'status-online' : 'status-offline'}`}>
                  <span className="badge-pulse"></span>
                  {available ? 'Available Today' : 'Fully Booked'}
                </div>
              </div>

              <div className="detail-header-info">
                <h2>{name}</h2>
                <div className="detail-specialization-pill">{specialization}</div>
                <p className="detail-clinic">🏥 {clinic}</p>
                {companyPhrase && <p className="detail-phrase">"{companyPhrase}"</p>}
              </div>

              <div className="detail-divider"></div>

              <div className="detail-attributes">
                <div className="attr-card">
                  <span className="attr-lbl">Experience</span>
                  <span className="attr-val">{experience} Years</span>
                </div>
                <div className="attr-card">
                  <span className="attr-lbl">Consultation Fee</span>
                  <span className="attr-val">₹{fee}</span>
                </div>
              </div>

              <div className="contact-details">
                <h3>Contact Details</h3>
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <span className="contact-text">{email}</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span className="contact-text">{phone}</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🌐</span>
                  <span className="contact-text">{website}</span>
                </div>
                {address && (
                  <div className="contact-item">
                    <span className="contact-icon">📍</span>
                    <span className="contact-text">
                      {address.suite}, {address.street}, {address.city} - {address.zipcode}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="appointment-booking-section">
              <h3>Schedule an Appointment</h3>
              {!available ? (
                <div className="fully-booked-notice">
                  <div className="notice-icon">⚠️</div>
                  <h4>This doctor is fully booked today.</h4>
                  <p>You can check other specialists or search for doctors available today.</p>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} className="booking-form">
                  {formError && <div className="form-error-banner">{formError}</div>}

                  <div className="form-group">
                    <label htmlFor="patient-name">Patient Full Name*</label>
                    <input
                      type="text"
                      id="patient-name"
                      placeholder="e.g. Jane Doe"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="visit-reason">Reason for Visit (Optional)</label>
                    <textarea
                      id="visit-reason"
                      rows="2"
                      placeholder="e.g. Regular health checkup, consultation..."
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="appointment-date">Preferred Date*</label>
                    <input
                      type="date"
                      id="appointment-date"
                      min={getTodayDateString()}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Preferred Time Slot*</label>
                    <div className="time-slots-grid">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`slot-pill ${selectedSlot === slot ? 'slot-selected' : ''}`}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="confirm-booking-btn" disabled={bookingLoading}>
                    {bookingLoading ? (
                      <>
                        <span className="btn-spinner"></span>
                        Booking...
                      </>
                    ) : (
                      'Confirm Appointment'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : (
          <div className="booking-confirmation-view">
            <div className="success-icon-container">
              <svg className="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
                <circle className="checkmark__circle" cx="26" cy="26" r="25" fill="none" />
                <path className="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
              </svg>
            </div>

            <h2>Appointment Confirmed!</h2>
            <p className="confirmation-subtext">Your appointment request has been scheduled successfully.</p>

            <div className="receipt-card">
              <div className="receipt-row">
                <span className="receipt-label">Booking ID</span>
                <span className="receipt-value booking-id">{bookingId}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-label">Doctor</span>
                <span className="receipt-value">{name}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-label">Specialist</span>
                <span className="receipt-value">{specialization}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-label">Patient</span>
                <span className="receipt-value">{patientName}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-label">Scheduled For</span>
                <span className="receipt-value">{selectedDate} at {selectedSlot}</span>
              </div>
              <div className="receipt-row">
                <span className="receipt-label">Consultation Fee</span>
                <span className="receipt-value text-highlight">₹{fee}</span>
              </div>
            </div>

            <button className="confirmation-close-btn" onClick={onClose}>
              Dismiss Receipt
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
