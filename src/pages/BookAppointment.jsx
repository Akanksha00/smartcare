import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AppointmentForm from '../components/AppointmentForm';
import { doctorsData } from '../data/doctors';
import { appointmentsData } from '../data/appointments';
import '../styles/global.css';

const BookAppointment = ({ theme, toggleTheme, language, setLanguage }) => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const doctor = doctorsData.find(d => d.id === parseInt(doctorId));
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setUserName(storedUserName);
    }
  }, []);

  const handleAppointmentSubmit = (data) => {
    // Get existing appointments from localStorage
    const existingAppointments = JSON.parse(localStorage.getItem('appointments') || JSON.stringify(appointmentsData));
    const appointments = JSON.parse(existingAppointments);

    // Get selected doctor details
    const selectedDoctor = doctorsData.find(d => d.id === parseInt(data.doctorId));
    
    // Create new appointment
    const newAppointment = {
      id: appointments.length + 1,
      doctorId: parseInt(data.doctorId),
      doctorName: selectedDoctor.name,
      doctorSpecialization: selectedDoctor.specialization,
      doctorImage: selectedDoctor.image,
      patientName: userName || 'Patient',
      date: data.date,
      time: data.time,
      reason: data.reason,
      status: 'pending',
      type: data.type === 'in-person' ? 'In-person' : data.type === 'video' ? 'Video' : 'Phone'
    };

    // Add to appointments list
    appointments.push(newAppointment);

    // Save to localStorage
    localStorage.setItem('appointments', JSON.stringify(appointments));

    // Show success message and redirect
    alert('Appointment booked successfully! You will receive a confirmation shortly.');
    navigate('/patient-dashboard');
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
