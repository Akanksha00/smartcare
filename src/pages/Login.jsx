import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';
import '../styles/animations.css';

const Login = ({ theme, toggleTheme, language, setLanguage }) => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('patient');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const t = translations[language] || translations.en;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    setErrors({ ...errors, [name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Store user type in localStorage
      localStorage.setItem('userType', userType);
      localStorage.setItem('isLoggedIn', 'true');
      
      // Navigate based on user type
      if (userType === 'patient') {
        navigate('/patient-dashboard');
      } else if (userType === 'doctor') {
        navigate('/doctor-dashboard');
      } else if (userType === 'admin') {
        navigate('/admin-dashboard');
      }
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 d-flex align-items-center justify-content-center py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div className="card card-custom p-4 scale-in">
                <div className="text-center mb-4">
                  <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                    <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle" style={{ width: '50px', height: '50px' }}>
                      <i className="bi bi-heart-pulse text-white fs-4"></i>
                    </div>
                    <span className="fw-bold fs-3 gradient-text">SmartCare</span>
                  </div>
                  <h4 className="fw-bold mb-2">{t.welcomeBack}</h4>
                  <p className="text-muted">{t.signInToContinue}</p>
                </div>

                <div className="d-flex gap-2 mb-4">
                  <button
                    className={`btn flex-1 rounded-pill ${userType === 'patient' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setUserType('patient')}
                  >
                    <i className="bi bi-person me-2"></i>{t.patient}
                  </button>
                  <button
                    className={`btn flex-1 rounded-pill ${userType === 'doctor' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setUserType('doctor')}
                  >
                    <i className="bi bi-heart-pulse me-2"></i>{t.doctor}
                  </button>
                  <button
                    className={`btn flex-1 rounded-pill ${userType === 'admin' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setUserType('admin')}
                  >
                    <i className="bi bi-shield-lock me-2"></i>{t.admin}
                  </button>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">{t.emailAddress}</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-end-0">
                        <i className="bi bi-envelope text-muted"></i>
                      </span>
                      <input
                        type="email"
                        className={`form-control form-control-custom border-start-0 ${errors.email ? 'is-invalid' : ''}`}
                        name="email"
                        placeholder={t.emailAddress}
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                    {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">{t.password}</label>
                    <div className="input-group">
                      <span className="input-group-text bg-transparent border-end-0">
                        <i className="bi bi-lock text-muted"></i>
                      </span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className={`form-control form-control-custom border-start-0 ${errors.password ? 'is-invalid' : ''}`}
                        name="password"
                        placeholder={t.password}
                        value={formData.password}
                        onChange={handleChange}
                      />
                      <button
                        type="button"
                        className="input-group-text bg-transparent border-start-0"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`}></i>
                      </button>
                    </div>
                    {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="rememberMe"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleChange}
                      />
                      <label className="form-check-label small" htmlFor="rememberMe">
                        {t.rememberMe}
                      </label>
                    </div>
                    <Link to="/forgot-password" className="small text-decoration-none">
                      {t.forgotPassword}
                    </Link>
                  </div>

                  <button type="submit" className="btn btn-primary-custom w-100 mb-3">
                    {t.signIn}
                  </button>

                  <div className="text-center mb-4">
                    <span className="text-muted small">Or continue with</span>
                  </div>

                  <div className="d-flex gap-2 mb-4">
                    <button type="button" className="btn btn-outline-secondary flex-1">
                      <i className="bi bi-google me-2"></i>Google
                    </button>
                    <button type="button" className="btn btn-outline-secondary flex-1">
                      <i className="bi bi-facebook me-2"></i>Facebook
                    </button>
                  </div>

                  <div className="text-center">
                    <span className="text-muted">{t.dontHaveAccount} </span>
                    <Link to="/register" className="fw-bold text-decoration-none">
                      {t.signUp}
                    </Link>
                  </div>
                </form>

                <div className="mt-4 p-3 bg-info bg-opacity-10 rounded-3">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    Demo: Use any email and password (min 6 characters) to login
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;
