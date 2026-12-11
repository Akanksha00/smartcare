import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DoctorCard from '../components/DoctorCard';
import { doctorsData, specializations } from '../data/doctors';
import '../styles/global.css';

const Doctors = ({ theme, toggleTheme, language, setLanguage }) => {
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const filteredDoctors = doctorsData
    .filter(doctor => {
      const matchesSpecialization = selectedSpecialization === 'All' || doctor.specialization === selectedSpecialization;
      const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSpecialization && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.experience - a.experience;
      if (sortBy === 'fees') return a.fees - b.fees;
      return 0;
    });

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Our Doctors
            </span>
            <h2 className="section-title">Find Your Doctor</h2>
            <p className="section-subtitle">Browse our team of expert healthcare professionals</p>
          </div>

          <div className="card card-custom p-4 mb-4">
            <div className="row g-3">
              <div className="col-md-4">
                <div className="search-bar">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search doctors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button><i className="bi bi-search"></i></button>
                </div>
              </div>
              <div className="col-md-3">
                <select
                  className="form-control form-control-custom"
                  value={selectedSpecialization}
                  onChange={(e) => setSelectedSpecialization(e.target.value)}
                >
                  <option value="All">All Specializations</option>
                  {specializations.map(spec => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <select
                  className="form-control form-control-custom"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="rating">Sort by Rating</option>
                  <option value="experience">Sort by Experience</option>
                  <option value="fees">Sort by Fees (Low to High)</option>
                </select>
              </div>
              <div className="col-md-2">
                <div className="text-muted small">
                  {filteredDoctors.length} doctors found
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} className="col-md-6 col-lg-4">
                <DoctorCard doctor={doctor} />
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-5">
              <i className="bi bi-search fs-1 text-muted"></i>
              <p className="text-muted mt-3">No doctors found matching your criteria</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Doctors;
