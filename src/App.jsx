import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Doctors from './pages/Doctors';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import BookAppointment from './pages/BookAppointment';
import BMICalculator from './pages/BMICalculator';
import ChatbotPage from './pages/ChatbotPage';
import MedicineReminder from './pages/MedicineReminder';
import Prescriptions from './pages/Prescriptions';
import MedicalRecords from './pages/MedicalRecords';
import HealthBlog from './pages/HealthBlog';
import HospitalFinder from './pages/HospitalFinder';
import EmergencyContacts from './pages/EmergencyContacts';
import Placeholder from './pages/Placeholder';
import './styles/global.css';
import './styles/animations.css';
import './styles/dashboard.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/about" element={<About theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/services" element={<Services theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/doctors" element={<Doctors theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/contact" element={<Contact theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/login" element={<Login theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/register" element={<Register theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/patient-dashboard" element={<PatientDashboard theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/admin-dashboard" element={<AdminDashboard theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/book-appointment/:doctorId" element={<BookAppointment theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/bmi-calculator" element={<BMICalculator theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/chatbot" element={<ChatbotPage theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/health-tracker" element={<Placeholder title="Health Tracker" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/medicine-reminder" element={<MedicineReminder theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/prescriptions" element={<Prescriptions theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/medical-records" element={<MedicalRecords theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/blog" element={<HealthBlog theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/hospitals" element={<HospitalFinder theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/emergency" element={<EmergencyContacts theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />

        {/* Placeholder routes */}
        <Route path="/appointments" element={<Placeholder title="Appointments" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/faq" element={<Placeholder title="FAQ" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/privacy" element={<Placeholder title="Privacy Policy" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/terms" element={<Placeholder title="Terms of Service" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/help" element={<Placeholder title="Help Center" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />
        <Route path="/forgot-password" element={<Placeholder title="Forgot Password" theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={handleLanguageChange} />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
