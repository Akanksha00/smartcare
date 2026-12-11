import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { doctorsData } from '../data/doctors';
import { appointmentsData } from '../data/appointments';
import '../styles/global.css';
import '../styles/dashboard.css';

const AdminDashboard = ({ theme, toggleTheme, language, setLanguage }) => {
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
            <i className="bi bi-people fs-5"></i>
            <span>Manage Users</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-heart-pulse fs-5"></i>
            <span>Manage Doctors</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-calendar-check fs-5"></i>
            <span>Appointments</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-journal-medical fs-5"></i>
            <span>Blog Management</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-robot fs-5"></i>
            <span>Chatbot FAQs</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-bar-chart fs-5"></i>
            <span>Analytics</span>
          </a>
          <a className="sidebar-link">
            <i className="bi bi-gear fs-5"></i>
            <span>Settings</span>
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
            <h5 className="fw-bold mb-0">Admin Dashboard</h5>
            <small className="text-muted">Platform Management</small>
          </div>
        </div>

        <div className="dashboard-stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <i className="bi bi-people"></i>
            </div>
            <div className="stat-value">15,234</div>
            <div className="stat-label">Total Patients</div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up-circle-fill"></i>
              <span>+12%</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">
              <i className="bi bi-heart-pulse"></i>
            </div>
            <div className="stat-value">{doctorsData.length}</div>
            <div className="stat-label">Total Doctors</div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up-circle-fill"></i>
              <span>+5%</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange">
              <i className="bi bi-calendar-check"></i>
            </div>
            <div className="stat-value">{appointmentsData.length}</div>
            <div className="stat-label">Total Appointments</div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up-circle-fill"></i>
              <span>+18%</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">
              <i className="bi bi-currency-rupee"></i>
            </div>
            <div className="stat-value">₹2.5L</div>
            <div className="stat-label">Revenue (Demo)</div>
            <div className="stat-trend up">
              <i className="bi bi-arrow-up-circle-fill"></i>
              <span>+15%</span>
            </div>
          </div>
        </div>

        <div className="row g-4 mb-4">
          <div className="col-lg-8">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h5 className="card-title-custom">Recent Appointments</h5>
              </div>
              <div className="table-responsive">
                <table className="table table-custom mb-0">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointmentsData.slice(0, 5).map(appointment => (
                      <tr key={appointment.id}>
                        <td>{appointment.patientName}</td>
                        <td>{appointment.doctorName}</td>
                        <td>{new Date(appointment.date).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge badge-custom bg-${appointment.status === 'confirmed' ? 'success' : appointment.status === 'pending' ? 'warning' : 'danger'}`}>
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h5 className="card-title-custom">Quick Actions</h5>
              </div>
              <div className="d-flex flex-column gap-2">
                <button className="btn btn-outline-primary text-start">
                  <i className="bi bi-person-plus me-2"></i>Add New Doctor
                </button>
                <button className="btn btn-outline-primary text-start">
                  <i className="bi bi-calendar-plus me-2"></i>Manage Appointments
                </button>
                <button className="btn btn-outline-primary text-start">
                  <i className="bi bi-journal-plus me-2"></i>Add Blog Post
                </button>
                <button className="btn btn-outline-primary text-start">
                  <i className="bi bi-robot me-2"></i>Update Chatbot FAQs
                </button>
                <button className="btn btn-outline-primary text-start">
                  <i className="bi bi-bar-chart me-2"></i>View Analytics
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Doctor Management</h5>
            <button className="btn btn-primary-custom btn-sm">
              <i className="bi bi-plus-lg me-2"></i>Add Doctor
            </button>
          </div>
          <div className="table-responsive">
            <table className="table table-custom mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Specialization</th>
                  <th>Experience</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctorsData.slice(0, 5).map(doctor => (
                  <tr key={doctor.id}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={doctor.image}
                          alt={doctor.name}
                          className="rounded-circle"
                          style={{ width: '35px', height: '35px', objectFit: 'cover' }}
                        />
                        <span>{doctor.name}</span>
                      </div>
                    </td>
                    <td>{doctor.specialization}</td>
                    <td>{doctor.experience} years</td>
                    <td>
                      <i className="bi bi-star-fill text-warning"></i> {doctor.rating}
                    </td>
                    <td>
                      <span className="badge badge-custom bg-success">Active</span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-link text-decoration-none">
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-link text-decoration-none text-danger">
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
