import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/global.css';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle" style={{ width: '45px', height: '45px' }}>
                <i className="bi bi-heart-pulse text-white fs-4"></i>
              </div>
              <span className="fw-bold fs-4">SmartCare</span>
            </div>
            <p className="text-white-50 mb-4">
              SmartCare is an AI-powered healthcare management system designed to make healthcare accessible, convenient, and personalized for everyone.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-5 hover-glow">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-white fs-5 hover-glow">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="#" className="text-white fs-5 hover-glow">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-white fs-5 hover-glow">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="text-white fs-5 hover-glow">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
              </li>
              <li className="mb-3">
                <Link to="/about" className="text-white-50 text-decoration-none">About Us</Link>
              </li>
              <li className="mb-3">
                <Link to="/services" className="text-white-50 text-decoration-none">Services</Link>
              </li>
              <li className="mb-3">
                <Link to="/doctors" className="text-white-50 text-decoration-none">Find Doctors</Link>
              </li>
              <li className="mb-3">
                <Link to="/contact" className="text-white-50 text-decoration-none">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Services</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <Link to="/appointments" className="text-white-50 text-decoration-none">Appointments</Link>
              </li>
              <li className="mb-3">
                <Link to="/medical-records" className="text-white-50 text-decoration-none">Medical Records</Link>
              </li>
              <li className="mb-3">
                <Link to="/prescriptions" className="text-white-50 text-decoration-none">Prescriptions</Link>
              </li>
              <li className="mb-3">
                <Link to="/health-tracker" className="text-white-50 text-decoration-none">Health Tracker</Link>
              </li>
              <li className="mb-3">
                <Link to="/medicine-reminder" className="text-white-50 text-decoration-none">Medicine Reminder</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Support</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <Link to="/faq" className="text-white-50 text-decoration-none">FAQs</Link>
              </li>
              <li className="mb-3">
                <Link to="/blog" className="text-white-50 text-decoration-none">Health Blog</Link>
              </li>
              <li className="mb-3">
                <Link to="/privacy" className="text-white-50 text-decoration-none">Privacy Policy</Link>
              </li>
              <li className="mb-3">
                <Link to="/terms" className="text-white-50 text-decoration-none">Terms of Service</Link>
              </li>
              <li className="mb-3">
                <Link to="/help" className="text-white-50 text-decoration-none">Help Center</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Contact Info</h5>
            <ul className="list-unstyled">
              <li className="mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-geo-alt text-info"></i>
                <span className="text-white-50">Mumbai, India</span>
              </li>
              <li className="mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-telephone text-info"></i>
                <span className="text-white-50">+91 98765 43210</span>
              </li>
              <li className="mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-envelope text-info"></i>
                <span className="text-white-50">info@smartcare.com</span>
              </li>
              <li className="mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-clock text-info"></i>
                <span className="text-white-50">24/7 Support</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary" />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-white-50 mb-0">
              © 2024 SmartCare. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <p className="text-white-50 mb-0">
              Made with <i className="bi bi-heart-fill text-danger"></i> for better healthcare
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
