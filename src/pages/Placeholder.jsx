import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HealthCharts from '../components/HealthCharts';
import { healthData } from '../data/healthData';
import { translations } from '../data/translations';
import '../styles/global.css';

const Placeholder = ({ title, theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;

  // Check if this is a health tracker page
  const isHealthTracker = title === 'Health Tracker';
  const isMedicineReminder = title === 'Medicine Reminder';
  const isMedicalRecords = title === 'Medical Records';
  const isPrescriptions = title === 'Prescriptions';
  const isBlog = title === 'Health Blog';
  const isHospitals = title === 'Hospital Finder';
  const isEmergency = title === 'Emergency Contacts';

  if (isHealthTracker) {
    return <HealthTrackerPage theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />;
  }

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

const HealthTrackerPage = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;
  const [vitals, setVitals] = useState({
    heartRate: healthData.vitals.heartRate.value,
    bloodPressureSystolic: healthData.vitals.bloodPressure.systolic,
    bloodPressureDiastolic: healthData.vitals.bloodPressure.diastolic,
    bloodGlucose: healthData.vitals.bloodGlucose.value,
    weight: healthData.vitals.weight.value
  });
  const [showForm, setShowForm] = useState(false);

  const handleVitalsChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  const handleSaveVitals = () => {
    // Save to localStorage
    const healthHistory = JSON.parse(localStorage.getItem('healthHistory') || []);
    healthHistory.push({
      ...vitals,
      date: new Date().toISOString(),
      timestamp: new Date().toLocaleString()
    });
    localStorage.setItem('healthHistory', JSON.stringify(healthHistory));
    setShowForm(false);
    alert('Health vitals saved successfully!');
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.healthMonitoring}
            </span>
            <h2 className="section-title">Track Your Health</h2>
            <p className="section-subtitle">Monitor your vital signs and health progress</p>
          </div>

          <div className="dashboard-card mb-4">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Current Vitals</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={() => setShowForm(!showForm)}>
                <i className={`bi ${showForm ? 'bi-x-lg' : 'bi-plus-lg'} me-2`}></i>
                {showForm ? 'Cancel' : 'Add New'}
              </button>
            </div>

            {showForm ? (
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Heart Rate (bpm)</label>
                  <input
                    type="number"
                    className="form-control form-control-custom"
                    name="heartRate"
                    value={vitals.heartRate}
                    onChange={handleVitalsChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Systolic BP (mmHg)</label>
                  <input
                    type="number"
                    className="form-control form-control-custom"
                    name="bloodPressureSystolic"
                    value={vitals.bloodPressureSystolic}
                    onChange={handleVitalsChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Diastolic BP (mmHg)</label>
                  <input
                    type="number"
                    className="form-control form-control-custom"
                    name="bloodPressureDiastolic"
                    value={vitals.bloodPressureDiastolic}
                    onChange={handleVitalsChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Blood Glucose (mg/dL)</label>
                  <input
                    type="number"
                    className="form-control form-control-custom"
                    name="bloodGlucose"
                    value={vitals.bloodGlucose}
                    onChange={handleVitalsChange}
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Weight (kg)</label>
                  <input
                    type="number"
                    className="form-control form-control-custom"
                    name="weight"
                    value={vitals.weight}
                    onChange={handleVitalsChange}
                  />
                </div>
                <div className="col-md-4 d-flex align-items-end">
                  <button className="btn btn-primary-custom w-100" onClick={handleSaveVitals}>
                    <i className="bi bi-check-lg me-2"></i>Save Vitals
                  </button>
                </div>
              </div>
            ) : (
              <div className="row g-3">
                <div className="col-6 col-md-3">
                  <div className="vital-card">
                    <div className="vital-icon heart">
                      <i className="bi bi-heart-pulse"></i>
                    </div>
                    <div className="vital-value">{vitals.heartRate}</div>
                    <div className="vital-label">Heart Rate</div>
                    <div className="vital-status normal">Normal</div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="vital-card">
                    <div className="vital-icon bp">
                      <i className="bi bi-activity"></i>
                    </div>
                    <div className="vital-value">{vitals.bloodPressureSystolic}/{vitals.bloodPressureDiastolic}</div>
                    <div className="vital-label">BP (mmHg)</div>
                    <div className="vital-status normal">Normal</div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="vital-card">
                    <div className="vital-icon sugar">
                      <i className="bi bi-droplet-fill"></i>
                    </div>
                    <div className="vital-value">{vitals.bloodGlucose}</div>
                    <div className="vital-label">Glucose</div>
                    <div className="vital-status normal">Normal</div>
                  </div>
                </div>
                <div className="col-6 col-md-3">
                  <div className="vital-card">
                    <div className="vital-icon weight">
                      <i className="bi bi-person-standing"></i>
                    </div>
                    <div className="vital-value">{vitals.weight}</div>
                    <div className="vital-label">Weight (kg)</div>
                    <div className="vital-status normal">Normal</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <HealthCharts healthData={healthData} />

          <div className="card card-custom p-4 mt-4">
            <h5 className="fw-bold mb-3">Health Tips</h5>
            <ul className="mb-0">
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Measure your vitals at the same time each day for consistency</li>
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Normal blood pressure is below 120/80 mmHg</li>
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Fasting blood glucose should be below 100 mg/dL</li>
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Normal resting heart rate is 60-100 bpm</li>
              <li><i className="bi bi-check-circle text-success me-2"></i>Maintain a healthy weight through diet and exercise</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Placeholder;
