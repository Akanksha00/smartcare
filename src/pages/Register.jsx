import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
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
    
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.password) {
      newErrors.password = 'Password is required';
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
    
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.bloodGroup) newErrors.bloodGroup = 'Blood group is required';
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
                  <h4 className="fw-bold mb-2">Create Account</h4>
                  <p className="text-muted">Join SmartCare for better healthcare</p>
                </div>

                <div className="d-flex gap-2 mb-4">
                  <button
                    className={`btn flex-1 rounded-pill ${userType === 'patient' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setUserType('patient')}
                  >
                    <i className="bi bi-person me-2"></i>Patient
                  </button>
                  <button
                    className={`btn flex-1 rounded-pill ${userType === 'doctor' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setUserType('doctor')}
                  >
                    <i className="bi bi-heart-pulse me-2"></i>Doctor
                  </button>
                  <button
                    className={`btn flex-1 rounded-pill ${userType === 'admin' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setUserType('admin')}
                  >
                    <i className="bi bi-shield-lock me-2"></i>Admin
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
                          <label className="form-label fw-semibold">First Name</label>
                          <input
                            type="text"
                            className={`form-control form-control-custom ${errors.firstName ? 'is-invalid' : ''}`}
                            name="firstName"
                            placeholder="John"
                            value={formData.firstName}
                            onChange={handleChange}
                          />
                          {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label fw-semibold">Last Name</label>
                          <input
                            type="text"
                            className={`form-control form-control-custom ${errors.lastName ? 'is-invalid' : ''}`}
                            name="lastName"
                            placeholder="Doe"
                            value={formData.lastName}
                            onChange={handleChange}
                          />
                          {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">Email Address</label>
                        <input
                          type="email"
                          className={`form-control form-control-custom ${errors.email ? 'is-invalid' : ''}`}
                          name="email"
                          placeholder="john.doe@example.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">Phone Number</label>
                        <input
                          type="tel"
                          className={`form-control form-control-custom ${errors.phone ? 'is-invalid' : ''}`}
                          name="phone"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <div className="input-group">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            className={`form-control form-control-custom ${errors.password ? 'is-invalid' : ''}`}
                            name="password"
                            placeholder="Create password"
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
                        <label className="form-label fw-semibold">Confirm Password</label>
                        <div className="input-group">
                          <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            className={`form-control form-control-custom ${errors.confirmPassword ? 'is-invalid' : ''}`}
                            name="confirmPassword"
                            placeholder="Confirm password"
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
                        Next <i className="bi bi-arrow-right ms-2"></i>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="mb-3">
                        <label className="form-label fw-semibold">Date of Birth</label>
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
                        <label className="form-label fw-semibold">Gender</label>
                        <select
                          className={`form-control form-control-custom ${errors.gender ? 'is-invalid' : ''}`}
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                        >
                          <option value="">Select gender</option>
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-semibold">Blood Group</label>
                        <select
                          className={`form-control form-control-custom ${errors.bloodGroup ? 'is-invalid' : ''}`}
                          name="bloodGroup"
                          value={formData.bloodGroup}
                          onChange={handleChange}
                        >
                          <option value="">Select blood group</option>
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
                        <label className="form-label fw-semibold">Address</label>
                        <textarea
                          className="form-control form-control-custom"
                          name="address"
                          rows="2"
                          placeholder="Enter your address"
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
                            I agree to the <Link to="/terms" className="text-decoration-none">Terms of Service</Link> and <Link to="/privacy" className="text-decoration-none">Privacy Policy</Link>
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
                          <i className="bi bi-arrow-left me-2"></i>Back
                        </button>
                        <button type="submit" className="btn btn-primary-custom flex-1">
                          Create Account
                        </button>
                      </div>
                    </>
                  )}
                </form>

                <div className="text-center mt-4">
                  <span className="text-muted">Already have an account? </span>
                  <Link to="/login" className="fw-bold text-decoration-none">
                    Sign In
                  </Link>
                </div>

                <div className="mt-4 p-3 bg-info bg-opacity-10 rounded-3">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    Demo: Fill in the form to create an account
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
