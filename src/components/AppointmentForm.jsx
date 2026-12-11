import React, { useState } from 'react';
import { doctorsData, specializations } from '../data/doctors';
import { timeSlots, appointmentTypes } from '../data/appointments';
import '../styles/global.css';

const AppointmentForm = ({ doctorId, onSubmit }) => {
  const [formData, setFormData] = useState({
    doctorId: doctorId || '',
    date: '',
    time: '',
    type: 'in-person',
    reason: ''
  });

  const [errors, setErrors] = useState({});

  const selectedDoctor = doctorsData.find(d => d.id === parseInt(doctorId));

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.doctorId) newErrors.doctorId = 'Please select a doctor';
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time slot';
    if (!formData.reason) newErrors.reason = 'Please enter a reason';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  return (
    <div className="card card-custom p-4">
      <h4 className="mb-4 gradient-text">Book Appointment</h4>
      
      {selectedDoctor && (
        <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-3">
          <img
            src={selectedDoctor.image}
            alt={selectedDoctor.name}
            className="rounded-circle"
            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
          />
          <div>
            <h6 className="mb-0 fw-bold">{selectedDoctor.name}</h6>
            <small className="text-muted">{selectedDoctor.specialization}</small>
            <div className="small text-primary">
              <i className="bi bi-currency-rupee me-1"></i>
              {selectedDoctor.fees}/visit
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {!doctorId && (
          <div className="mb-3">
            <label className="form-label fw-semibold">Select Doctor</label>
            <select
              className={`form-control form-control-custom ${errors.doctorId ? 'is-invalid' : ''}`}
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
            >
              <option value="">Choose a doctor</option>
              {doctorsData.map(doctor => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
            {errors.doctorId && <div className="invalid-feedback">{errors.doctorId}</div>}
          </div>
        )}

        <div className="mb-3">
          <label className="form-label fw-semibold">Appointment Type</label>
          <div className="d-flex gap-2 flex-wrap">
            {appointmentTypes.map(type => (
              <label key={type.value} className="btn btn-outline-primary rounded-pill">
                <input
                  type="radio"
                  name="type"
                  value={type.value}
                  checked={formData.type === type.value}
                  onChange={handleChange}
                  className="d-none"
                />
                <span className={formData.type === type.value ? '' : 'opacity-75'}>
                  {type.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label fw-semibold">Select Date</label>
            <input
              type="date"
              className={`form-control form-control-custom ${errors.date ? 'is-invalid' : ''}`}
              name="date"
              min={today}
              max={maxDate}
              value={formData.date}
              onChange={handleChange}
            />
            {errors.date && <div className="invalid-feedback">{errors.date}</div>}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label fw-semibold">Select Time</label>
            <select
              className={`form-control form-control-custom ${errors.time ? 'is-invalid' : ''}`}
              name="time"
              value={formData.time}
              onChange={handleChange}
            >
              <option value="">Choose time slot</option>
              {timeSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
            {errors.time && <div className="invalid-feedback">{errors.time}</div>}
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Reason for Visit</label>
          <textarea
            className={`form-control form-control-custom ${errors.reason ? 'is-invalid' : ''}`}
            name="reason"
            rows="3"
            placeholder="Describe your symptoms or reason for appointment..."
            value={formData.reason}
            onChange={handleChange}
          ></textarea>
          {errors.reason && <div className="invalid-feedback">{errors.reason}</div>}
        </div>

        <div className="d-flex gap-3">
          <button type="submit" className="btn btn-primary-custom flex-1">
            <i className="bi bi-calendar-check me-2"></i>
            Confirm Appointment
          </button>
          <button type="button" className="btn btn-outline-secondary rounded-pill px-4" onClick={() => window.history.back()}>
            Cancel
          </button>
        </div>
      </form>

      <div className="mt-4 p-3 bg-info bg-opacity-10 rounded-3">
        <small className="text-muted">
          <i className="bi bi-info-circle me-1"></i>
          You will receive a confirmation message after booking. Please arrive 15 minutes before your appointment time.
        </small>
      </div>
    </div>
  );
};

export default AppointmentForm;
