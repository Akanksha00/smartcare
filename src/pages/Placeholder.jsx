import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/global.css';

const Placeholder = ({ title, theme, toggleTheme, language, setLanguage }) => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 d-flex align-items-center justify-content-center py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container text-center">
          <div className="card card-custom p-5 d-inline-block">
            <i className="bi bi-cone-striped fs-1 text-primary mb-3"></i>
            <h2 className="fw-bold mb-3">{title}</h2>
            <p className="text-muted">This page is under development. Please check back later.</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Placeholder;
