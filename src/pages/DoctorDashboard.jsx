import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/global.css';
import '../styles/dashboard.css';

const DoctorDashboard = ({ theme, toggleTheme, language, setLanguage }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('isLoggedIn')) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="dashboard-layout" style={{ paddingTop: '60px' }}>
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="dashboard-sidebar">
        <div className="d-flex align-items-center gap-2 p-4 mb-4">
          <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle" style={{ width: '45px', height: '45px' }}>
            <i className="bi bi-heart-pulse text-white fs-4"></i>
          </div>
          <span className="fw-bold fs-4 gradient-text">SmartCare</span>
        </div>

        <nav className="nav flex-column">
          <a className="sidebar-link active">
            <i className="bi bi-grid fs-5"></i>
            <span>Dashboard</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-calendar-check fs-5"></i>
            <span>Appointments</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-people fs-5"></i>
            <span>Patients</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-prescription2 fs-5"></i>
            <span>Prescriptions</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-person fs-5"></i>
            <span>Profile</span>
          </a>
        </nav>

        <div className="mt-auto p-4">
          <button
            className="btn btn-outline-danger w-100 rounded-pill"
            onClick={() => {
              localStorage.removeItem('isLoggedIn');
              localStorage.removeItem('userType');
              navigate('/');
            }}
          >
            <i className="bi bi-box-arrow-right me-2"></i>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-header">
          <div className="dashboard-welcome">
            <h5 className="fw-bold mb-0">Doctor Dashboard</h5>
            <small className="text-muted">Manage your practice</small>
          </div>
        </div>

        <div className="dashboard-stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <i className="bi bi-calendar-check"></i>
            </div>
            <div className="stat-value">24</div>
            <div className="stat-label">Today's Appointments</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">
              <i className="bi bi-people"></i>
            </div>
            <div className="stat-value">156</div>
            <div className="stat-label">Total Patients</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange">
              <i className="bi bi-clock-history"></i>
            </div>
            <div className="stat-value">8</div>
            <div className="stat-label">Pending Requests</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">
              <i className="bi bi-star"></i>
            </div>
            <div className="stat-value">4.8</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>

        <div className="card card-custom p-4 text-center">
          <i className="bi bi-cone-striped fs-1 text-primary mb-3"></i>
          <h4>Doctor Dashboard</h4>
          <p className="text-muted">Full doctor dashboard features coming soon</p>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
