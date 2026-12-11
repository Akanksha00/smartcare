import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';

const MedicineReminder = ({ theme, toggleTheme, language, setLanguage }) => {
  const t = translations[language] || translations.en;
  const [reminders, setReminders] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    medicineName: '',
    dosage: '',
    frequency: 'daily',
    time: '',
    notes: ''
  });

  useEffect(() => {
    const savedReminders = JSON.parse(localStorage.getItem('medicineReminders') || '[]');
    setReminders(savedReminders);
  }, []);

  const handleInputChange = (e) => {
    setNewReminder({ ...newReminder, [e.target.name]: e.target.value });
  };

  const handleAddReminder = () => {
    if (newReminder.medicineName && newReminder.time) {
      const reminder = {
        id: Date.now(),
        ...newReminder,
        createdAt: new Date().toISOString()
      };
      const updatedReminders = [...reminders, reminder];
      setReminders(updatedReminders);
      localStorage.setItem('medicineReminders', JSON.stringify(updatedReminders));
      setNewReminder({
        medicineName: '',
        dosage: '',
        frequency: 'daily',
        time: '',
        notes: ''
      });
      setShowForm(false);
    }
  };

  const handleDeleteReminder = (id) => {
    const updatedReminders = reminders.filter(r => r.id !== id);
    setReminders(updatedReminders);
    localStorage.setItem('medicineReminders', JSON.stringify(updatedReminders));
  };

  const handleToggleTaken = (id) => {
    const updatedReminders = reminders.map(r => 
      r.id === id ? { ...r, taken: !r.taken } : r
    );
    setReminders(updatedReminders);
    localStorage.setItem('medicineReminders', JSON.stringify(updatedReminders));
  };

  const getFrequencyLabel = (freq) => {
    const labels = {
      daily: 'Daily',
      twice: 'Twice Daily',
      thrice: 'Thrice Daily',
      weekly: 'Weekly',
      asNeeded: 'As Needed'
    };
    return labels[freq] || freq;
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              {t.medicineReminders}
            </span>
            <h2 className="section-title">Medicine Reminders</h2>
            <p className="section-subtitle">Never miss your medication schedule</p>
          </div>

          <div className="dashboard-card mb-4">
            <div className="card-header-custom d-flex justify-content-between align-items-center">
              <h5 className="card-title-custom mb-0">Your Reminders</h5>
              <button className="btn btn-primary-custom btn-sm" onClick={() => setShowForm(!showForm)}>
                <i className={`bi ${showForm ? 'bi-x-lg' : 'bi-plus-lg'} me-2`}></i>
                {showForm ? 'Cancel' : 'Add Reminder'}
              </button>
            </div>

            {showForm && (
              <div className="mt-4 p-4 bg-light rounded-3">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Medicine Name</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="medicineName"
                      value={newReminder.medicineName}
                      onChange={handleInputChange}
                      placeholder="Enter medicine name"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Dosage</label>
                    <input
                      type="text"
                      className="form-control form-control-custom"
                      name="dosage"
                      value={newReminder.dosage}
                      onChange={handleInputChange}
                      placeholder="e.g., 500mg, 1 tablet"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Frequency</label>
                    <select
                      className="form-control form-control-custom"
                      name="frequency"
                      value={newReminder.frequency}
                      onChange={handleInputChange}
                    >
                      <option value="daily">Daily</option>
                      <option value="twice">Twice Daily</option>
                      <option value="thrice">Thrice Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="asNeeded">As Needed</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Time</label>
                    <input
                      type="time"
                      className="form-control form-control-custom"
                      name="time"
                      value={newReminder.time}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Notes (Optional)</label>
                    <textarea
                      className="form-control form-control-custom"
                      name="notes"
                      value={newReminder.notes}
                      onChange={handleInputChange}
                      placeholder="Any additional notes..."
                      rows="2"
                    />
                  </div>
                  <div className="col-12">
                    <button className="btn btn-primary-custom" onClick={handleAddReminder}>
                      <i className="bi bi-check-lg me-2"></i>Save Reminder
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4">
              {reminders.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-capsule fs-1 text-muted mb-3"></i>
                  <p className="text-muted">No reminders added yet. Click "Add Reminder" to get started.</p>
                </div>
              ) : (
                <div className="row g-3">
                  {reminders.map((reminder) => (
                    <div key={reminder.id} className="col-md-6 col-lg-4">
                      <div className={`card card-custom p-4 ${reminder.taken ? 'border-success' : ''}`}>
                        <div className="d-flex justify-content-between align-items-start mb-3">
                          <div className="bg-primary bg-opacity-10 rounded-3 p-2 d-inline-block">
                            <i className="bi bi-capsule text-primary fs-4"></i>
                          </div>
                          <div className="dropdown">
                            <button className="btn btn-link text-muted p-0" data-bs-toggle="dropdown">
                              <i className="bi bi-three-dots-vertical"></i>
                            </button>
                            <ul className="dropdown-menu">
                              <li>
                                <button className="dropdown-item" onClick={() => handleDeleteReminder(reminder.id)}>
                                  <i className="bi bi-trash me-2"></i>Delete
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <h6 className="fw-bold mb-1">{reminder.medicineName}</h6>
                        <p className="text-muted small mb-2">{reminder.dosage}</p>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <span className="badge bg-info bg-opacity-10 text-info">
                            <i className="bi bi-clock me-1"></i>{reminder.time}
                          </span>
                          <span className="badge bg-secondary bg-opacity-10 text-secondary">
                            {getFrequencyLabel(reminder.frequency)}
                          </span>
                        </div>
                        {reminder.notes && (
                          <p className="text-muted small mb-3"><i className="bi bi-card-text me-1"></i>{reminder.notes}</p>
                        )}
                        <button
                          className={`btn w-100 ${reminder.taken ? 'btn-success' : 'btn-outline-primary'}`}
                          onClick={() => handleToggleTaken(reminder.id)}
                        >
                          <i className={`bi ${reminder.taken ? 'bi-check-circle-fill' : 'bi-circle'} me-2`}></i>
                          {reminder.taken ? 'Taken' : 'Mark as Taken'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="card card-custom p-4">
            <h5 className="fw-bold mb-3"><i className="bi bi-lightbulb text-warning me-2"></i>Tips for Medicine Adherence</h5>
            <ul className="mb-0">
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Set reminders at the same time each day</li>
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Keep your medicines in a visible place</li>
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Use a pill organizer for weekly doses</li>
              <li className="mb-2"><i className="bi bi-check-circle text-success me-2"></i>Refill your prescriptions before they run out</li>
              <li><i className="bi bi-check-circle text-success me-2"></i>Set up notifications on your phone as backup</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MedicineReminder;
