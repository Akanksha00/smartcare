import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { translations } from '../data/translations';
import '../styles/global.css';
import '../styles/animations.css';

const Register = ({ theme, toggleTheme, language, setLanguage }) => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('patient');
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    address: '',
    agreeTerms: false
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.firstName) newErrors.firstName = `${t.firstName} is required`;
    if (!formData.lastName) newErrors.lastName = `${t.lastName} is required`;
    if (!formData.email) {
      newErrors.email = `${t.emailAddress} is required`;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone) newErrors.phone = `${t.phoneNumber} is required`;
    if (!formData.password) {
      newErrors.password = `${t.password} is required`;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.dateOfBirth) newErrors.dateOfBirth = `${t.dateOfBirth} is required`;
    if (!formData.gender) newErrors.gender = `${t.gender} is required`;
    if (!formData.bloodGroup) newErrors.bloodGroup = `${t.bloodGroup} is required`;
    if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep2()) {
      // Store user data in localStorage (demo)
      localStorage.setItem('userType', userType);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userData', JSON.stringify(formData));
      localStorage.setItem('userName', `${formData.firstName} ${formData.lastName}`);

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
            <div className="col-lg-6">
              <div className="card card-custom p-4 scale-in">
                <div className="text-center mb-4">
                  <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                    <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle" style={{ width: '50px', height: '50px' }}>
                      <i className="bi bi-heart-pulse text-white fs-4"></i>
                    </div>
                    <span className="fw-bold fs-3 gradient-text">SmartCare</span>
                  </div>
                  <h4 className="fw-bold mb-2">{t.createAccount}</h4>
                  <p className="text-muted">{t.joinSmartCare}</p>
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

                {/* Progress Steps */}
                <div className="d-flex justify-content-center mb-4">
                  <div className="d-flex align-items-center">
                    <div className={`rounded-circle d-flex align-items-center justify-content-center ${step >= 1 ? 'bg-primary text-white' : 'bg-secondary text-white'}`} style={{ width: '35px', height: '35px' }}>
                      1
                    </div>
                    <div className={`mx-2 ${step >= 2 ? 'bg-primary' : 'bg-secondary'}`} style={{ width: '50px', height: '3px' }}></div>
                    <div className={`rounded-circle d-flex align-items-center justify-content-center ${step >= 2 ? 'bg-primary text-white' : 'bg-secondary text-white'}`} style={{ width: '35px', height: '35px' }}>
                      2
                    </div>
                  </div>
                </div>

                <form onSubmit={step === 1 ? (e) => { e.preventDefault(); handleNext(); } : handleSubmit}>
                  {step === 1 ? (
                    <>
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label fw-semibold">{t.firstName}</label>
                          <input
                            type="text"
                            className={`form-control form-control-custom ${errors.firstName ? 'is-invalid' : ''}`}
                            name="firstName"
                            placeholder={t.firstNamePlaceholder}
                            value={formData.firstName}
                            onChange={handleChange}
                          />
                          {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label fw-semibold">{t.lastName}</label>
                          <input
                            type="text"
                            className={`form-control form-control-custom ${errors.lastName ? 'is-invalid' : ''}`}
                            name="lastName"
                            placeholder={t.lastNamePlaceholder}
                            value={formData.lastName}
                            onChange={handleChange}
                          />
                          {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.emailAddress}</label>
                        <input
                          type="email"
                          className={`form-control form-control-custom ${errors.email ? 'is-invalid' : ''}`}
                          name="email"
                          placeholder={t.emailPlaceholder}
                          value={formData.email}
                          onChange={handleChange}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.phoneNumber}</label>
                        <input
                          type="tel"
                          className={`form-control form-control-custom ${errors.phone ? 'is-invalid' : ''}`}
                          name="phone"
                          placeholder={t.phonePlaceholder}
                          value={formData.phone}
                          onChange={handleChange}
                        />
                        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.password}</label>
                        <div className="input-group">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            className={`form-control form-control-custom ${errors.password ? 'is-invalid' : ''}`}
                            name="password"
                            placeholder={t.passwordPlaceholder}
                            value={formData.password}
                            onChange={handleChange}
                          />
                          <button
                            type="button"
                            className="input-group-text bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`}></i>
                          </button>
                        </div>
                        {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.confirmPassword}</label>
                        <div className="input-group">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            className={`form-control form-control-custom ${errors.confirmPassword ? 'is-invalid' : ''}`}
                            name="confirmPassword"
                            placeholder={t.confirmPasswordPlaceholder}
                            value={formData.confirmPassword}
                            onChange={handleChange}
                          />
                          <button
                            type="button"
                            className="input-group-text bg-transparent"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            <i className={`bi ${showConfirmPassword ? 'bi-eye-slash' : 'bi-eye'} text-muted`}></i>
                          </button>
                        </div>
                        {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                      </div>

                      <button type="submit" className="btn btn-primary-custom w-100">
                        {t.next} <i className="bi bi-arrow-right ms-2"></i>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.dateOfBirth}</label>
                        <input
                          type="date"
                          className={`form-control form-control-custom ${errors.dateOfBirth ? 'is-invalid' : ''}`}
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                        />
                        {errors.dateOfBirth && <div className="invalid-feedback">{errors.dateOfBirth}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.gender}</label>
                        <select
                          className={`form-control form-control-custom ${errors.gender ? 'is-invalid' : ''}`}
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                        >
                          <option value="">{t.selectGender}</option>
                          <option value="male">{t.male}</option>
                          <option value="female">{t.female}</option>
                          <option value="other">{t.other}</option>
                        </select>
                        {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.bloodGroup}</label>
                        <select
                          className={`form-control form-control-custom ${errors.bloodGroup ? 'is-invalid' : ''}`}
                          name="bloodGroup"
                          value={formData.bloodGroup}
                          onChange={handleChange}
                        >
                          <option value="">{t.selectBloodGroup}</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                        {errors.bloodGroup && <div className="invalid-feedback">{errors.bloodGroup}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">{t.address}</label>
                        <textarea
                          className="form-control form-control-custom"
                          name="address"
                          rows="2"
                          placeholder={t.addressPlaceholder}
                          value={formData.address}
                          onChange={handleChange}
                        ></textarea>
                      </div>

                      <div className="mb-4">
                        <div className="form-check">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="agreeTerms"
                            name="agreeTerms"
                            checked={formData.agreeTerms}
                            onChange={handleChange}
                          />
                          <label className="form-check-label small" htmlFor="agreeTerms">
                            {t.agreeTermsFull}
                          </label>
                        </div>
                        {errors.agreeTerms && <div className="invalid-feedback d-block">{errors.agreeTerms}</div>}
                      </div>

                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-outline-secondary flex-1 rounded-pill"
                          onClick={() => setStep(1)}
                        >
                          <i className="bi bi-arrow-left me-2"></i>{t.back}
                        </button>
                        <button type="submit" className="btn btn-primary-custom flex-1">
                          {t.createAccount}
                        </button>
                      </div>
                    </>
                  )}
                </form>

                <div className="text-center mt-4">
                  <span className="text-muted">{t.alreadyHaveAccount} </span>
                  <Link to="/login" className="fw-bold text-decoration-none">
                    {t.signUp}
                  </Link>
                </div>

                <div className="mt-4 p-3 bg-info bg-opacity-10 rounded-3">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    {t.demoRegister}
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

export default Register;
