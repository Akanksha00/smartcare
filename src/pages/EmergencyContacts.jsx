import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const EmergencyContacts = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;
  const [contacts, setContacts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newContact, setNewContact] = useState({
    name: '',
    relationship: '',
    phone: '',
    email: '',
    address: ''
  });

  const emergencyServices = [
    { name: 'Emergency Services', number: '911', icon: 'bi-telephone-fill', color: 'danger', description: 'For immediate medical, fire, or police emergencies' },
    { name: 'Poison Control', number: '1-800-222-1222', icon: 'bi-exclamation-triangle-fill', color: 'warning', description: '24/7 poison emergency hotline' },
    { name: 'Suicide Prevention', number: '988', icon: 'bi-heart-pulse-fill', color: 'primary', description: 'Mental health crisis and suicide prevention' },
    { name: 'Non-Emergency Medical', number: '1-800-555-1234', icon: 'bi-hospital-fill', color: 'info', description: 'Non-emergency medical advice and information' }
  ];

  useEffect(() => {
    const savedContacts = JSON.parse(localStorage.getItem('emergencyContacts') || '[]');
    if (savedContacts.length === 0) {
      const sampleContacts = [
        { id: 1, name: 'John Doe', relationship: 'Spouse', phone: '+1 (555) 111-2222', email: 'john@example.com', address: '123 Home Street' },
        { id: 2, name: 'Jane Smith', relationship: 'Parent', phone: '+1 (555) 333-4444', email: 'jane@example.com', address: '456 Family Lane' }
      ];
      setContacts(sampleContacts);
      localStorage.setItem('emergencyContacts', JSON.stringify(sampleContacts));
    } else {
      setContacts(savedContacts);
    }
  }, []);

  const handleInputChange = (e) => {
    setNewContact({ ...newContact, [e.target.name]: e.target.value });
  };

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      const contact = {
        id: Date.now(),
        ...newContact
      };
      const updatedContacts = [...contacts, contact];
      setContacts(updatedContacts);
      localStorage.setItem('emergencyContacts', JSON.stringify(updatedContacts));
      setNewContact({
        name: '',
        relationship: '',
        phone: '',
        email: '',
        address: ''
      });
      setShowForm(false);
    }
  };

  const handleDeleteContact = (id) => {
    const updatedContacts = contacts.filter(c => c.id !== id);
    setContacts(updatedContacts);
    localStorage.setItem('emergencyContacts', JSON.stringify(updatedContacts));
  };

  const handleCall = (number) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-danger bg-opacity-10 text-danger rounded-pill px-4 py-2 mb-3">
              {t.emergencyContacts}
            </span>
            <h2 className="section-title">Emergency Contacts</h2>
            <p className="section-subtitle">Quick access to emergency medical services</p>
          </div>

          <div className="dashboard-card mb-4">
            <div className="card-header-custom bg-danger bg-opacity-10">
              <h5 className="card-title-custom mb-0 text-danger">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                Emergency Services
              </h5>
            </div>

            <div className="row g-4 mt-2">
              {emergencyServices.map((service, index) => (
                <div key={index} className="col-md-6 col-lg-3">
                  <div className="card card-custom p-4 text-center border-2 border-danger border-opacity-25">
                    <div className={`bg-${service.color} bg-opacity-10 rounded-circle p-4 d-inline-block mb-3`}>
                      <i className={`bi ${service.icon} text-${service.color} fs-2`}></i>
                    </div>
                    <h6 className="fw-bold mb-2">{service.name}</h6>
                    <p className="display-6 fw-bold text-danger mb-2">{service.number}</p>
                    <p className="text-muted small mb-3">{service.description}</p>
                    <button 
                      className="btn btn-danger w-100"
                      onClick={() => handleCall(service.number)}
                    >
                      <i className="bi bi-telephone-fill me-2"></i>Call Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-card mb-4">
            <div className="card-header-custom d-flex justify-content-between align-items-center">
              <h5 className="card-title-custom mb-0">
                <i className="bi bi-people-fill me-2"></i>
                Personal Emergency Contacts
              </h5>
              <button className="btn btn-primary-custom btn-sm" onClick={() => setShowForm(!showForm)}>
                <i className={`bi ${showForm ? 'bi-x-lg' : 'bi-plus-lg'} me-2`}></i>
                {showForm ? 'Cancel' : 'Add Contact'}
              </button>
            </div>

            {showForm && (
              <div className="mt-4 p-4 bg-light rounded-3">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Contact Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="name"
                      value={newContact.name}
                      onChange={handleInputChange}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Relationship</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="relationship"
                      value={newContact.relationship}
                      onChange={handleInputChange}
                      placeholder="e.g., Spouse, Parent, Friend"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control form-control-custom"
                      name="phone"
                      value={newContact.phone}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Email (Optional)</label>
                    <input
                      type="email"
                      className="form-control form-control-custom"
                      name="email"
                      value={newContact.email}
                      onChange={handleInputChange}
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Address (Optional)</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="address"
                      value={newContact.address}
                      onChange={handleInputChange}
                      placeholder="Enter address"
                    />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary-custom" onClick={handleAddContact}>
                      <i className="bi bi-check-lg me-2"></i>Save Contact
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4">
              {contacts.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-person-plus fs-1 text-muted mb-3"></i>
                  <p className="text-muted">No emergency contacts added yet. Click "Add Contact" to get started.</p>
                </div>
              ) : (
                <div className="row g-3">
                  {contacts.map((contact) => (
                    <div key={contact.id} className="col-md-6 col-lg-4">
                      <div className="card card-custom p-4">
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div className="bg-primary bg-opacity-10 rounded-circle p-3 d-inline-block">
                            <i className="bi bi-person-fill text-primary fs-3"></i>
                          </div>
                          <button 
                            className="btn btn-link text-muted p-0"
                            onClick={() => handleDeleteContact(contact.id)}
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        </div>
                        <h6 className="fw-bold mb-1">{contact.name}</h6>
                        <p className="text-muted small mb-2">{contact.relationship}</p>
                        <p className="mb-2">
                          <i className="bi bi-telephone-fill text-success me-2"></i>
                          {contact.phone}
                        </p>
                        {contact.email && (
                          <p className="mb-2 small text-muted">
                            <i className="bi bi-envelope me-2"></i>
                            {contact.email}
                          </p>
                        )}
                        {contact.address && (
                          <p className="mb-3 small text-muted">
                            <i className="bi bi-geo-alt me-2"></i>
                            {contact.address}
                          </p>
                        )}
                        <button 
                          className="btn btn-outline-primary w-100"
                          onClick={() => handleCall(contact.phone)}
                        >
                          <i className="bi bi-telephone-fill me-2"></i>Call
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="card card-custom p-4 border-danger border-opacity-25">
                <h5 className="fw-bold mb-3 text-danger">
                  <i className="bi bi-exclamation-circle me-2"></i>
                  When to Call Emergency Services
                </h5>
                <ul className="mb-0">
                  <li className="mb-2"><i className="bi bi-check-circle text-danger me-2"></i>Chest pain or pressure</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-danger me-2"></i>Difficulty breathing</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-danger me-2"></i>Severe bleeding</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-danger me-2"></i>Loss of consciousness</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-danger me-2"></i>Sudden severe pain</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-danger me-2"></i>Signs of stroke (face drooping, arm weakness, speech difficulty)</li>
                  <li><i className="bi bi-check-circle text-danger me-2"></i>Severe allergic reactions</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card card-custom p-4">
                <h5 className="fw-bold mb-3">
                  <i className="bi bi-info-circle text-primary me-2"></i>
                  Tips for Emergency Preparedness
                </h5>
                <ul className="mb-0">
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Keep emergency numbers saved in your phone</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Inform your emergency contacts about your medical conditions</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Keep a list of current medications accessible</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Know the location of nearest hospitals</li>
                  <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Have a first aid kit at home and in your car</li>
                  <li><i className="bi bi-check-circle text-success me-2"></i>Keep important medical documents in one place</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default EmergencyContacts;
