import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Notification from '../components/Notification';
import DashboardCard from '../components/DashboardCard';
import HealthCharts from '../components/HealthCharts';
import { healthData, medicineReminders, medicalRecords, prescriptions, patientProfile } from '../data/healthData';
import { appointmentsData } from '../data/appointments';
import '../styles/global.css';
import '../styles/dashboard.css';

const PatientDashboard = ({ theme, toggleTheme, language, setLanguage }) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!localStorage.getItem('isLoggedIn')) {
      navigate('/login');
    }
  }, [navigate]);

  const upcomingAppointments = appointmentsData.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const completedAppointments = appointmentsData.filter(a => a.status === 'completed');
  const cancelledAppointments = appointmentsData.filter(a => a.status === 'cancelled');

  const sidebarLinks = [
    { icon: 'bi-grid', label: 'Overview', tab: 'overview' },
    { icon: 'bi-calendar-check', label: 'Appointments', tab: 'appointments' },
    { icon: 'bi-clipboard2-pulse', label: 'Medical Records', tab: 'records' },
    { icon: 'bi-prescription2', label: 'Prescriptions', tab: 'prescriptions' },
    { icon: 'bi-heart-pulse', label: 'Health Tracker', tab: 'health' },
    { icon: 'bi-capsule', label: 'Medicine Reminder', tab: 'medicine' },
    { icon: 'bi-person', label: 'Profile', tab: 'profile' },
    { icon: 'bi-gear', label: 'Settings', tab: 'settings' }
  ];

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
          {sidebarLinks.map(link => (
            <Link
              key={link.tab}
              className={`sidebar-link ${activeTab === link.tab ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(link.tab);
                setSidebarOpen(false);
              }}
            >
              <i className={`bi ${link.icon} fs-5`}></i>
              <span>{link.label}</span>
            </Link>
          ))}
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
          <button
            className="btn btn-link d-lg-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className="bi bi-list fs-4"></i>
          </button>
          
          <div className="dashboard-welcome">
            <img
              src={patientProfile.image}
              alt={patientProfile.name}
              className="dashboard-avatar"
            />
            <div>
              <h5 className="fw-bold mb-0">Welcome back, {patientProfile.name}!</h5>
              <small className="text-muted">Patient Dashboard</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <Notification />
            <div
              className="theme-toggle"
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              style={{ width: '44px', height: '24px' }}
            >
              <i className={`bi ${theme === 'light' ? 'bi-sun' : 'bi-moon'}`} style={{ position: 'absolute', top: '50%', left: theme === 'light' ? '4px' : '24px', transform: 'translateY(-50%)', fontSize: '12px', color: theme === 'light' ? '#666' : '#fff' }}></i>
            </div>
          </div>
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="dashboard-stats-grid">
              <DashboardCard
                icon="bi-calendar-check"
                iconBg="linear-gradient(135deg, #1565C0, #00BCD4)"
                value={appointmentsData.length}
                label="Total Appointments"
                trend="up"
                trendValue="+12%"
              />
              <DashboardCard
                icon="bi-clock-history"
                iconBg="linear-gradient(135deg, #00C853, #00A896)"
                value={upcomingAppointments.length}
                label="Upcoming"
                trend="up"
                trendValue="+5%"
              />
              <DashboardCard
                icon="bi-check-circle"
                iconBg="linear-gradient(135deg, #FFAB00, #FF6D00)"
                value={completedAppointments.length}
                label="Completed"
                trend="up"
                trendValue="+8%"
              />
              <DashboardCard
                icon="bi-x-circle"
                iconBg="linear-gradient(135deg, #FF1744, #D50000)"
                value={cancelledAppointments.length}
                label="Cancelled"
                trend="down"
                trendValue="-2%"
              />
            </div>

            <div className="dashboard-grid">
              <div className="dashboard-card">
                <div className="card-header-custom">
                  <h5 className="card-title-custom">Upcoming Appointments</h5>
                  <Link to="/appointments" className="btn btn-link text-decoration-none">
                    View All <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
                {upcomingAppointments.length === 0 ? (
                  <p className="text-muted text-center py-4">No upcoming appointments</p>
                ) : (
                  upcomingAppointments.slice(0, 3).map(appointment => (
                    <div key={appointment.id} className={`appointment-card ${appointment.status}`}>
                      <div className="appointment-header">
                        <div className="appointment-doctor">
                          <img
                            src={appointment.doctorImage}
                            alt={appointment.doctorName}
                            className="appointment-doctor-img"
                          />
                          <div className="appointment-doctor-info">
                            <h5>{appointment.doctorName}</h5>
                            <p>{appointment.doctorSpecialization}</p>
                          </div>
                        </div>
                        <span className={`appointment-status ${appointment.status}`}>
                          {appointment.status}
                        </span>
                      </div>
                      <div className="appointment-details">
                        <div className="appointment-detail">
                          <i className="bi bi-calendar"></i>
                          <span>{new Date(appointment.date).toLocaleDateString()}</span>
                        </div>
                        <div className="appointment-detail">
                          <i className="bi bi-clock"></i>
                          <span>{appointment.time}</span>
                        </div>
                        <div className="appointment-detail">
                          <i className="bi bi-geo-alt"></i>
                          <span>{appointment.type}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="dashboard-card">
                <div className="card-header-custom">
                  <h5 className="card-title-custom">Health Vitals</h5>
                  <Link to="/health-tracker" className="btn btn-link text-decoration-none">
                    View Details <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
                <div className="row g-3">
                  <div className="col-6">
                    <div className="vital-card">
                      <div className="vital-icon heart">
                        <i className="bi bi-heart-pulse"></i>
                      </div>
                      <div className="vital-value">{healthData.vitals.heartRate.value}</div>
                      <div className="vital-label">Heart Rate</div>
                      <div className="vital-status normal">Normal</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="vital-card">
                      <div className="vital-icon bp">
                        <i className="bi bi-activity"></i>
                      </div>
                      <div className="vital-value">{healthData.vitals.bloodPressure.systolic}/{healthData.vitals.bloodPressure.diastolic}</div>
                      <div className="vital-label">BP (mmHg)</div>
                      <div className="vital-status normal">Normal</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="vital-card">
                      <div className="vital-icon sugar">
                        <i className="bi bi-droplet-fill"></i>
                      </div>
                      <div className="vital-value">{healthData.vitals.bloodGlucose.value}</div>
                      <div className="vital-label">Glucose</div>
                      <div className="vital-status normal">Normal</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="vital-card">
                      <div className="vital-icon weight">
                        <i className="bi bi-person-standing"></i>
                      </div>
                      <div className="vital-value">{healthData.vitals.weight.value}</div>
                      <div className="vital-label">Weight (kg)</div>
                      <div className="vital-status normal">Normal</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-card mb-4">
              <div className="card-header-custom">
                <h5 className="card-title-custom">Medicine Reminders</h5>
                <Link to="/medicine-reminder" className="btn btn-link text-decoration-none">
                  Manage <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
              {medicineReminders.slice(0, 3).map(medicine => (
                <div key={medicine.id} className="medicine-card">
                  <div className="medicine-icon">
                    <i className="bi bi-capsule"></i>
                  </div>
                  <div className="medicine-info">
                    <div className="medicine-name">{medicine.name}</div>
                    <div className="medicine-time">{medicine.time.join(', ')} - {medicine.frequency}</div>
                  </div>
                  <div className={`medicine-status ${medicine.status}`}>
                    <i className={`bi ${medicine.status === 'taken' ? 'bi-check' : medicine.status === 'missed' ? 'bi-x' : 'bi-circle'}`}></i>
                  </div>
                </div>
              ))}
            </div>

            <HealthCharts healthData={healthData} />
          </>
        )}

        {activeTab === 'appointments' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">All Appointments</h5>
              <Link to="/doctors" className="btn btn-primary-custom btn-sm">
                <i className="bi bi-plus-lg me-2"></i>Book New
              </Link>
            </div>
            <div className="table-responsive">
              <table className="table table-custom mb-0">
                <thead>
                  <tr>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointmentsData.map(appointment => (
                    <tr key={appointment.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={appointment.doctorImage}
                            alt={appointment.doctorName}
                            className="rounded-circle"
                            style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                          />
                          <div>
                            <div className="fw-bold">{appointment.doctorName}</div>
                            <small className="text-muted">{appointment.doctorSpecialization}</small>
                          </div>
                        </div>
                      </td>
                      <td>{new Date(appointment.date).toLocaleDateString()}</td>
                      <td>{appointment.time}</td>
                      <td>{appointment.type}</td>
                      <td>
                        <span className={`badge badge-custom bg-${appointment.status === 'confirmed' ? 'success' : appointment.status === 'pending' ? 'warning' : 'danger'}`}>
                          {appointment.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-link text-decoration-none">
                          <i className="bi bi-eye"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-decoration-none text-danger">
                          <i className="bi bi-x-circle"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'records' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Medical Records</h5>
              <button className="btn btn-primary-custom btn-sm">
                <i className="bi bi-upload me-2"></i>Upload
              </button>
            </div>
            <div className="row g-4">
              {medicalRecords.map(record => (
                <div key={record.id} className="col-md-6">
                  <div className="card card-custom p-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h6 className="fw-bold mb-1">{record.name}</h6>
                        <small className="text-muted">{record.type}</small>
                      </div>
                      <span className={`badge badge-custom bg-${record.status === 'normal' ? 'success' : 'warning'}`}>
                        {record.status}
                      </span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        <i className="bi bi-calendar me-1"></i>
                        {new Date(record.date).toLocaleDateString()}
                      </small>
                      <button className="btn btn-sm btn-outline-primary">
                        <i className="bi bi-download me-1"></i>Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Prescriptions</h5>
            </div>
            {prescriptions.map(prescription => (
              <div key={prescription.id} className="card card-custom p-4 mb-3">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h6 className="fw-bold mb-1">{prescription.doctorName}</h6>
                    <small className="text-muted">{prescription.doctorSpecialization}</small>
                  </div>
                  <div className="text-end">
                    <small className="text-muted">{new Date(prescription.date).toLocaleDateString()}</small>
                  </div>
                </div>
                <div className="mb-3">
                  <strong>Diagnosis:</strong> {prescription.diagnosis}
                </div>
                <div className="mb-3">
                  <strong>Medicines:</strong>
                  <ul className="mb-0">
                    {prescription.medicines.map((med, index) => (
                      <li key={index}>
                        {med.name} - {med.dosage}, {med.frequency} for {med.duration}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-sm btn-outline-primary">
                    <i className="bi bi-printer me-1"></i>Print
                  </button>
                  <button className="btn btn-sm btn-outline-primary">
                    <i className="bi bi-download me-1"></i>Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'health' && (
          <HealthCharts healthData={healthData} />
        )}

        {activeTab === 'medicine' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Medicine Reminders</h5>
              <button className="btn btn-primary-custom btn-sm">
                <i className="bi bi-plus-lg me-2"></i>Add Medicine
              </button>
            </div>
            {medicineReminders.map(medicine => (
              <div key={medicine.id} className="medicine-card">
                <div className="medicine-icon">
                  <i className="bi bi-capsule"></i>
                </div>
                <div className="medicine-info">
                  <div className="medicine-name">{medicine.name}</div>
                  <div className="medicine-time">{medicine.time.join(', ')} - {medicine.frequency}</div>
                  <small className="text-muted">{medicine.notes}</small>
                </div>
                <div className={`medicine-status ${medicine.status}`}>
                  <i className={`bi ${medicine.status === 'taken' ? 'bi-check' : medicine.status === 'missed' ? 'bi-x' : 'bi-circle'}`}></i>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Profile Settings</h5>
              <button className="btn btn-primary-custom btn-sm">
                <i className="bi bi-pencil me-2"></i>Edit
              </button>
            </div>
            <div className="profile-section">
              <div className="profile-header">
                <img
                  src={patientProfile.image}
                  alt={patientProfile.name}
                  className="profile-avatar-large"
                />
                <div className="profile-info">
                  <h3>{patientProfile.name}</h3>
                  <p>{patientProfile.email}</p>
                </div>
              </div>
              <div className="profile-details">
                <div className="detail-item">
                  <div className="detail-label">Phone</div>
                  <div className="detail-value">{patientProfile.phone}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Date of Birth</div>
                  <div className="detail-value">{new Date(patientProfile.dateOfBirth).toLocaleDateString()}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Age</div>
                  <div className="detail-value">{patientProfile.age} years</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Gender</div>
                  <div className="detail-value">{patientProfile.gender}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Blood Group</div>
                  <div className="detail-value">{patientProfile.bloodGroup}</div>
                </div>
                <div className="detail-item">
                  <div className="detail-label">Address</div>
                  <div className="detail-value">{patientProfile.address}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Settings</h5>
            </div>
            <div className="mb-4">
              <h6 className="fw-bold mb-3">Appearance</h6>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span>Dark Mode</span>
                <div className="theme-toggle" onClick={toggleTheme}></div>
              </div>
            </div>
            <div className="mb-4">
              <h6 className="fw-bold mb-3">Language</h6>
              <select className="form-control form-control-custom" value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
              </select>
            </div>
            <div className="mb-4">
              <h6 className="fw-bold mb-3">Notifications</h6>
              <div className="form-check form-switch mb-2">
                <input className="form-check-input" type="checkbox" id="emailNotif" defaultChecked />
                <label className="form-check-label" htmlFor="emailNotif">Email Notifications</label>
              </div>
              <div className="form-check form-switch mb-2">
                <input className="form-check-input" type="checkbox" id="smsNotif" defaultChecked />
                <label className="form-check-label" htmlFor="smsNotif">SMS Notifications</label>
              </div>
              <div className="form-check form-switch">
                <input className="form-check-input" type="checkbox" id="pushNotif" defaultChecked />
                <label className="form-check-label" htmlFor="pushNotif">Push Notifications</label>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={`sidebar-overlay ${sidebarOpen ? 'd-block' : 'd-none'} d-lg-none`} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} onClick={() => setSidebarOpen(false)}></div>
    </div>
  );
};

export default PatientDashboard;
