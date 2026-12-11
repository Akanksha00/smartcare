import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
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
  const [userName, setUserName] = useState('');
  const [userData, setUserData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFormData, setUploadFormData] = useState({
    name: '',
    type: 'Lab Report',
    date: new Date().toISOString().split('T')[0],
    status: 'normal',
    file: null
  });
  const [medicalRecordsList, setMedicalRecordsList] = useState(medicalRecords);
  const [showMedicineModal, setShowMedicineModal] = useState(false);
  const [medicineFormData, setMedicineFormData] = useState({
    name: '',
    dosage: '',
    time: ['Morning'],
    frequency: 'Daily',
    duration: '7 days',
    status: 'pending'
  });
  const [medicineRemindersList, setMedicineRemindersList] = useState(medicineReminders);
  const [editingMedicine, setEditingMedicine] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem('isLoggedIn')) {
      navigate('/login');
    }
    // Get user name from localStorage
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setUserName(storedUserName);
    } else {
      setUserName(patientProfile.name);
    }

    // Get user data from localStorage
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
      setEditFormData(JSON.parse(storedUserData));
    }

    // Load medical records from localStorage
    const storedMedicalRecords = localStorage.getItem('medicalRecords');
    if (storedMedicalRecords) {
      setMedicalRecordsList(JSON.parse(storedMedicalRecords));
    }

    // Load medicine reminders from localStorage
    const storedMedicineReminders = localStorage.getItem('medicineReminders');
    if (storedMedicineReminders) {
      setMedicineRemindersList(JSON.parse(storedMedicineReminders));
    }
  }, [navigate]);

  const handleEditClick = () => {
    setIsEditing(true);
    setEditFormData(userData || {
      firstName: patientProfile.name.split(' ')[0],
      lastName: patientProfile.name.split(' ')[1] || '',
      email: patientProfile.email,
      phone: patientProfile.phone,
      dateOfBirth: patientProfile.dateOfBirth,
      gender: patientProfile.gender,
      bloodGroup: patientProfile.bloodGroup,
      address: patientProfile.address
    });
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleSaveProfile = () => {
    // Update localStorage
    localStorage.setItem('userData', JSON.stringify(editFormData));
    localStorage.setItem('userName', `${editFormData.firstName} ${editFormData.lastName}`);
    
    // Update state
    setUserData(editFormData);
    setUserName(`${editFormData.firstName} ${editFormData.lastName}`);
    setIsEditing(false);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({ ...editFormData, [name]: value });
  };

  // Medical Records handlers
  const handleUploadClick = () => {
    setUploadFormData({
      name: '',
      type: 'Lab Report',
      date: new Date().toISOString().split('T')[0],
      status: 'normal',
      file: null
    });
    setShowUploadModal(true);
  };

  const handleUploadChange = (e) => {
    const { name, value } = e.target;
    setUploadFormData({ ...uploadFormData, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadFormData({ ...uploadFormData, file: file, name: file.name });
    }
  };

  const handleUploadSubmit = () => {
    if (!uploadFormData.name) {
      alert('Please select a file');
      return;
    }

    const newRecord = {
      id: Date.now(),
      name: uploadFormData.name,
      type: uploadFormData.type,
      date: uploadFormData.date,
      status: uploadFormData.status,
      fileUrl: URL.createObjectURL(uploadFormData.file)
    };

    const updatedRecords = [...medicalRecordsList, newRecord];
    setMedicalRecordsList(updatedRecords);
    localStorage.setItem('medicalRecords', JSON.stringify(updatedRecords));
    setShowUploadModal(false);
  };

  const handleDownload = (record) => {
    // Create a sample download simulation
    const element = document.createElement('a');
    element.setAttribute('href', record.fileUrl || '#');
    element.setAttribute('download', record.name);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDeleteRecord = (recordId) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      const updatedRecords = medicalRecordsList.filter(r => r.id !== recordId);
      setMedicalRecordsList(updatedRecords);
      localStorage.setItem('medicalRecords', JSON.stringify(updatedRecords));
    }
  };

  // Prescription handlers
  const handlePrintPrescription = (prescription) => {
    const printContent = `
      <html>
        <head>
          <title>Prescription - ${prescription.doctorName}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 20px; }
            .header h1 { margin: 0; color: #1565C0; }
            .doctor-info { margin-bottom: 20px; }
            .patient-info { margin-bottom: 20px; }
            .diagnosis { margin-bottom: 20px; font-weight: bold; }
            .medicines { margin-bottom: 20px; }
            .medicines ul { list-style-type: none; padding: 0; }
            .medicines li { padding: 8px 0; border-bottom: 1px solid #eee; }
            .footer { margin-top: 30px; text-align: center; font-size: 12px; color: #666; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>SmartCare - Prescription</h1>
          </div>
          <div class="doctor-info">
            <strong>Doctor:</strong> ${prescription.doctorName}<br/>
            <strong>Specialization:</strong> ${prescription.doctorSpecialization}<br/>
            <strong>Date:</strong> ${new Date(prescription.date).toLocaleDateString()}
          </div>
          <div class="patient-info">
            <strong>Patient:</strong> ${userName || patientProfile.name}
          </div>
          <div class="diagnosis">
            <strong>Diagnosis:</strong> ${prescription.diagnosis}
          </div>
          <div class="medicines">
            <strong>Medicines:</strong>
            <ul>
              ${prescription.medicines.map(med => `
                <li>${med.name} - ${med.dosage}, ${med.frequency} for ${med.duration}</li>
              `).join('')}
            </ul>
          </div>
          ${prescription.notes ? `<div class="notes"><strong>Notes:</strong> ${prescription.notes}</div>` : ''}
          <div class="footer">
            <p>This is a computer-generated prescription from SmartCare.</p>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const handleDownloadPrescription = (prescription) => {
    const content = `
PRESCRIPTION
===========

Doctor: ${prescription.doctorName}
Specialization: ${prescription.doctorSpecialization}
Date: ${new Date(prescription.date).toLocaleDateString()}
Patient: ${userName || patientProfile.name}

Diagnosis: ${prescription.diagnosis}

Medicines:
${prescription.medicines.map(med => `- ${med.name} - ${med.dosage}, ${med.frequency} for ${med.duration}`).join('\n')}

${prescription.notes ? `Notes: ${prescription.notes}` : ''}

---
Generated by SmartCare
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const element = document.createElement('a');
    element.setAttribute('href', url);
    element.setAttribute('download', `prescription_${prescription.id}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(url);
  };

  // Medicine Reminder handlers
  const handleAddMedicine = () => {
    setEditingMedicine(null);
    setMedicineFormData({
      name: '',
      dosage: '',
      time: ['Morning'],
      frequency: 'Daily',
      duration: '7 days',
      status: 'pending'
    });
    setShowMedicineModal(true);
  };

  const handleEditMedicine = (medicine) => {
    setEditingMedicine(medicine);
    setMedicineFormData(medicine);
    setShowMedicineModal(true);
  };

  const handleMedicineChange = (e) => {
    const { name, value } = e.target;
    setMedicineFormData({ ...medicineFormData, [name]: value });
  };

  const handleTimeToggle = (timeOfDay) => {
    const newTime = medicineFormData.time.includes(timeOfDay)
      ? medicineFormData.time.filter(t => t !== timeOfDay)
      : [...medicineFormData.time, timeOfDay];
    setMedicineFormData({ ...medicineFormData, time: newTime });
  };

  const handleSaveMedicine = () => {
    if (!medicineFormData.name || !medicineFormData.dosage) {
      alert('Please fill in medicine name and dosage');
      return;
    }

    const medicineToSave = {
      ...medicineFormData,
      id: editingMedicine ? editingMedicine.id : Date.now()
    };

    let updatedMedicines;
    if (editingMedicine) {
      updatedMedicines = medicineRemindersList.map(m => m.id === editingMedicine.id ? medicineToSave : m);
    } else {
      updatedMedicines = [...medicineRemindersList, medicineToSave];
    }

    setMedicineRemindersList(updatedMedicines);
    localStorage.setItem('medicineReminders', JSON.stringify(updatedMedicines));
    setShowMedicineModal(false);
    setEditingMedicine(null);
  };

  const handleDeleteMedicine = (medicineId) => {
    if (window.confirm('Are you sure you want to delete this medicine reminder?')) {
      const updatedMedicines = medicineRemindersList.filter(m => m.id !== medicineId);
      setMedicineRemindersList(updatedMedicines);
      localStorage.setItem('medicineReminders', JSON.stringify(updatedMedicines));
    }
  };

  const handleToggleMedicineStatus = (medicineId) => {
    const updatedMedicines = medicineRemindersList.map(m => {
      if (m.id === medicineId) {
        let newStatus;
        if (m.status === 'pending') newStatus = 'taken';
        else if (m.status === 'taken') newStatus = 'missed';
        else newStatus = 'pending';
        return { ...m, status: newStatus };
      }
      return m;
    });
    setMedicineRemindersList(updatedMedicines);
    localStorage.setItem('medicineReminders', JSON.stringify(updatedMedicines));
  };

  // Load appointments from localStorage or use default data
  const storedAppointments = localStorage.getItem('appointments');
  const allAppointments = storedAppointments ? JSON.parse(storedAppointments) : appointmentsData;
  
  const upcomingAppointments = allAppointments.filter(a => a.status === 'confirmed' || a.status === 'pending');
  const completedAppointments = allAppointments.filter(a => a.status === 'completed');
  const cancelledAppointments = allAppointments.filter(a => a.status === 'cancelled');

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
      
      <div className={`dashboard-sidebar ${sidebarOpen ? 'active' : ''}`}>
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

        <div className="p-4">
          <button
            className="btn btn-outline-danger w-100 rounded-pill"
            onClick={() => {
              localStorage.removeItem('isLoggedIn');
              localStorage.removeItem('userType');
              localStorage.removeItem('userName');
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
            <div>
              <h5 className="fw-bold mb-0">Welcome back, {userName || patientProfile.name}!</h5>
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
                value={allAppointments.length}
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
                <button className="btn btn-primary-custom btn-sm" onClick={handleAddMedicine}>
                  <i className="bi bi-plus-lg me-2"></i>Add Medicine
                </button>
              </div>
              {medicineRemindersList.length === 0 ? (
                <p className="text-muted text-center py-4">No medicine reminders set. Click "Add Medicine" to create one.</p>
              ) : (
                medicineRemindersList.slice(0, 3).map(medicine => (
                  <div key={medicine.id} className="medicine-card">
                    <div className="medicine-icon">
                      <i className="bi bi-capsule"></i>
                    </div>
                    <div className="medicine-info">
                      <div className="medicine-name">{medicine.name}</div>
                      <div className="medicine-time">{medicine.time.join(', ')} - {medicine.frequency} for {medicine.duration}</div>
                    </div>
                    <div
                      className={`medicine-status ${medicine.status}`}
                      onClick={() => handleToggleMedicineStatus(medicine.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <i className={`bi ${medicine.status === 'taken' ? 'bi-check' : medicine.status === 'missed' ? 'bi-x' : 'bi-circle'}`}></i>
                    </div>
                  </div>
                ))
              )}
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
              <button className="btn btn-primary-custom btn-sm" onClick={handleUploadClick}>
                <i className="bi bi-upload me-2"></i>Upload
              </button>
            </div>
            <div className="row g-4">
              {medicalRecordsList.length === 0 ? (
                <div className="col-12 text-center py-5">
                  <i className="bi bi-file-earmark-medical fs-1 text-muted mb-3"></i>
                  <p className="text-muted">No medical records yet. Click "Upload" to add your first record.</p>
                </div>
              ) : (
                medicalRecordsList.map(record => (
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
                        <div className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleDownload(record)}>
                            <i className="bi bi-download me-1"></i>Download
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteRecord(record.id)}>
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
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
                  <button className="btn btn-sm btn-outline-primary" onClick={() => handlePrintPrescription(prescription)}>
                    <i className="bi bi-printer me-1"></i>Print
                  </button>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => handleDownloadPrescription(prescription)}>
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
              <button className="btn btn-primary-custom btn-sm" onClick={handleAddMedicine}>
                <i className="bi bi-plus-lg me-2"></i>Add Medicine
              </button>
            </div>
            {medicineRemindersList.length === 0 ? (
              <p className="text-muted text-center py-4">No medicine reminders set. Click "Add Medicine" to create one.</p>
            ) : (
              medicineRemindersList.map(medicine => (
                <div key={medicine.id} className="medicine-card">
                  <div className="medicine-icon">
                    <i className="bi bi-capsule"></i>
                  </div>
                  <div className="medicine-info">
                    <div className="medicine-name">{medicine.name}</div>
                    <div className="medicine-time">{medicine.time.join(', ')} - {medicine.frequency} for {medicine.duration}</div>
                    <div className="medicine-dosage">{medicine.dosage}</div>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className={`medicine-status ${medicine.status}`}
                      onClick={() => handleToggleMedicineStatus(medicine.id)}
                      style={{ cursor: 'pointer' }}
                      title="Click to toggle status"
                    >
                      <i className={`bi ${medicine.status === 'taken' ? 'bi-check' : medicine.status === 'missed' ? 'bi-x' : 'bi-circle'}`}></i>
                    </div>
                    <button
                      className="btn btn-sm btn-link text-decoration-none text-primary"
                      onClick={() => handleEditMedicine(medicine)}
                    >
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button
                      className="btn btn-sm btn-link text-decoration-none text-danger"
                      onClick={() => handleDeleteMedicine(medicine.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Profile Settings</h5>
              {!isEditing ? (
                <button className="btn btn-primary-custom btn-sm" onClick={handleEditClick}>
                  <i className="bi bi-pencil me-2"></i>Edit
                </button>
              ) : (
                <div className="d-flex gap-2">
                  <button className="btn btn-outline-secondary btn-sm" onClick={handleCancelEdit}>
                    <i className="bi bi-x-lg me-2"></i>Cancel
                  </button>
                  <button className="btn btn-primary-custom btn-sm" onClick={handleSaveProfile}>
                    <i className="bi bi-check-lg me-2"></i>Save
                  </button>
                </div>
              )}
            </div>
            <div className="profile-section">
              {!isEditing ? (
                <>
                  <div className="profile-header">
                    <div className="profile-info">
                      <h3>{userData ? `${userData.firstName} ${userData.lastName}` : patientProfile.name}</h3>
                      <p>{userData ? userData.email : patientProfile.email}</p>
                    </div>
                  </div>
                  <div className="profile-details">
                    <div className="detail-item">
                      <div className="detail-label">Phone</div>
                      <div className="detail-value">{userData ? userData.phone : patientProfile.phone}</div>
                    </div>
                    <div className="detail-item">
                      <div className="detail-label">Date of Birth</div>
                      <div className="detail-value">{userData ? (userData.dateOfBirth ? new Date(userData.dateOfBirth).toLocaleDateString() : 'Not provided') : new Date(patientProfile.dateOfBirth).toLocaleDateString()}</div>
                    </div>
                    <div className="detail-item">
                      <div className="detail-label">Gender</div>
                      <div className="detail-value">{userData ? (userData.gender || 'Not provided') : patientProfile.gender}</div>
                    </div>
                    <div className="detail-item">
                      <div className="detail-label">Blood Group</div>
                      <div className="detail-value">{userData ? (userData.bloodGroup || 'Not provided') : patientProfile.bloodGroup}</div>
                    </div>
                    <div className="detail-item">
                      <div className="detail-label">Address</div>
                      <div className="detail-value">{userData ? (userData.address || 'Not provided') : patientProfile.address}</div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="profile-edit-form">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">First Name</label>
                      <input
                        type="text"
                        className="form-control form-control-custom"
                        name="firstName"
                        value={editFormData.firstName || ''}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Last Name</label>
                      <input
                        type="text"
                        className="form-control form-control-custom"
                        name="lastName"
                        value={editFormData.lastName || ''}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Email Address</label>
                      <input
                        type="email"
                        className="form-control form-control-custom"
                        name="email"
                        value={editFormData.email || ''}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control form-control-custom"
                        name="phone"
                        value={editFormData.phone || ''}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Date of Birth</label>
                      <input
                        type="date"
                        className="form-control form-control-custom"
                        name="dateOfBirth"
                        value={editFormData.dateOfBirth || ''}
                        onChange={handleEditChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Gender</label>
                      <select
                        className="form-control form-control-custom"
                        name="gender"
                        value={editFormData.gender || ''}
                        onChange={handleEditChange}
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Blood Group</label>
                      <select
                        className="form-control form-control-custom"
                        name="bloodGroup"
                        value={editFormData.bloodGroup || ''}
                        onChange={handleEditChange}
                      >
                        <option value="">Select blood group</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Address</label>
                      <textarea
                        className="form-control form-control-custom"
                        name="address"
                        rows="3"
                        value={editFormData.address || ''}
                        onChange={handleEditChange}
                      ></textarea>
                    </div>
                  </div>
                </div>
              )}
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

      {/* Upload Medical Record Modal */}
      {showUploadModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Upload Medical Record</h5>
                <button type="button" className="btn-close" onClick={() => setShowUploadModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">File *</label>
                    <input
                      type="file"
                      className="form-control form-control-custom"
                      onChange={handleFileChange}
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Record Type *</label>
                    <select
                      className="form-control form-control-custom"
                      name="type"
                      value={uploadFormData.type}
                      onChange={handleUploadChange}
                      required
                    >
                      <option value="Lab Report">Lab Report</option>
                      <option value="X-Ray">X-Ray</option>
                      <option value="MRI">MRI</option>
                      <option value="CT Scan">CT Scan</option>
                      <option value="Prescription">Prescription</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Date *</label>
                    <input
                      type="date"
                      className="form-control form-control-custom"
                      name="date"
                      value={uploadFormData.date}
                      onChange={handleUploadChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className="form-control form-control-custom"
                      name="status"
                      value={uploadFormData.status}
                      onChange={handleUploadChange}
                    >
                      <option value="normal">Normal</option>
                      <option value="abnormal">Abnormal</option>
                      <option value="pending">Pending Review</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowUploadModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleUploadSubmit}>
                  <i className="bi bi-upload me-2"></i>Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Medicine Reminder Modal */}
      {showMedicineModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{editingMedicine ? 'Edit' : 'Add'} Medicine Reminder</h5>
                <button type="button" className="btn-close" onClick={() => setShowMedicineModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Medicine Name *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="name"
                      value={medicineFormData.name}
                      onChange={handleMedicineChange}
                      placeholder="e.g., Paracetamol"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Dosage *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="dosage"
                      value={medicineFormData.dosage}
                      onChange={handleMedicineChange}
                      placeholder="e.g., 500mg"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Frequency *</label>
                    <select
                      className="form-control form-control-custom"
                      name="frequency"
                      value={medicineFormData.frequency}
                      onChange={handleMedicineChange}
                      required
                    >
                      <option value="Daily">Daily</option>
                      <option value="Twice Daily">Twice Daily</option>
                      <option value="Three Times Daily">Three Times Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="As Needed">As Needed</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Time of Day *</label>
                    <div className="d-flex flex-wrap gap-2">
                      {['Morning', 'Afternoon', 'Evening', 'Night'].map(timeOfDay => (
                        <button
                          key={timeOfDay}
                          type="button"
                          className={`btn btn-sm ${medicineFormData.time.includes(timeOfDay) ? 'btn-primary-custom' : 'btn-outline-secondary'}`}
                          onClick={() => handleTimeToggle(timeOfDay)}
                        >
                          {timeOfDay}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Duration *</label>
                    <select
                      className="form-control form-control-custom"
                      name="duration"
                      value={medicineFormData.duration}
                      onChange={handleMedicineChange}
                      required
                    >
                      <option value="3 days">3 days</option>
                      <option value="7 days">7 days</option>
                      <option value="14 days">14 days</option>
                      <option value="30 days">30 days</option>
                      <option value="60 days">60 days</option>
                      <option value="90 days">90 days</option>
                      <option value="Ongoing">Ongoing</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowMedicineModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSaveMedicine}>
                  <i className="bi bi-check-lg me-2"></i>{editingMedicine ? 'Update' : 'Add'} Medicine
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`sidebar-overlay ${sidebarOpen ? 'd-block' : 'd-none'} d-lg-none`} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} onClick={() => setSidebarOpen(false)}></div>
    </div>
  );
};

export default PatientDashboard;
