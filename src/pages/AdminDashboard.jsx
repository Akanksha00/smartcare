import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { doctorsData, specializations } from '../data/doctors';
import { appointmentsData } from '../data/appointments';
import '../styles/global.css';
import '../styles/dashboard.css';

const AdminDashboard = ({ theme, toggleTheme, language, setLanguage }) => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [doctorToDelete, setDoctorToDelete] = useState(null);
  const [showAppointmentsModal, setShowAppointmentsModal] = useState(false);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  const [showUsersModal, setShowUsersModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [editingAppointment, setEditingAppointment] = useState(null);
  const [blogPosts, setBlogPosts] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [editingFaq, setEditingFaq] = useState(null);
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    qualifications: '',
    experience: '',
    fees: '',
    rating: '4.5',
    reviews: '0',
    availability: [],
    image: '',
    about: '',
    hospital: '',
    location: '',
    languages: []
  });

  const [blogFormData, setBlogFormData] = useState({
    title: '',
    category: '',
    content: '',
    author: '',
    image: '',
    published: false
  });

  const [faqFormData, setFaqFormData] = useState({
    question: '',
    answer: '',
    category: 'General'
  });

  const [userFormData, setUserFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'patient',
    status: 'active',
    date: ''
  });

  useEffect(() => {
    if (!localStorage.getItem('isLoggedIn')) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const savedDoctors = JSON.parse(localStorage.getItem('managedDoctors') || '[]');
    if (savedDoctors.length > 0) {
      setDoctors(savedDoctors);
    } else {
      setDoctors(doctorsData);
      localStorage.setItem('managedDoctors', JSON.stringify(doctorsData));
    }
  }, []);

  useEffect(() => {
    const savedAppointments = JSON.parse(localStorage.getItem('managedAppointments') || '[]');
    if (savedAppointments.length > 0) {
      setAppointments(savedAppointments);
    } else {
      setAppointments(appointmentsData);
      localStorage.setItem('managedAppointments', JSON.stringify(appointmentsData));
    }
  }, []);

  useEffect(() => {
    const savedBlogs = JSON.parse(localStorage.getItem('managedBlogs') || '[]');
    setBlogPosts(savedBlogs);
  }, []);

  useEffect(() => {
    const savedFaqs = JSON.parse(localStorage.getItem('managedFaqs') || '[]');
    setFaqs(savedFaqs);
  }, []);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem('managedUsers') || '[]');
    if (savedUsers.length > 0) {
      setUsers(savedUsers);
    } else {
      const defaultUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', role: 'patient', status: 'active', date: '2024-01-15' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+91 9876543211', role: 'patient', status: 'active', date: '2024-02-20' },
        { id: 3, name: 'Admin User', email: 'admin@smartcare.com', phone: '+91 9876543212', role: 'admin', status: 'active', date: '2024-01-01' },
        { id: 4, name: 'Dr. Sarah Johnson', email: 'sarah@smartcare.com', phone: '+91 9876543213', role: 'doctor', status: 'active', date: '2024-01-10' }
      ];
      setUsers(defaultUsers);
      localStorage.setItem('managedUsers', JSON.stringify(defaultUsers));
    }
  }, []);

  const handleShowModal = (doctor = null) => {
    if (doctor) {
      setEditingDoctor(doctor);
      setFormData({
        name: doctor.name,
        specialization: doctor.specialization,
        qualifications: doctor.qualifications,
        experience: doctor.experience,
        fees: doctor.fees,
        rating: doctor.rating,
        reviews: doctor.reviews,
        availability: doctor.availability || [],
        image: doctor.image,
        about: doctor.about,
        hospital: doctor.hospital,
        location: doctor.location,
        languages: doctor.languages || []
      });
    } else {
      setEditingDoctor(null);
      setFormData({
        name: '',
        specialization: '',
        qualifications: '',
        experience: '',
        fees: '',
        rating: '4.5',
        reviews: '0',
        availability: [],
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
        about: '',
        hospital: '',
        location: '',
        languages: []
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingDoctor(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAvailabilityToggle = (day) => {
    const newAvailability = formData.availability.includes(day)
      ? formData.availability.filter(d => d !== day)
      : [...formData.availability, day];
    setFormData({ ...formData, availability: newAvailability });
  };

  const handleLanguageToggle = (lang) => {
    const newLanguages = formData.languages.includes(lang)
      ? formData.languages.filter(l => l !== lang)
      : [...formData.languages, lang];
    setFormData({ ...formData, languages: newLanguages });
  };

  const handleSaveDoctor = () => {
    const doctorToSave = {
      ...formData,
      id: editingDoctor ? editingDoctor.id : Date.now(),
      experience: parseInt(formData.experience),
      fees: parseInt(formData.fees),
      rating: parseFloat(formData.rating),
      reviews: parseInt(formData.reviews)
    };

    let updatedDoctors;
    if (editingDoctor) {
      updatedDoctors = doctors.map(d => d.id === editingDoctor.id ? doctorToSave : d);
    } else {
      updatedDoctors = [...doctors, doctorToSave];
    }

    setDoctors(updatedDoctors);
    localStorage.setItem('managedDoctors', JSON.stringify(updatedDoctors));
    handleCloseModal();
  };

  const handleDeleteClick = (doctor) => {
    setDoctorToDelete(doctor);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    const updatedDoctors = doctors.filter(d => d.id !== doctorToDelete.id);
    setDoctors(updatedDoctors);
    localStorage.setItem('managedDoctors', JSON.stringify(updatedDoctors));
    setShowDeleteModal(false);
    setDoctorToDelete(null);
  };

  // Appointment handlers
  const handleUpdateAppointmentStatus = (appointmentId, newStatus) => {
    const updatedAppointments = appointments.map(app =>
      app.id === appointmentId ? { ...app, status: newStatus } : app
    );
    setAppointments(updatedAppointments);
    localStorage.setItem('managedAppointments', JSON.stringify(updatedAppointments));
  };

  const handleDeleteAppointment = (appointmentId) => {
    const updatedAppointments = appointments.filter(app => app.id !== appointmentId);
    setAppointments(updatedAppointments);
    localStorage.setItem('managedAppointments', JSON.stringify(updatedAppointments));
  };

  // Blog handlers
  const handleBlogInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBlogFormData({
      ...blogFormData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSaveBlog = () => {
    const blogToSave = {
      ...blogFormData,
      id: editingBlog ? editingBlog.id : Date.now(),
      date: editingBlog ? editingBlog.date : new Date().toISOString().split('T')[0]
    };

    let updatedBlogs;
    if (editingBlog) {
      updatedBlogs = blogPosts.map(b => b.id === editingBlog.id ? blogToSave : b);
    } else {
      updatedBlogs = [...blogPosts, blogToSave];
    }

    setBlogPosts(updatedBlogs);
    localStorage.setItem('managedBlogs', JSON.stringify(updatedBlogs));
    setShowBlogModal(false);
    setEditingBlog(null);
  };

  const handleEditBlog = (blog) => {
    setEditingBlog(blog);
    setBlogFormData(blog);
    setShowBlogModal(true);
  };

  const handleDeleteBlog = (blogId) => {
    const updatedBlogs = blogPosts.filter(b => b.id !== blogId);
    setBlogPosts(updatedBlogs);
    localStorage.setItem('managedBlogs', JSON.stringify(updatedBlogs));
  };

  // FAQ handlers
  const handleFaqInputChange = (e) => {
    const { name, value } = e.target;
    setFaqFormData({ ...faqFormData, [name]: value });
  };

  const handleSaveFaq = () => {
    const faqToSave = {
      ...faqFormData,
      id: editingFaq ? editingFaq.id : Date.now()
    };

    let updatedFaqs;
    if (editingFaq) {
      updatedFaqs = faqs.map(f => f.id === editingFaq.id ? faqToSave : f);
    } else {
      updatedFaqs = [...faqs, faqToSave];
    }

    setFaqs(updatedFaqs);
    localStorage.setItem('managedFaqs', JSON.stringify(updatedFaqs));
    setShowFAQModal(false);
    setEditingFaq(null);
  };

  const handleEditFaq = (faq) => {
    setEditingFaq(faq);
    setFaqFormData(faq);
    setShowFAQModal(true);
  };

  const handleDeleteFaq = (faqId) => {
    const updatedFaqs = faqs.filter(f => f.id !== faqId);
    setFaqs(updatedFaqs);
    localStorage.setItem('managedFaqs', JSON.stringify(updatedFaqs));
  };

  // User management handlers
  const handleUserInputChange = (e) => {
    const { name, value } = e.target;
    setUserFormData({ ...userFormData, [name]: value });
  };

  const handleShowUsersModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setUserFormData({
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        date: user.date
      });
    } else {
      setEditingUser(null);
      setUserFormData({
        name: '',
        email: '',
        phone: '',
        role: 'patient',
        status: 'active',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setShowUsersModal(true);
  };

  const handleSaveUser = () => {
    const userToSave = {
      ...userFormData,
      id: editingUser ? editingUser.id : Date.now()
    };

    let updatedUsers;
    if (editingUser) {
      updatedUsers = users.map(u => u.id === editingUser.id ? userToSave : u);
    } else {
      updatedUsers = [...users, userToSave];
    }

    setUsers(updatedUsers);
    localStorage.setItem('managedUsers', JSON.stringify(updatedUsers));
    setShowUsersModal(false);
    setEditingUser(null);
  };

  const handleDeleteUser = (userId) => {
    const updatedUsers = users.filter(u => u.id !== userId);
    setUsers(updatedUsers);
    localStorage.setItem('managedUsers', JSON.stringify(updatedUsers));
  };

  const handleToggleUserStatus = (userId) => {
    const updatedUsers = users.map(u =>
      u.id === userId ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('managedUsers', JSON.stringify(updatedUsers));
  };

  // Quick Actions handlers
  const handleManageAppointments = () => {
    setShowAppointmentsModal(true);
  };

  const handleAddBlogPost = () => {
    setEditingBlog(null);
    setBlogFormData({
      title: '',
      category: '',
      content: '',
      author: '',
      image: '',
      published: false
    });
    setShowBlogModal(true);
  };

  const handleUpdateChatbotFAQs = () => {
    setEditingFaq(null);
    setFaqFormData({
      question: '',
      answer: '',
      category: 'General'
    });
    setShowFAQModal(true);
  };

  const handleViewAnalytics = () => {
    setShowAnalyticsModal(true);
  };

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const languageOptions = ['English', 'Hindi', 'Marathi', 'Gujarati', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali'];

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
          <button
            className={`sidebar-link ${activeSection === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveSection('dashboard')}
          >
            <i className="bi bi-grid fs-5"></i>
            <span>Dashboard</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'users' ? 'active' : ''}`}
            onClick={() => { setActiveSection('users'); handleShowUsersModal(); }}
          >
            <i className="bi bi-people fs-5"></i>
            <span>Manage Users</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'doctors' ? 'active' : ''}`}
            onClick={() => {
              setActiveSection('doctors');
              document.getElementById('doctor-management')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <i className="bi bi-heart-pulse fs-5"></i>
            <span>Manage Doctors</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'appointments' ? 'active' : ''}`}
            onClick={() => { setActiveSection('appointments'); handleManageAppointments(); }}
          >
            <i className="bi bi-calendar-check fs-5"></i>
            <span>Appointments</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'blogs' ? 'active' : ''}`}
            onClick={() => {
              setActiveSection('blogs');
              document.getElementById('blog-management')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <i className="bi bi-journal-medical fs-5"></i>
            <span>Blog Management</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'faqs' ? 'active' : ''}`}
            onClick={() => { setActiveSection('faqs'); handleUpdateChatbotFAQs(); }}
          >
            <i className="bi bi-robot fs-5"></i>
            <span>Chatbot FAQs</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'analytics' ? 'active' : ''}`}
            onClick={() => { setActiveSection('analytics'); handleViewAnalytics(); }}
          >
            <i className="bi bi-bar-chart fs-5"></i>
            <span>Analytics</span>
          </button>
          <button
            className={`sidebar-link ${activeSection === 'settings' ? 'active' : ''}`}
            onClick={() => { setActiveSection('settings'); setShowSettingsModal(true); }}
          >
            <i className="bi bi-gear fs-5"></i>
            <span>Settings</span>
          </button>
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
              <div className="stat-value">{doctors.length}</div>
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

          <div className="dashboard-card mb-4">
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

          <div className="dashboard-card" id="doctor-management">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Doctor Management</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={() => handleShowModal()}>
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
                  {doctors.map(doctor => (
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
                        <button
                          className="btn btn-sm btn-link text-decoration-none text-primary"
                          onClick={() => handleShowModal(doctor)}
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-link text-decoration-none text-danger"
                          onClick={() => handleDeleteClick(doctor)}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="dashboard-card mt-4" id="blog-management">
            <div className="card-header-custom">
              <h5 className="card-title-custom">Blog Posts</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={handleAddBlogPost}>
                <i className="bi bi-plus-lg me-2"></i>Add Blog Post
              </button>
            </div>
            {blogPosts.length === 0 ? (
              <div className="p-4 text-center text-muted">
                <i className="bi bi-journal-plus fs-1 mb-2"></i>
                <p>No blog posts yet. Click "Add Blog Post" to create one.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-custom mb-0">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Author</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogPosts.map(blog => (
                      <tr key={blog.id}>
                        <td>{blog.title}</td>
                        <td><span className="badge badge-custom bg-info">{blog.category}</span></td>
                        <td>{blog.author}</td>
                        <td>{new Date(blog.date).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge badge-custom ${blog.published ? 'bg-success' : 'bg-secondary'}`}>
                            {blog.published ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-link text-decoration-none text-primary me-2"
                            onClick={() => handleEditBlog(blog)}
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-link text-decoration-none text-danger"
                            onClick={() => handleDeleteBlog(blog.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit Doctor Modal */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</h5>
                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Doctor Name *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Dr. John Doe"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Specialization *</label>
                    <select
                      className="form-control form-control-custom"
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Specialization</option>
                      {specializations.map(spec => (
                        <option key={spec} value={spec}>{spec}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Qualifications *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="qualifications"
                      value={formData.qualifications}
                      onChange={handleInputChange}
                      placeholder="MBBS, MD"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Experience (Years) *</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      placeholder="5"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Consultation Fees (₹) *</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      name="fees"
                      value={formData.fees}
                      onChange={handleInputChange}
                      placeholder="500"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Hospital/Clinic *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="hospital"
                      value={formData.hospital}
                      onChange={handleInputChange}
                      placeholder="City Hospital"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Location *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="Mumbai"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Rating</label>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      max="5"
                      className="form-control form-control-custom"
                      name="rating"
                      value={formData.rating}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">About</label>
                    <textarea
                      className="form-control form-control-custom"
                      name="about"
                      value={formData.about}
                      onChange={handleInputChange}
                      placeholder="Brief description about the doctor..."
                      rows="3"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Availability</label>
                    <div className="d-flex flex-wrap gap-2">
                      {days.map(day => (
                        <button
                          key={day}
                          type="button"
                          className={`btn btn-sm ${formData.availability.includes(day) ? 'btn-primary-custom' : 'btn-outline-secondary'}`}
                          onClick={() => handleAvailabilityToggle(day)}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Languages Spoken</label>
                    <div className="d-flex flex-wrap gap-2">
                      {languageOptions.map(lang => (
                        <button
                          key={lang}
                          type="button"
                          className={`btn btn-sm ${formData.languages.includes(lang) ? 'btn-primary-custom' : 'btn-outline-secondary'}`}
                          onClick={() => handleLanguageToggle(lang)}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Profile Image URL</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="image"
                      value={formData.image}
                      onChange={handleInputChange}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={handleCloseModal}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSaveDoctor}>
                  <i className="bi bi-check-lg me-2"></i>{editingDoctor ? 'Update' : 'Add'} Doctor
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={() => setShowDeleteModal(false)}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete <strong>{doctorToDelete?.name}</strong>?</p>
                <p className="text-muted small">This action cannot be undone.</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>Cancel</button>
                <button className="btn btn-danger" onClick={handleConfirmDelete}>
                  <i className="bi bi-trash me-2"></i>Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Appointments Management Modal */}
      {showAppointmentsModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Manage Appointments</h5>
                <button type="button" className="btn-close" onClick={() => setShowAppointmentsModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="table-responsive">
                  <table className="table table-custom mb-0">
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Doctor</th>
                        <th>Date & Time</th>
                        <th>Type</th>
                        <th>Reason</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appointments.map(appointment => (
                        <tr key={appointment.id}>
                          <td>{appointment.patientName}</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <img
                                src={appointment.doctorImage}
                                alt={appointment.doctorName}
                                className="rounded-circle"
                                style={{ width: '30px', height: '30px', objectFit: 'cover' }}
                              />
                              <div>
                                <div className="fw-semibold">{appointment.doctorName}</div>
                                <small className="text-muted">{appointment.doctorSpecialization}</small>
                              </div>
                            </div>
                          </td>
                          <td>
                            <div>{new Date(appointment.date).toLocaleDateString()}</div>
                            <small className="text-muted">{appointment.time}</small>
                          </td>
                          <td>{appointment.type}</td>
                          <td>{appointment.reason}</td>
                          <td>
                            <select
                              className="form-select form-select-sm"
                              value={appointment.status}
                              onChange={(e) => handleUpdateAppointmentStatus(appointment.id, e.target.value)}
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-link text-decoration-none text-danger"
                              onClick={() => handleDeleteAppointment(appointment.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowAppointmentsModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Management Modal */}
      {showUsersModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Manage Users</h5>
                <button type="button" className="btn-close" onClick={() => setShowUsersModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3 mb-4">
                  <div className="col-12">
                    <h6 className="fw-semibold">{editingUser ? 'Edit User' : 'Add New User'}</h6>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Name *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="name"
                      value={userFormData.name}
                      onChange={handleUserInputChange}
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Email *</label>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      name="email"
                      value={userFormData.email}
                      onChange={handleUserInputChange}
                      placeholder="email@example.com"
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Phone *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="phone"
                      value={userFormData.phone}
                      onChange={handleUserInputChange}
                      placeholder="+91 9876543210"
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Role *</label>
                    <select
                      className="form-control form-control-custom"
                      name="role"
                      value={userFormData.role}
                      onChange={handleUserInputChange}
                      required
                    >
                      <option value="patient">Patient</option>
                      <option value="doctor">Doctor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Status *</label>
                    <select
                      className="form-control form-control-custom"
                      name="status"
                      value={userFormData.status}
                      onChange={handleUserInputChange}
                      required
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary-custom btn-sm" onClick={handleSaveUser}>
                      <i className="bi bi-plus-lg me-2"></i>{editingUser ? 'Update' : 'Add'} User
                    </button>
                    {editingUser && (
                      <button className="btn btn-secondary btn-sm ms-2" onClick={() => {
                        setEditingUser(null);
                        setUserFormData({
                          name: '',
                          email: '',
                          phone: '',
                          role: 'patient',
                          status: 'active',
                          date: new Date().toISOString().split('T')[0]
                        });
                      }}>
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </div>
                <hr />
                <h6 className="fw-semibold mb-3">Existing Users</h6>
                <div className="table-responsive">
                  <table className="table table-custom mb-0">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Joined Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user.id}>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.phone}</td>
                          <td><span className={`badge badge-custom ${user.role === 'admin' ? 'bg-danger' : user.role === 'doctor' ? 'bg-primary' : 'bg-success'}`}>{user.role}</span></td>
                          <td>
                            <span className={`badge badge-custom ${user.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                              {user.status}
                            </span>
                          </td>
                          <td>{new Date(user.date).toLocaleDateString()}</td>
                          <td>
                            <button
                              className="btn btn-sm btn-link text-decoration-none text-primary me-2"
                              onClick={() => handleShowUsersModal(user)}
                            >
                              <i className="bi bi-pencil"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-link text-decoration-none text-warning me-2"
                              onClick={() => handleToggleUserStatus(user.id)}
                            >
                              <i className="bi bi-power"></i>
                            </button>
                            <button
                              className="btn btn-sm btn-link text-decoration-none text-danger"
                              onClick={() => handleDeleteUser(user.id)}
                            >
                              <i className="bi bi-trash"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowUsersModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blog Post Modal */}
      {showBlogModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">{editingBlog ? 'Edit Blog Post' : 'Add New Blog Post'}</h5>
                <button type="button" className="btn-close" onClick={() => setShowBlogModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Title *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="title"
                      value={blogFormData.title}
                      onChange={handleBlogInputChange}
                      placeholder="Enter blog title"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Category *</label>
                    <select
                      className="form-control form-control-custom"
                      name="category"
                      value={blogFormData.category}
                      onChange={handleBlogInputChange}
                      required
                    >
                      <option value="">Select Category</option>
                      <option value="Health Tips">Health Tips</option>
                      <option value="Medical News">Medical News</option>
                      <option value="Disease Prevention">Disease Prevention</option>
                      <option value="Mental Health">Mental Health</option>
                      <option value="Nutrition">Nutrition</option>
                      <option value="Fitness">Fitness</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Author *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="author"
                      value={blogFormData.author}
                      onChange={handleBlogInputChange}
                      placeholder="Author name"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Cover Image URL</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="image"
                      value={blogFormData.image}
                      onChange={handleBlogInputChange}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Content *</label>
                    <textarea
                      className="form-control form-control-custom"
                      name="content"
                      value={blogFormData.content}
                      onChange={handleBlogInputChange}
                      placeholder="Write your blog content here..."
                      rows="8"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="published"
                        name="published"
                        checked={blogFormData.published}
                        onChange={handleBlogInputChange}
                      />
                      <label className="form-check-label" htmlFor="published">Publish immediately</label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowBlogModal(false)}>Cancel</button>
                <button className="btn btn-primary-custom" onClick={handleSaveBlog}>
                  <i className="bi bi-check-lg me-2"></i>{editingBlog ? 'Update' : 'Publish'} Blog Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FAQ Management Modal */}
      {showFAQModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Manage Chatbot FAQs</h5>
                <button type="button" className="btn-close" onClick={() => setShowFAQModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3 mb-4">
                  <div className="col-12">
                    <h6 className="fw-semibold">{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</h6>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Category</label>
                    <select
                      className="form-control form-control-custom"
                      name="category"
                      value={faqFormData.category}
                      onChange={handleFaqInputChange}
                    >
                      <option value="General">General</option>
                      <option value="Appointments">Appointments</option>
                      <option value="Doctors">Doctors</option>
                      <option value="Payments">Payments</option>
                      <option value="Medical">Medical</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Question *</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="question"
                      value={faqFormData.question}
                      onChange={handleFaqInputChange}
                      placeholder="Enter the question"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Answer *</label>
                    <textarea
                      className="form-control form-control-custom"
                      name="answer"
                      value={faqFormData.answer}
                      onChange={handleFaqInputChange}
                      placeholder="Enter the answer"
                      rows="3"
                      required
                    />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary-custom btn-sm" onClick={handleSaveFaq}>
                      <i className="bi bi-plus-lg me-2"></i>{editingFaq ? 'Update' : 'Add'} FAQ
                    </button>
                    {editingFaq && (
                      <button className="btn btn-secondary btn-sm ms-2" onClick={() => {
                        setEditingFaq(null);
                        setFaqFormData({ question: '', answer: '', category: 'General' });
                      }}>
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </div>
                <hr />
                <h6 className="fw-semibold mb-3">Existing FAQs</h6>
                <div className="table-responsive">
                  <table className="table table-custom mb-0">
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Question</th>
                        <th>Answer</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {faqs.length === 0 ? (
                        <tr>
                          <td colSpan="4" className="text-center text-muted py-4">No FAQs added yet</td>
                        </tr>
                      ) : (
                        faqs.map(faq => (
                          <tr key={faq.id}>
                            <td><span className="badge badge-custom bg-primary">{faq.category}</span></td>
                            <td>{faq.question}</td>
                            <td>{faq.answer}</td>
                            <td>
                              <button
                                className="btn btn-sm btn-link text-decoration-none text-primary me-2"
                                onClick={() => handleEditFaq(faq)}
                              >
                                <i className="bi bi-pencil"></i>
                              </button>
                              <button
                                className="btn btn-sm btn-link text-decoration-none text-danger"
                                onClick={() => handleDeleteFaq(faq.id)}
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowFAQModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Modal */}
      {showAnalyticsModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Platform Analytics</h5>
                <button type="button" className="btn-close" onClick={() => setShowAnalyticsModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-4">
                  <div className="col-md-3">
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
                  </div>
                  <div className="col-md-3">
                    <div className="stat-card">
                      <div className="stat-icon green">
                        <i className="bi bi-heart-pulse"></i>
                      </div>
                      <div className="stat-value">{doctors.length}</div>
                      <div className="stat-label">Total Doctors</div>
                      <div className="stat-trend up">
                        <i className="bi bi-arrow-up-circle-fill"></i>
                        <span>+5%</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="stat-card">
                      <div className="stat-icon orange">
                        <i className="bi bi-calendar-check"></i>
                      </div>
                      <div className="stat-value">{appointments.length}</div>
                      <div className="stat-label">Total Appointments</div>
                      <div className="stat-trend up">
                        <i className="bi bi-arrow-up-circle-fill"></i>
                        <span>+18%</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="stat-card">
                      <div className="stat-icon purple">
                        <i className="bi bi-journal-text"></i>
                      </div>
                      <div className="stat-value">{blogPosts.length}</div>
                      <div className="stat-label">Blog Posts</div>
                      <div className="stat-trend up">
                        <i className="bi bi-arrow-up-circle-fill"></i>
                        <span>+8%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row g-4 mt-2">
                  <div className="col-md-6">
                    <div className="dashboard-card">
                      <div className="card-header-custom">
                        <h5 className="card-title-custom">Appointment Status</h5>
                      </div>
                      <div className="p-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Confirmed</span>
                          <span className="fw-semibold text-success">{appointments.filter(a => a.status === 'confirmed').length}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                          <span>Pending</span>
                          <span className="fw-semibold text-warning">{appointments.filter(a => a.status === 'pending').length}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                          <span>Completed</span>
                          <span className="fw-semibold text-info">{appointments.filter(a => a.status === 'completed').length}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span>Cancelled</span>
                          <span className="fw-semibold text-danger">{appointments.filter(a => a.status === 'cancelled').length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="dashboard-card">
                      <div className="card-header-custom">
                        <h5 className="card-title-custom">Content Summary</h5>
                      </div>
                      <div className="p-3">
                        <div className="d-flex justify-content-between mb-2">
                          <span>Published Blogs</span>
                          <span className="fw-semibold">{blogPosts.filter(b => b.published).length}</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                          <span>Draft Blogs</span>
                          <span className="fw-semibold">{blogPosts.filter(b => !b.published).length}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                          <span>FAQs</span>
                          <span className="fw-semibold">{faqs.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="dashboard-card mt-4">
                  <div className="card-header-custom">
                    <h5 className="card-title-custom">Recent Activity</h5>
                  </div>
                  <div className="p-3">
                    <ul className="list-group list-group-flush">
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <span>New doctor added</span>
                        <small className="text-muted">Today</small>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <span>Appointment confirmed with Dr. Sarah Johnson</span>
                        <small className="text-muted">2 hours ago</small>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <span>New blog post published</span>
                        <small className="text-muted">Yesterday</small>
                      </li>
                      <li className="list-group-item d-flex justify-content-between align-items-center">
                        <span>FAQ updated</span>
                        <small className="text-muted">2 days ago</small>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowAnalyticsModal(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-custom">
              <div className="modal-header">
                <h5 className="modal-title">Admin Settings</h5>
                <button type="button" className="btn-close" onClick={() => setShowSettingsModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <h6 className="fw-semibold mb-3">Platform Settings</h6>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Platform Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      defaultValue="SmartCare"
                      readOnly
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Admin Email</label>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      defaultValue="admin@smartcare.com"
                      readOnly
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Default Consultation Fee (₹)</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      defaultValue="500"
                    />
                  </div>
                  <div className="col-12 mt-4">
                    <h6 className="fw-semibold mb-3">Notification Settings</h6>
                  </div>
                  <div className="col-12">
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="emailNotif" defaultChecked />
                      <label className="form-check-label" htmlFor="emailNotif">Email Notifications</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="smsNotif" defaultChecked />
                      <label className="form-check-label" htmlFor="smsNotif">SMS Notifications</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" id="pushNotif" defaultChecked />
                      <label className="form-check-label" htmlFor="pushNotif">Push Notifications</label>
                    </div>
                  </div>
                  <div className="col-12 mt-4">
                    <h6 className="fw-semibold mb-3">Data Management</h6>
                  </div>
                  <div className="col-12">
                    <button className="btn btn-outline-danger w-100" onClick={() => {
                      if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
                        localStorage.clear();
                        window.location.reload();
                      }
                    }}>
                      <i className="bi bi-trash me-2"></i>Clear All Data
                    </button>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowSettingsModal(false)}>Close</button>
                <button className="btn btn-primary-custom">Save Settings</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
