import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { appointmentsData } from '../data/appointments';
import '../styles/global.css';
import '../styles/dashboard.css';

const DoctorDashboard = ({ theme, toggleTheme, language, setLanguage }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [profile, setProfile] = useState({
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@smartcare.com',
    phone: '+91 98765 43210',
    specialization: 'Cardiologist',
    qualifications: 'MBBS, MD, FACC',
    experience: 15,
    hospital: 'City Heart Institute',
    about: 'Renowned cardiologist with over 15 years of experience in treating heart conditions.'
  });
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    qualifications: '',
    experience: '',
    hospital: '',
    about: ''
  });

  // Modal states
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [showPatientModal, setShowPatientModal] = useState(false);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Form states
  const [appointmentForm, setAppointmentForm] = useState({
    patientName: '',
    date: '',
    time: '',
    type: 'Consultation',
    status: 'pending',
    notes: ''
  });
  const [patientForm, setPatientForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    bloodGroup: '',
    address: '',
    medicalHistory: ''
  });
  const [prescriptionForm, setPrescriptionForm] = useState({
    patientName: '',
    diagnosis: '',
    medicines: [{ name: '', dosage: '', frequency: '', duration: '' }],
    notes: ''
  });

  useEffect(() => {
    if (!localStorage.getItem('isLoggedIn')) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    // Load data from localStorage
    const savedAppointments = JSON.parse(localStorage.getItem('doctorAppointments') || '[]');
    const savedPatients = JSON.parse(localStorage.getItem('doctorPatients') || '[]');
    const savedPrescriptions = JSON.parse(localStorage.getItem('doctorPrescriptions') || '[]');
    const savedProfile = JSON.parse(localStorage.getItem('doctorProfile') || 'null');

    if (savedAppointments.length > 0) setAppointments(savedAppointments);
    else {
      setAppointments(appointmentsData.slice(0, 10));
      localStorage.setItem('doctorAppointments', JSON.stringify(appointmentsData.slice(0, 10)));
    }

    if (savedPatients.length > 0) setPatients(savedPatients);
    else {
      const samplePatients = [
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+91 98765 1111', age: 35, gender: 'Male', bloodGroup: 'O+', address: 'Mumbai', medicalHistory: 'Hypertension' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+91 98765 2222', age: 28, gender: 'Female', bloodGroup: 'A+', address: 'Delhi', medicalHistory: 'None' },
        { id: 3, name: 'Rahul Kumar', email: 'rahul@example.com', phone: '+91 98765 3333', age: 42, gender: 'Male', bloodGroup: 'B+', address: 'Bangalore', medicalHistory: 'Diabetes Type 2' }
      ];
      setPatients(samplePatients);
      localStorage.setItem('doctorPatients', JSON.stringify(samplePatients));
    }

    if (savedPrescriptions.length > 0) setPrescriptions(savedPrescriptions);
    else {
      const samplePrescriptions = [
        { id: 1, patientName: 'John Doe', diagnosis: 'Hypertension', medicines: [{ name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '30 days' }], notes: 'Follow up in 30 days', date: '2024-01-15' },
        { id: 2, patientName: 'Jane Smith', diagnosis: 'Viral Infection', medicines: [{ name: 'Paracetamol', dosage: '500mg', frequency: 'Three times daily', duration: '5 days' }], notes: 'Complete full course', date: '2024-01-10' }
      ];
      setPrescriptions(samplePrescriptions);
      localStorage.setItem('doctorPrescriptions', JSON.stringify(samplePrescriptions));
    }

    if (savedProfile) setProfile(savedProfile);
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  // Appointment handlers
  const handleAddAppointment = () => {
    setEditingItem(null);
    setAppointmentForm({
      patientName: '',
      date: '',
      time: '',
      type: 'Consultation',
      status: 'pending',
      notes: ''
    });
    setShowAppointmentModal(true);
  };

  const handleEditAppointment = (appointment) => {
    setEditingItem(appointment);
    setAppointmentForm(appointment);
    setShowAppointmentModal(true);
  };

  const handleSaveAppointment = () => {
    const appointmentToSave = {
      ...appointmentForm,
      id: editingItem ? editingItem.id : Date.now()
    };

    let updatedAppointments;
    if (editingItem) {
      updatedAppointments = appointments.map(a => a.id === editingItem.id ? appointmentToSave : a);
    } else {
      updatedAppointments = [...appointments, appointmentToSave];
    }

    setAppointments(updatedAppointments);
    localStorage.setItem('doctorAppointments', JSON.stringify(updatedAppointments));
    setShowAppointmentModal(false);
  };

  const handleDeleteAppointment = (id) => {
    const updatedAppointments = appointments.filter(a => a.id !== id);
    setAppointments(updatedAppointments);
    localStorage.setItem('doctorAppointments', JSON.stringify(updatedAppointments));
  };

  // Patient handlers
  const handleAddPatient = () => {
    setEditingItem(null);
    setPatientForm({
      name: '',
      email: '',
      phone: '',
      age: '',
      gender: '',
      bloodGroup: '',
      address: '',
      medicalHistory: ''
    });
    setShowPatientModal(true);
  };

  const handleEditPatient = (patient) => {
    setEditingItem(patient);
    setPatientForm(patient);
    setShowPatientModal(true);
  };

  const handleSavePatient = () => {
    const patientToSave = {
      ...patientForm,
      id: editingItem ? editingItem.id : Date.now(),
      age: parseInt(patientForm.age)
    };

    let updatedPatients;
    if (editingItem) {
      updatedPatients = patients.map(p => p.id === editingItem.id ? patientToSave : p);
    } else {
      updatedPatients = [...patients, patientToSave];
    }

    setPatients(updatedPatients);
    localStorage.setItem('doctorPatients', JSON.stringify(updatedPatients));
    setShowPatientModal(false);
  };

  const handleDeletePatient = (id) => {
    const updatedPatients = patients.filter(p => p.id !== id);
    setPatients(updatedPatients);
    localStorage.setItem('doctorPatients', JSON.stringify(updatedPatients));
  };

  // Prescription handlers
  const handleAddPrescription = () => {
    setEditingItem(null);
    setPrescriptionForm({
      patientName: '',
      diagnosis: '',
      medicines: [{ name: '', dosage: '', frequency: '', duration: '' }],
      notes: ''
    });
    setShowPrescriptionModal(true);
  };

  const handleEditPrescription = (prescription) => {
    setEditingItem(prescription);
    setPrescriptionForm(prescription);
    setShowPrescriptionModal(true);
  };

  const handleSavePrescription = () => {
    const prescriptionToSave = {
      ...prescriptionForm,
      id: editingItem ? editingItem.id : Date.now(),
      date: editingItem ? editingItem.date : new Date().toISOString().split('T')[0]
    };

    let updatedPrescriptions;
    if (editingItem) {
      updatedPrescriptions = prescriptions.map(p => p.id === editingItem.id ? prescriptionToSave : p);
    } else {
      updatedPrescriptions = [...prescriptions, prescriptionToSave];
    }

    setPrescriptions(updatedPrescriptions);
    localStorage.setItem('doctorPrescriptions', JSON.stringify(updatedPrescriptions));
    setShowPrescriptionModal(false);
  };

  const handleDeletePrescription = (id) => {
    const updatedPrescriptions = prescriptions.filter(p => p.id !== id);
    setPrescriptions(updatedPrescriptions);
    localStorage.setItem('doctorPrescriptions', JSON.stringify(updatedPrescriptions));
  };

  const handleAddMedicine = () => {
    setPrescriptionForm({
      ...prescriptionForm,
      medicines: [...prescriptionForm.medicines, { name: '', dosage: '', frequency: '', duration: '' }]
    });
  };

  const handleRemoveMedicine = (index) => {
    const updatedMedicines = prescriptionForm.medicines.filter((_, i) => i !== index);
    setPrescriptionForm({ ...prescriptionForm, medicines: updatedMedicines });
  };

  const handleMedicineChange = (index, field, value) => {
    const updatedMedicines = prescriptionForm.medicines.map((med, i) => 
      i === index ? { ...med, [field]: value } : med
    );
    setPrescriptionForm({ ...prescriptionForm, medicines: updatedMedicines });
  };

  // Profile handlers
  const handleEditProfile = () => {
    setEditingItem(profile);
    setProfileForm(profile);
    setShowProfileModal(true);
  };

  const handleSaveProfile = () => {
    setProfile(profileForm);
    localStorage.setItem('doctorProfile', JSON.stringify(profileForm));
    setShowProfileModal(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <>
            <div className="dashboard-stats-grid">
              <div className="stat-card">
                <div className="stat-icon blue">
                  <i className="bi bi-calendar-check"></i>
                </div>
                <div className="stat-value">{appointments.length}</div>
                <div className="stat-label">Total Appointments</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon green">
                  <i className="bi bi-people"></i>
                </div>
                <div className="stat-value">{patients.length}</div>
                <div className="stat-label">Total Patients</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon orange">
                  <i className="bi bi-prescription2"></i>
                </div>
                <div className="stat-value">{prescriptions.length}</div>
                <div className="stat-label">Prescriptions</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon purple">
                  <i className="bi bi-star"></i>
                </div>
                <div className="stat-value">4.8</div>
                <div className="stat-label">Average Rating</div>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-lg-6">
                <div className="dashboard-card">
                  <div className="card-header-custom">
                    <h5 className="card-title-custom">Recent Appointments</h5>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-custom mb-0">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.slice(0, 5).map(appointment => (
                          <tr key={appointment.id}>
                            <td>{appointment.patientName}</td>
                            <td>{new Date(appointment.date).toLocaleDateString()}</td>
                            <td>
                              <span className={`badge bg-${appointment.status === 'confirmed' ? 'success' : appointment.status === 'pending' ? 'warning' : 'danger'}`}>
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
              <div className="col-lg-6">
                <div className="dashboard-card">
                  <div className="card-header-custom">
                    <h5 className="card-title-custom">Recent Patients</h5>
                  </div>
                  <div className="table-responsive">
                    <table className="table table-custom mb-0">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Phone</th>
                          <th>Blood Group</th>
                        </tr>
                      </thead>
                      <tbody>
                        {patients.slice(0, 5).map(patient => (
                          <tr key={patient.id}>
                            <td>{patient.name}</td>
                            <td>{patient.phone}</td>
                            <td>{patient.bloodGroup}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </>
        );

      case 'appointments':
        return (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Appointments</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={handleAddAppointment}>
                <i className="bi bi-plus-lg me-2"></i>Add Appointment
              </button>
            </div>
            <div className="table-responsive">
              <table className="table table-custom mb-0">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(appointment => (
                    <tr key={appointment.id}>
                      <td>{appointment.patientName}</td>
                      <td>{new Date(appointment.date).toLocaleDateString()}</td>
                      <td>{appointment.time}</td>
                      <td>{appointment.type}</td>
                      <td>
                        <span className={`badge bg-${appointment.status === 'confirmed' ? 'success' : appointment.status === 'pending' ? 'warning' : 'danger'}`}>
                          {appointment.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-sm btn-link text-primary me-2" onClick={() => handleEditAppointment(appointment)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-danger" onClick={() => handleDeleteAppointment(appointment.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'patients':
        return (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Patients</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={handleAddPatient}>
                <i className="bi bi-plus-lg me-2"></i>Add Patient
              </button>
            </div>
            <div className="table-responsive">
              <table className="table table-custom mb-0">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Blood Group</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patients.map(patient => (
                    <tr key={patient.id}>
                      <td>{patient.name}</td>
                      <td>{patient.email}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.age}</td>
                      <td>{patient.gender}</td>
                      <td>{patient.bloodGroup}</td>
                      <td>
                        <button className="btn btn-sm btn-link text-primary me-2" onClick={() => handleEditPatient(patient)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-danger" onClick={() => handleDeletePatient(patient.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'prescriptions':
        return (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Prescriptions</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={handleAddPrescription}>
                <i className="bi bi-plus-lg me-2"></i>Add Prescription
              </button>
            </div>
            <div className="table-responsive">
              <table className="table table-custom mb-0">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Diagnosis</th>
                    <th>Date</th>
                    <th>Medicines</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {prescriptions.map(prescription => (
                    <tr key={prescription.id}>
                      <td>{prescription.patientName}</td>
                      <td>{prescription.diagnosis}</td>
                      <td>{new Date(prescription.date).toLocaleDateString()}</td>
                      <td>{prescription.medicines.map(m => m.name).join(', ')}</td>
                      <td>
                        <button className="btn btn-sm btn-link text-primary me-2" onClick={() => handleEditPrescription(prescription)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-link text-danger" onClick={() => handleDeletePrescription(prescription.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="dashboard-card">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Profile</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={handleEditProfile}>
                <i className="bi bi-pencil me-2"></i>Edit Profile
              </button>
            </div>
            <div className="row">
              <div className="col-md-4 text-center mb-4">
                <div className="bg-primary bg-opacity-10 rounded-circle p-4 d-inline-block mb-3">
                  <i className="bi bi-person text-primary fs-1"></i>
                </div>
                <h5 className="fw-bold">{profile.name}</h5>
                <p className="text-muted">{profile.specialization}</p>
              </div>
              <div className="col-md-8">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="text-muted small">Email</label>
                    <p className="fw-semibold">{profile.email}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="text-muted small">Phone</label>
                    <p className="fw-semibold">{profile.phone}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="text-muted small">Qualifications</label>
                    <p className="fw-semibold">{profile.qualifications}</p>
                  </div>
                  <div className="col-md-6">
                    <label className="text-muted small">Experience</label>
                    <p className="fw-semibold">{profile.experience} years</p>
                  </div>
                  <div className="col-md-12">
                    <label className="text-muted small">Hospital</label>
                    <p className="fw-semibold">{profile.hospital}</p>
                  </div>
                  <div className="col-12">
                    <label className="text-muted small">About</label>
                    <p className="fw-semibold">{profile.about}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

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
          <a className={`sidebar-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => handleTabClick('dashboard')}>
            <i className="bi bi-grid fs-5"></i>
            <span>Dashboard</span>
          </a>
          <a className={`sidebar-link ${activeTab === 'appointments' ? 'active' : ''}`} onClick={() => handleTabClick('appointments')}>
            <i className="bi bi-calendar-check fs-5"></i>
            <span>Appointments</span>
          </a>
          <a className={`sidebar-link ${activeTab === 'patients' ? 'active' : ''}`} onClick={() => handleTabClick('patients')}>
            <i className="bi bi-people fs-5"></i>
            <span>Patients</span>
          </a>
          <a className={`sidebar-link ${activeTab === 'prescriptions' ? 'active' : ''}`} onClick={() => handleTabClick('prescriptions')}>
            <i className="bi bi-prescription2 fs-5"></i>
            <span>Prescriptions</span>
          </a>
          <a className={`sidebar-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => handleTabClick('profile')}>
            <i className="bi bi-person fs-5"></i>
            <span>Profile</span>
          </a>
        </nav>

        <div className="p-4" style={{ marginTop: '50px' }}>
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
        <div className="dashboard-content">
          <div className="dashboard-header">
            <div className="dashboard-welcome">
              <h5 className="fw-bold mb-0">Doctor Dashboard</h5>
              <small className="text-muted">Manage your practice</small>
            </div>
          </div>

          {renderContent()}
        </div>
      </div>

      {/* Appointment Modal */}
      {showAppointmentModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{editingItem ? 'Edit' : 'Add'} Appointment</h5>
                <button type="button" className="btn-close" onClick={() => setShowAppointmentModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Patient Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={appointmentForm.patientName}
                      onChange={(e) => setAppointmentForm({ ...appointmentForm, patientName: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Date</label>
                    <input
                      type="date"
                      className="form-control form-control-custom"
                      value={appointmentForm.date}
                      onChange={(e) => setAppointmentForm({ ...appointmentForm, date: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Time</label>
                    <input
                      type="time"
                      className="form-control form-control-custom"
                      value={appointmentForm.time}
                      onChange={(e) => setAppointmentForm({ ...appointmentForm, time: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Type</label>
                    <select
                      className="form-control form-control-custom"
                      value={appointmentForm.type}
                      onChange={(e) => setAppointmentForm({ ...appointmentForm, type: e.target.value })}
                    >
                      <option value="Consultation">Consultation</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Emergency">Emergency</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Status</label>
                    <select
                      className="form-control form-control-custom"
                      value={appointmentForm.status}
                      onChange={(e) => setAppointmentForm({ ...appointmentForm, status: e.target.value })}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Notes</label>
                    <textarea
                      className="form-control form-control-custom"
                      value={appointmentForm.notes}
                      onChange={(e) => setAppointmentForm({ ...appointmentForm, notes: e.target.value })}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowAppointmentModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSaveAppointment}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Patient Modal */}
      {showPatientModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{editingItem ? 'Edit' : 'Add'} Patient</h5>
                <button type="button" className="btn-close" onClick={() => setShowPatientModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={patientForm.name}
                      onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      value={patientForm.email}
                      onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone</label>
                    <input
                      type="tel"
                      className="form-control form-control-custom"
                      value={patientForm.phone}
                      onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Age</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={patientForm.age}
                      onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Gender</label>
                    <select
                      className="form-control form-control-custom"
                      value={patientForm.gender}
                      onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Blood Group</label>
                    <select
                      className="form-control form-control-custom"
                      value={patientForm.bloodGroup}
                      onChange={(e) => setPatientForm({ ...patientForm, bloodGroup: e.target.value })}
                    >
                      <option value="">Select</option>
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
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={patientForm.address}
                      onChange={(e) => setPatientForm({ ...patientForm, address: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Medical History</label>
                    <textarea
                      className="form-control form-control-custom"
                      value={patientForm.medicalHistory}
                      onChange={(e) => setPatientForm({ ...patientForm, medicalHistory: e.target.value })}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowPatientModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSavePatient}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Prescription Modal */}
      {showPrescriptionModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{editingItem ? 'Edit' : 'Add'} Prescription</h5>
                <button type="button" className="btn-close" onClick={() => setShowPrescriptionModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Patient Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={prescriptionForm.patientName}
                      onChange={(e) => setPrescriptionForm({ ...prescriptionForm, patientName: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Diagnosis</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={prescriptionForm.diagnosis}
                      onChange={(e) => setPrescriptionForm({ ...prescriptionForm, diagnosis: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Medicines</label>
                    {prescriptionForm.medicines.map((med, index) => (
                      <div key={index} className="card bg-light p-3 mb-2">
                        <div className="row g-2">
                          <div className="col-md-3">
                            <input
                              type="text"
                              className="form-control form-control-custom"
                              placeholder="Medicine Name"
                              value={med.name}
                              onChange={(e) => handleMedicineChange(index, 'name', e.target.value)}
                            />
                          </div>
                          <div className="col-md-2">
                            <input
                              type="text"
                              className="form-control form-control-custom"
                              placeholder="Dosage"
                              value={med.dosage}
                              onChange={(e) => handleMedicineChange(index, 'dosage', e.target.value)}
                            />
                          </div>
                          <div className="col-md-3">
                            <input
                              type="text"
                              className="form-control form-control-custom"
                              placeholder="Frequency"
                              value={med.frequency}
                              onChange={(e) => handleMedicineChange(index, 'frequency', e.target.value)}
                            />
                          </div>
                          <div className="col-md-2">
                            <input
                              type="text"
                              className="form-control form-control-custom"
                              placeholder="Duration"
                              value={med.duration}
                              onChange={(e) => handleMedicineChange(index, 'duration', e.target.value)}
                            />
                          </div>
                          <div className="col-md-2">
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => handleRemoveMedicine(index)}
                              disabled={prescriptionForm.medicines.length === 1}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    <button className="btn btn-outline-primary btn-sm mt-2" onClick={handleAddMedicine}>
                      <i className="bi bi-plus-lg me-2"></i>Add Medicine
                    </button>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Notes</label>
                    <textarea
                      className="form-control form-control-custom"
                      value={prescriptionForm.notes}
                      onChange={(e) => setPrescriptionForm({ ...prescriptionForm, notes: e.target.value })}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowPrescriptionModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSavePrescription}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Edit Profile</h5>
                <button type="button" className="btn-close" onClick={() => setShowProfileModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone</label>
                    <input
                      type="tel"
                      className="form-control form-control-custom"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Specialization</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={profile.specialization}
                      onChange={(e) => setProfile({ ...profile, specialization: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Qualifications</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={profile.qualifications}
                      onChange={(e) => setProfile({ ...profile, qualifications: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Experience (years)</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={profile.experience}
                      onChange={(e) => setProfile({ ...profile, experience: parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Hospital</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      value={profile.hospital}
                      onChange={(e) => setProfile({ ...profile, hospital: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">About</label>
                    <textarea
                      className="form-control form-control-custom"
                      value={profile.about}
                      onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                      rows="3"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowProfileModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSaveProfile}>Save</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
