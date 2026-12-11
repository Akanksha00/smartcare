import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const Services = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;

  const services = [
    { icon: 'bi-calendar-check', title: t.onlineAppointments, desc: t.onlineAppointmentsDesc, link: '/doctors' },
    { icon: 'bi-clipboard2-pulse', title: t.digitalHealthRecords, desc: t.digitalHealthRecordsDesc, link: '/patient-dashboard' },
    { icon: 'bi-robot', title: t.aiHealthAssistant, desc: t.aiHealthAssistantDesc, link: '/chatbot' },
    { icon: 'bi-heart-pulse', title: t.healthMonitoring, desc: t.healthMonitoringDesc, link: '/health-tracker' },
    { icon: 'bi-capsule', title: t.medicineReminders, desc: t.medicineRemindersDesc, link: '/medicine-reminder' },
    { icon: 'bi-prescription2', title: t.digitalPrescriptions, desc: t.digitalPrescriptionsDesc, link: '/prescriptions' },
    { icon: 'bi-file-medical', title: t.labReports, desc: t.labReportsDesc, link: '/medical-records' },
    { icon: 'bi-people', title: t.expertConsultations, desc: t.expertConsultationsDesc, link: '/doctors' },
    { icon: 'bi-activity', title: t.bmiCalculator, desc: t.bmiCalculatorDesc, link: '/bmi-calculator' },
    { icon: 'bi-journal-medical', title: t.healthBlog, desc: t.healthBlogDesc, link: '/blog' },
    { icon: 'bi-hospital', title: t.hospitalFinder, desc: t.hospitalFinderDesc, link: '/hospitals' },
    { icon: 'bi-telephone', title: t.emergencyContacts, desc: t.emergencyContactsDesc, link: '/emergency' }
  ];

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />

      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.ourServices}
            </span>
            <h2 className="section-title">{t.healthcareServices}</h2>
            <p className="section-subtitle">{t.servicesComprehensive}</p>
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
