import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

const DoctorCard = ({ doctor }) => {
  return (
    <div className="card card-custom card-3d h-100">
      <div className="card-body p-0">
        <div className="position-relative">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-100"
            style={{ height: '250px', objectFit: 'cover' }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=Doctor';
            }}
          />
          <div className="position-absolute top-0 end-0 m-3">
            <span className="badge bg-primary rounded-pill px-3 py-2">
              <i className="bi bi-star-fill me-1"></i>
              {doctor.rating}
            </span>
          </div>
        </div>
        
        <div className="p-4">
          <h5 className="fw-bold mb-2">{doctor.name}</h5>
          <p className="text-primary fw-semibold mb-2">{doctor.specialization}</p>
          <p className="text-muted small mb-3">
            <i className="bi bi-mortarboard me-1"></i>
            {doctor.qualifications}
          </p>
          
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="small text-muted">
              <i className="bi bi-briefcase me-1"></i>
              {doctor.experience} years exp
            </span>
            <span className="small text-muted">
              <i className="bi bi-currency-rupee me-1"></i>
              {doctor.fees}/visit
            </span>
          </div>
          
          <div className="d-flex flex-wrap gap-2 mb-3">
            {doctor.availability.slice(0, 3).map((day, index) => (
              <span key={index} className="badge bg-light text-dark rounded-pill">
                {day}
              </span>
            ))}
            {doctor.availability.length > 3 && (
              <span className="badge bg-light text-dark rounded-pill">
                +{doctor.availability.length - 3}
              </span>
            )}
          </div>
          
          <div className="d-flex align-items-center gap-2 mb-3">
            <div className="d-flex">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`bi bi-star-fill rating-star ${i < Math.floor(doctor.rating) ? '' : 'empty'}`}
                ></i>
              ))}
            </div>
            <span className="small text-muted">({doctor.reviews} reviews)</span>
          </div>
          
          <Link
            to={`/book-appointment/${doctor.id}`}
            className="btn btn-primary-custom w-100"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;
