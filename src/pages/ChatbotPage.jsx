import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import '../styles/global.css';

const ChatbotPage = ({ theme, toggleTheme, language, setLanguage }) => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              AI Health Assistant
            </span>
            <h2 className="section-title">Meet MediBot</h2>
            <p className="section-subtitle">Your 24/7 AI-powered health assistant</p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card card-custom p-5 text-center">
                <div className="bg-primary bg-opacity-10 rounded-4 p-4 d-inline-block mb-4">
                  <i className="bi bi-robot text-primary" style={{ fontSize: '80px' }}></i>
                </div>
                <h3 className="fw-bold mb-3">MediBot - Your Smart Health Assistant</h3>
                <p className="text-muted mb-4">
                  Get instant answers to your health questions with our intelligent AI chatbot. 
                  Available 24/7 to provide general health information and guidance.
                </p>
                
                <div className="row g-4 mb-4">
                  <div className="col-md-4">
                    <div className="bg-light rounded-3 p-3">
                      <i className="bi bi-clock text-primary fs-3 mb-2"></i>
                      <h6 className="fw-bold">24/7 Available</h6>
                      <small className="text-muted">Always here to help</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="bg-light rounded-3 p-3">
                      <i className="bi bi-lightning text-primary fs-3 mb-2"></i>
                      <h6 className="fw-bold">Instant Response</h6>
                      <small className="text-muted">Quick answers</small>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="bg-light rounded-3 p-3">
                      <i className="bi bi-shield-check text-primary fs-3 mb-2"></i>
                      <h6 className="fw-bold">Reliable Info</h6>
                      <small className="text-muted">Trusted guidance</small>
                    </div>
                  </div>
                </div>

                <div className="alert alert-info">
                  <i className="bi bi-info-circle me-2"></i>
                  <strong>Important:</strong> This chatbot provides educational information only and is not a substitute for professional medical advice. 
                  For emergencies, please call 112.
                </div>

                <p className="text-muted">Click the chatbot button in the bottom right corner to start chatting with MediBot!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default ChatbotPage;
