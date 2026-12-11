import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/global.css';

const About = ({ theme, toggleTheme, language, setLanguage }) => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              About Us
            </span>
            <h2 className="section-title">About SmartCare</h2>
            <p className="section-subtitle">Revolutionizing healthcare with technology</p>
          </div>

          <div className="row align-items-center mb-5">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=500&fit=crop"
                alt="About SmartCare"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
            <div className="col-lg-6">
              <h3 className="fw-bold mb-4">Our Mission</h3>
              <p className="text-muted mb-4">
                SmartCare is dedicated to making healthcare accessible, convenient, and personalized for everyone. 
                We leverage cutting-edge technology to connect patients with the best healthcare professionals, 
                manage medical records efficiently, and provide AI-powered health assistance.
              </p>
              <p className="text-muted mb-4">
                Our platform brings together doctors, patients, and healthcare services in one seamless experience, 
                ensuring that quality healthcare is just a click away.
              </p>
              <div className="row g-4">
                <div className="col-6">
                  <div className="display-6 fw-bold gradient-text">15K+</div>
                  <small className="text-muted">Happy Patients</small>
                </div>
                <div className="col-6">
                  <div className="display-6 fw-bold gradient-text">500+</div>
                  <small className="text-muted">Expert Doctors</small>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-5">
            {[
              { icon: 'bi-shield-check', title: 'Trusted Platform', desc: 'Verified doctors and secure medical records' },
              { icon: 'bi-clock-history', title: '24/7 Support', desc: 'Round-the-clock healthcare assistance' },
              { icon: 'bi-robot', title: 'AI-Powered', desc: 'Smart health guidance with MediBot' },
              { icon: 'bi-currency-rupee', title: 'Affordable', desc: 'Quality healthcare at competitive prices' }
            ].map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="card card-custom text-center p-4 h-100">
                  <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                    <i className={`bi ${feature.icon} text-primary fs-3`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{feature.title}</h5>
                  <p className="text-muted small">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card card-custom p-5 text-center">
            <h3 className="fw-bold mb-3">Join Our Healthcare Revolution</h3>
            <p className="text-muted mb-4">Be part of the future of healthcare</p>
            <Link to="/register" className="btn btn-primary-custom">
              Get Started Today
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
