import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const About = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;

  const features = [
    { icon: 'bi-shield-check', title: t.trustedPlatform, desc: t.trustedPlatformDesc },
    { icon: 'bi-clock-history', title: t.support247, desc: t.support247Desc },
    { icon: 'bi-robot', title: t.aiPowered, desc: t.aiPoweredDesc },
    { icon: 'bi-currency-rupee', title: t.affordableCare, desc: t.affordableCareDesc }
  ];

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />

      <div className="flex-1 py-5" style={{ paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.aboutUs}
            </span>
            <h2 className="section-title">{t.aboutSmartCare}</h2>
            <p className="section-subtitle">{t.revolutionizingHealthcare}</p>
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
              <h3 className="fw-bold mb-4">{t.ourMission}</h3>
              <p className="text-muted mb-4">
                {t.missionDesc1}
              </p>
              <p className="text-muted mb-4">
                {t.missionDesc2}
              </p>
              <div className="row g-4">
                <div className="col-6">
                  <div className="display-6 fw-bold gradient-text">15K+</div>
                  <small className="text-muted">{t.happyPatients}</small>
                </div>
                <div className="col-6">
                  <div className="display-6 fw-bold gradient-text">500+</div>
                  <small className="text-muted">{t.expertDoctors}</small>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-5">
            {features.map((feature, index) => (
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
            <h3 className="fw-bold mb-3">{t.joinHealthcareRevolution}</h3>
            <p className="text-muted mb-4">{t.joinRevolutionDesc}</p>
            <Link to="/register" className="btn btn-primary-custom">
              {t.getStartedToday}
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default About;
