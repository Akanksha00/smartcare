import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const Contact = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(t.contactThankYou);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />

      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.contactUs}
            </span>
            <h2 className="section-title">{t.getInTouch}</h2>
            <p className="section-subtitle">We're here to help you with any questions</p>
          </div>

          <div className="row g-4">
            <div className="col-lg-4">
              <div className="card card-custom p-4 mb-4">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                  <i className="bi bi-telephone text-primary fs-3"></i>
                </div>
                <h5 className="fw-bold mb-2">{t.callUs}</h5>
                <p className="text-muted mb-0">+91 98765 43210</p>
                <p className="text-muted">+91 98765 43211</p>
              </div>

              <div className="card card-custom p-4 mb-4">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                  <i className="bi bi-envelope text-primary fs-3"></i>
                </div>
                <h5 className="fw-bold mb-2">{t.emailUs}</h5>
                <p className="text-muted mb-0">info@smartcare.com</p>
                <p className="text-muted">support@smartcare.com</p>
              </div>

              <div className="card card-custom p-4">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                  <i className="bi bi-geo-alt text-primary fs-3"></i>
                </div>
                <h5 className="fw-bold mb-2">{t.visitUs}</h5>
                <p className="text-muted mb-0">123, Healthcare Avenue</p>
                <p className="text-muted">Mumbai, Maharashtra</p>
                <p className="text-muted">India - 400001</p>
              </div>
            </div>

            <div className="col-lg-8">
              <div className="card card-custom p-4">
                <h4 className="fw-bold mb-4">{t.sendMessage}</h4>
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">{t.yourName}</label>
                      <input
                        type="text"
                        className="form-control form-control-custom"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label fw-semibold">{t.emailAddress}</label>
                      <input
                        type="email"
                        className="form-control form-control-custom"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">{t.subject}</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">{t.message}</label>
                    <textarea
                      className="form-control form-control-custom"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary-custom">
                    <i className="bi bi-send me-2"></i>{t.sendMessageBtn}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
