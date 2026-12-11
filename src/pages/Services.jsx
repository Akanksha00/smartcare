import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/global.css';

const Services = ({ theme, toggleTheme, language, setLanguage }) => {
  const services = [
    { icon: 'bi-calendar-check', title: 'Online Appointments', desc: 'Book appointments with top doctors online instantly', link: '/doctors' },
    { icon: 'bi-clipboard2-pulse', title: 'Digital Health Records', desc: 'Access your complete medical history anytime, anywhere', link: '/patient-dashboard' },
    { icon: 'bi-robot', title: 'AI Health Assistant', desc: '24/7 AI-powered health guidance with MediBot', link: '/chatbot' },
    { icon: 'bi-heart-pulse', title: 'Health Monitoring', desc: 'Track your vitals and health progress with interactive charts', link: '/health-tracker' },
    { icon: 'bi-capsule', title: 'Medicine Reminders', desc: 'Never miss your medication with smart reminders', link: '/medicine-reminder' },
    { icon: 'bi-prescription2', title: 'Digital Prescriptions', desc: 'Access and manage your prescriptions digitally', link: '/prescriptions' },
    { icon: 'bi-file-medical', title: 'Lab Reports', desc: 'View and download your laboratory test reports', link: '/medical-records' },
    { icon: 'bi-people', title: 'Expert Consultations', desc: 'Connect with specialized healthcare professionals', link: '/doctors' },
    { icon: 'bi-activity', title: 'BMI Calculator', desc: 'Calculate and track your Body Mass Index', link: '/bmi-calculator' },
    { icon: 'bi-journal-medical', title: 'Health Blog', desc: 'Read health articles and stay informed', link: '/blog' },
    { icon: 'bi-hospital', title: 'Hospital Finder', desc: 'Find nearby hospitals and healthcare facilities', link: '/hospitals' },
    { icon: 'bi-telephone', title: 'Emergency Contacts', desc: 'Quick access to emergency medical services', link: '/emergency' }
  ];

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Our Services
            </span>
            <h2 className="section-title">Healthcare Services</h2>
            <p className="section-subtitle">Comprehensive healthcare solutions for all your needs</p>
          </div>

          <div className="row g-4">
            {services.map((service, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <Link to={service.link} className="text-decoration-none">
                  <div className="card card-custom h-100 p-4 hover-lift">
                    <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                      <i className={`bi ${service.icon} text-primary fs-3`}></i>
                    </div>
                    <h5 className="fw-bold mb-2">{service.title}</h5>
                    <p className="text-muted">{service.desc}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
