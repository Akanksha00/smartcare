import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const HospitalFinder = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const hospitals = [
    {
      id: 1,
      name: 'City General Hospital',
      type: 'General',
      address: '123 Main Street, Downtown',
      city: 'New York',
      phone: '+1 (555) 123-4567',
      email: 'info@citygeneral.com',
      rating: 4.5,
      specialties: ['Emergency', 'Cardiology', 'Orthopedics', 'Pediatrics'],
      beds: 500,
      emergency: true,
      hours: '24/7 Emergency, 8AM-8PM Outpatient',
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800',
      distance: '2.5 km'
    },
    {
      id: 2,
      name: 'Heart Care Center',
      type: 'Specialized',
      address: '456 Medical Plaza, Westside',
      city: 'New York',
      phone: '+1 (555) 234-5678',
      email: 'contact@heartcare.com',
      rating: 4.8,
      specialties: ['Cardiology', 'Cardiac Surgery', 'Interventional Cardiology'],
      beds: 150,
      emergency: true,
      hours: '24/7 Emergency',
      image: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800',
      distance: '3.2 km'
    },
    {
      id: 3,
      name: 'Children\'s Medical Center',
      type: 'Specialized',
      address: '789 Kids Way, Eastside',
      city: 'New York',
      phone: '+1 (555) 345-6789',
      email: 'help@childrensmed.com',
      rating: 4.7,
      specialties: ['Pediatrics', 'Neonatology', 'Pediatric Surgery'],
      beds: 200,
      emergency: true,
      hours: '24/7 Emergency',
      image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800',
      distance: '4.1 km'
    },
    {
      id: 4,
      name: 'Orthopedic Institute',
      type: 'Specialized',
      address: '321 Bone Street, Northside',
      city: 'New York',
      phone: '+1 (555) 456-7890',
      email: 'info@orthoinst.com',
      rating: 4.6,
      specialties: ['Orthopedics', 'Sports Medicine', 'Joint Replacement'],
      beds: 100,
      emergency: false,
      hours: '8AM-6PM',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      distance: '5.8 km'
    },
    {
      id: 5,
      name: 'Metro Medical Center',
      type: 'General',
      address: '654 Health Avenue, Central',
      city: 'New York',
      phone: '+1 (555) 567-8901',
      email: 'contact@metromed.com',
      rating: 4.3,
      specialties: ['Emergency', 'Internal Medicine', 'Surgery', 'Neurology'],
      beds: 350,
      emergency: true,
      hours: '24/7 Emergency, 7AM-9PM Outpatient',
      image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800',
      distance: '1.8 km'
    },
    {
      id: 6,
      name: 'Women\'s Health Hospital',
      type: 'Specialized',
      address: '987 Women Blvd, Southside',
      city: 'New York',
      phone: '+1 (555) 678-9012',
      email: 'care@womenshealth.com',
      rating: 4.9,
      specialties: ['Obstetrics', 'Gynecology', 'Fertility', 'Maternity'],
      beds: 180,
      emergency: true,
      hours: '24/7 Emergency & Labor',
      image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800',
      distance: '6.3 km'
    },
    {
      id: 7,
      name: 'Community Health Clinic',
      type: 'Clinic',
      address: '159 Community Lane, Suburb',
      city: 'New York',
      phone: '+1 (555) 789-0123',
      email: 'info@communityhealth.com',
      rating: 4.2,
      specialties: ['General Practice', 'Preventive Care', 'Vaccinations'],
      beds: 0,
      emergency: false,
      hours: '9AM-5PM',
      image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=800',
      distance: '0.8 km'
    },
    {
      id: 8,
      name: 'Neurology Research Hospital',
      type: 'Specialized',
      address: '753 Brain Road, Research Park',
      city: 'New York',
      phone: '+1 (555) 890-1234',
      email: 'research@neurohospital.com',
      rating: 4.7,
      specialties: ['Neurology', 'Neurosurgery', 'Stroke Care', 'Epilepsy'],
      beds: 120,
      emergency: true,
      hours: '24/7 Emergency Stroke Unit',
      image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=800',
      distance: '7.5 km'
    }
  ];

  const types = [
    { id: 'all', label: 'All Types' },
    { id: 'General', label: 'General Hospital' },
    { id: 'Specialized', label: 'Specialized Hospital' },
    { id: 'Clinic', label: 'Clinic' }
  ];

  const filteredHospitals = hospitals.filter(hospital => {
    const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         hospital.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'all' || hospital.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleViewDetails = (hospital) => {
    setSelectedHospital(hospital);
    setShowModal(true);
  };

  const getRatingStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<i key={i} className="bi bi-star-fill text-warning"></i>);
      } else if (i - 0.5 <= rating) {
        stars.push(<i key={i} className="bi bi-star-half text-warning"></i>);
      } else {
        stars.push(<i key={i} className="bi bi-star text-warning"></i>);
      }
    }
    return stars;
  };

  const getTypeBadge = (type) => {
    const badges = {
      General: 'bg-primary',
      Specialized: 'bg-info',
      Clinic: 'bg-success'
    };
    return badges[type] || 'bg-secondary';
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.hospitalFinder}
            </span>
            <h2 className="section-title">Hospital Finder</h2>
            <p className="section-subtitle">Find nearby hospitals and healthcare facilities</p>
          </div>

          <div className="dashboard-card mb-4">
            <div className="card-header-custom">
              <h5 className="card-title-custom mb-0">Search Hospitals</h5>
            </div>

            <div className="row g-3 mt-2">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control form-control-custom"
                  placeholder="Search by name, city, or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <select
                  className="form-control form-control-custom"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  {types.map((type) => (
                    <option key={type.id} value={type.id}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {filteredHospitals.map((hospital) => (
              <div key={hospital.id} className="col-md-6 col-lg-4">
                <div className="card card-custom h-100">
                  <img 
                    src={hospital.image} 
                    alt={hospital.name}
                    className="card-img-top"
                    style={{ height: '180px', objectFit: 'cover' }}
                  />
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <span className={`badge ${getTypeBadge(hospital.type)}`}>
                        {hospital.type}
                      </span>
                      {hospital.emergency && (
                        <span className="badge bg-danger">
                          <i className="bi bi-triangle-exclamation me-1"></i>24/7 Emergency
                        </span>
                      )}
                    </div>
                    <h5 className="card-title fw-bold mb-2">{hospital.name}</h5>
                    <p className="card-text text-muted small mb-2">
                      <i className="bi bi-geo-alt me-1"></i>{hospital.address}
                    </p>
                    <p className="card-text text-muted small mb-2">
                      <i className="bi bi-telephone me-1"></i>{hospital.phone}
                    </p>
                    <div className="d-flex align-items-center mb-2">
                      <div className="me-2">{getRatingStars(hospital.rating)}</div>
                      <span className="text-muted small">({hospital.rating})</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <small className="text-muted">
                        <i className="bi bi-rulers me-1"></i>{hospital.beds > 0 ? `${hospital.beds} beds` : 'Clinic'}
                      </small>
                      <small className="text-muted">
                        <i className="bi bi-signpost me-1"></i>{hospital.distance}
                      </small>
                    </div>
                    <div className="mb-3">
                      {hospital.specialties.slice(0, 3).map((specialty, index) => (
                        <span key={index} className="badge bg-light text-dark me-1 mb-1">
                          {specialty}
                        </span>
                      ))}
                      {hospital.specialties.length > 3 && (
                        <span className="badge bg-light text-dark">+{hospital.specialties.length - 3}</span>
                      )}
                    </div>
                    <button 
                      className="btn btn-primary-custom w-100"
                      onClick={() => handleViewDetails(hospital)}
                    >
                      <i className="bi bi-info-circle me-2"></i>View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredHospitals.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-hospital fs-1 text-muted mb-3"></i>
              <p className="text-muted">No hospitals found matching your search criteria.</p>
            </div>
          )}
        </div>
      </div>

      {showModal && selectedHospital && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{selectedHospital.name}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <img 
                  src={selectedHospital.image} 
                  alt={selectedHospital.name}
                  className="img-fluid rounded mb-4"
                  style={{ width: '100%', maxHeight: '250px', objectFit: 'cover' }}
                />
                
                <div className="row mb-4">
                  <div className="col-md-6">
                    <p className="mb-2"><strong><i className="bi bi-building me-2"></i>Type:</strong> {selectedHospital.type}</p>
                    <p className="mb-2"><strong><i className="bi bi-geo-alt me-2"></i>Address:</strong> {selectedHospital.address}</p>
                    <p className="mb-2"><strong><i className="bi bi-geo me-2"></i>City:</strong> {selectedHospital.city}</p>
                  </div>
                  <div className="col-md-6">
                    <p className="mb-2"><strong><i className="bi bi-telephone me-2"></i>Phone:</strong> {selectedHospital.phone}</p>
                    <p className="mb-2"><strong><i className="bi bi-envelope me-2"></i>Email:</strong> {selectedHospital.email}</p>
                    <p className="mb-2"><strong><i className="bi bi-clock me-2"></i>Hours:</strong> {selectedHospital.hours}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold mb-2"><i className="bi bi-star text-warning me-2"></i>Rating</h6>
                  <div className="d-flex align-items-center">
                    {getRatingStars(selectedHospital.rating)}
                    <span className="ms-2 fw-bold">{selectedHospital.rating} / 5</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold mb-2"><i className="bi bi-list-check me-2"></i>Specialties</h6>
                  <div>
                    {selectedHospital.specialties.map((specialty, index) => (
                      <span key={index} className="badge bg-primary bg-opacity-10 text-primary me-2 mb-2">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h6 className="fw-bold mb-2"><i className="bi bi-info-circle me-2"></i>Facility Info</h6>
                  <div className="row">
                    <div className="col-6">
                      <p className="mb-1"><strong>Bed Capacity:</strong> {selectedHospital.beds > 0 ? selectedHospital.beds : 'N/A'}</p>
                    </div>
                    <div className="col-6">
                      <p className="mb-1"><strong>Emergency:</strong> {selectedHospital.emergency ? 'Available 24/7' : 'Not Available'}</p>
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-2">
                  <a href={`tel:${selectedHospital.phone}`} className="btn btn-primary-custom flex-1">
                    <i className="bi bi-telephone me-2"></i>Call Now
                  </a>
                  <a href={`mailto:${selectedHospital.email}`} className="btn btn-outline-primary flex-1">
                    <i className="bi bi-envelope me-2"></i>Email
                  </a>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default HospitalFinder;
