import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AppointmentForm from '../components/AppointmentForm';
import { doctorsData } from '../data/doctors';
import '../styles/global.css';

const BookAppointment = ({ theme, toggleTheme, language, setLanguage }) => {
  const { doctorId } = useParams();
  const doctor = doctorsData.find(d => d.id === parseInt(doctorId));

  const handleAppointmentSubmit = (data) => {
    alert('Appointment booked successfully! You will receive a confirmation shortly.');
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <AppointmentForm doctorId={doctorId} onSubmit={handleAppointmentSubmit} />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BookAppointment;
