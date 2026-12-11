import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Chatbot from '../components/Chatbot';
import DoctorCard from '../components/DoctorCard';
import { doctorsData, specializations } from '../data/doctors';
import { testimonials, faqs, healthTips, blogPosts } from '../data/healthData';
import '../styles/global.css';
import '../styles/animations.css';

const Home = ({ theme, toggleTheme, language, setLanguage }) => {
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [activeFaq, setActiveFaq] = useState(null);
  const [email, setEmail] = useState('');
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0, satisfaction: 0 });

  useEffect(() => {
    const animateStats = () => {
      const targets = { patients: 15000, doctors: 500, appointments: 50000, satisfaction: 98 };
      const duration = 2000;
      const steps = 60;
      const increment = targets.patients / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= targets.patients) {
          clearInterval(timer);
          setStats(targets);
        } else {
          setStats({
            patients: Math.floor(current),
            doctors: Math.floor(current * 0.033),
            appointments: Math.floor(current * 3.33),
            satisfaction: Math.floor(95 + (current / targets.patients) * 3)
          });
        }
      }, duration / steps);
    };

    setTimeout(animateStats, 500);
  }, []);

  const filteredDoctors = selectedSpecialization === 'All' 
    ? doctorsData.slice(0, 6)
    : doctorsData.filter(d => d.specialization === selectedSpecialization).slice(0, 6);

  const toggleFaq = (id) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing to our newsletter!');
    setEmail('');
  };

  return (
    <div className="min-vh-100">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center position-relative" style={{ paddingTop: '70px' }}>
        <div className="hero-pattern"></div>
        <div className="container position-relative z-1">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="slide-in-left">
                <h1 className="display-4 fw-bold mb-4">
                  Your Health, Our Priority.<br />
                  <span className="gradient-text">Smarter Care Starts Here.</span>
                </h1>
                <p className="lead text-muted mb-5">
                  Experience intelligent healthcare management with easy doctor appointments, 
                  digital medical records, health monitoring and expert assistance.
                </p>
                <div className="d-flex gap-3 flex-wrap">
                  <Link to="/doctors" className="btn btn-primary-custom btn-lg">
                    <i className="bi bi-calendar-check me-2"></i>
                    Book Appointment
                  </Link>
                  <Link to="/services" className="btn btn-secondary-custom btn-lg">
                    <i className="bi bi-grid me-2"></i>
                    Explore Services
                  </Link>
                </div>
                
                <div className="row g-4 mt-5">
                  <div className="col-6 col-md-3">
                    <div className="text-center">
                      <div className="display-6 fw-bold gradient-text count-up">{stats.patients.toLocaleString()}+</div>
                      <small className="text-muted">Happy Patients</small>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="text-center">
                      <div className="display-6 fw-bold gradient-text count-up">{stats.doctors}+</div>
                      <small className="text-muted">Expert Doctors</small>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="text-center">
                      <div className="display-6 fw-bold gradient-text count-up">{stats.appointments.toLocaleString()}+</div>
                      <small className="text-muted">Appointments</small>
                    </div>
                  </div>
                  <div className="col-6 col-md-3">
                    <div className="text-center">
                      <div className="display-6 fw-bold gradient-text count-up">{stats.satisfaction}%</div>
                      <small className="text-muted">Satisfaction</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="slide-in-right position-relative">
                <div className="position-relative">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=500&fit=crop"
                    alt="Healthcare"
                    className="img-fluid rounded-4 shadow-lg floating"
                    style={{ borderRadius: '30px' }}
                  />
                  <div className="position-absolute top-10 end-10 bg-white rounded-3 p-3 shadow-lg floating-delay" style={{ top: '10%', right: '-10%' }}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-success rounded-circle p-2">
                        <i className="bi bi-check-lg text-white"></i>
                      </div>
                      <div>
                        <small className="d-block fw-bold">Appointment Confirmed</small>
                        <small className="text-muted">Dr. Sarah Johnson</small>
                      </div>
                    </div>
                  </div>
                  <div className="position-absolute bottom-10 start-10 bg-white rounded-3 p-3 shadow-lg floating-delay-2" style={{ bottom: '10%', left: '-10%' }}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="bg-primary rounded-circle p-2">
                        <i className="bi bi-heart-pulse text-white"></i>
                      </div>
                      <div>
                        <small className="d-block fw-bold">Health Score</small>
                        <small className="text-muted">Excellent - 92%</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Our Services
            </span>
            <h2 className="section-title">Comprehensive Healthcare Solutions</h2>
            <p className="section-subtitle">We provide a wide range of healthcare services to meet all your needs</p>
          </div>

          <div className="row g-4">
            {[
              { icon: 'bi-calendar-check', title: 'Online Appointments', desc: 'Book appointments with top doctors online', color: 'blue' },
              { icon: 'bi-clipboard2-pulse', title: 'Digital Health Records', desc: 'Access your medical records anytime, anywhere', color: 'green' },
              { icon: 'bi-robot', title: 'AI Health Assistant', desc: '24/7 AI-powered health guidance', color: 'purple' },
              { icon: 'bi-heart-pulse', title: 'Health Monitoring', desc: 'Track your vitals and health progress', color: 'red' },
              { icon: 'bi-capsule', title: 'Medicine Reminders', desc: 'Never miss your medication schedule', color: 'orange' },
              { icon: 'bi-people', title: 'Expert Consultations', desc: 'Connect with specialized healthcare professionals', color: 'cyan' }
            ].map((service, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card card-custom h-100 text-center p-4 hover-lift stagger-children">
                  <div className={`stat-icon mx-auto mb-3`} style={{ background: service.color === 'blue' ? 'linear-gradient(135deg, #1565C0, #00BCD4)' : service.color === 'green' ? 'linear-gradient(135deg, #00C853, #00A896)' : service.color === 'purple' ? 'linear-gradient(135deg, #7C4DFF, #651FFF)' : service.color === 'red' ? 'linear-gradient(135deg, #FF1744, #D50000)' : service.color === 'orange' ? 'linear-gradient(135deg, #FFAB00, #FF6D00)' : 'linear-gradient(135deg, #00BCD4, #00E5FF)' }}>
                    <i className={`bi ${service.icon}`}></i>
                  </div>
                  <h5 className="fw-bold mb-3">{service.title}</h5>
                  <p className="text-muted">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors Section */}
      <section className="section" style={{ background: 'var(--light-blue)' }}>
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Our Doctors
            </span>
            <h2 className="section-title">Meet Our Expert Doctors</h2>
            <p className="section-subtitle">Highly qualified and experienced healthcare professionals</p>
          </div>

          <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
            <button
              className={`btn rounded-pill ${selectedSpecialization === 'All' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setSelectedSpecialization('All')}
            >
              All
            </button>
            {specializations.slice(0, 6).map(spec => (
              <button
                key={spec}
                className={`btn rounded-pill ${selectedSpecialization === spec ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setSelectedSpecialization(spec)}
              >
                {spec}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredDoctors.map(doctor => (
              <div key={doctor.id} className="col-md-6 col-lg-4">
                <DoctorCard doctor={doctor} />
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/doctors" className="btn btn-primary-custom">
              View All Doctors <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <img
                src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=500&fit=crop"
                alt="Why Choose Us"
                className="img-fluid rounded-4 shadow-lg"
              />
            </div>
            <div className="col-lg-6">
              <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
                Why Choose Us
              </span>
              <h2 className="section-title mb-4">Why SmartCare?</h2>
              <p className="text-muted mb-4">
                We combine cutting-edge technology with compassionate care to provide you with the best healthcare experience.
              </p>

              {[
                { icon: 'bi-shield-check', title: 'Trusted Healthcare', desc: 'Verified doctors and secure medical records' },
                { icon: 'bi-clock', title: '24/7 Availability', desc: 'Access healthcare services anytime, anywhere' },
                { icon: 'bi-currency-rupee', title: 'Affordable Care', desc: 'Quality healthcare at competitive prices' },
                { icon: 'bi-robot', title: 'AI-Powered', desc: 'Smart health assistance powered by AI' }
              ].map((feature, index) => (
                <div key={index} className="d-flex gap-3 mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                    <i className={`bi ${feature.icon} text-primary fs-4`}></i>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">{feature.title}</h5>
                    <p className="text-muted mb-0">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Health Assistant Section */}
      <section className="section animated-bg">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <span className="badge bg-white bg-opacity-20 text-white rounded-pill px-4 py-2 mb-3">
                AI-Powered
              </span>
              <h2 className="text-white fw-bold mb-4">Meet MediBot - Your AI Health Assistant</h2>
              <p className="text-white-50 mb-4">
                Get instant answers to your health questions with our intelligent AI chatbot. 
                Available 24/7 to provide general health information and guidance.
              </p>
              <ul className="text-white-50 mb-4">
                <li className="mb-2"><i className="bi bi-check-circle me-2"></i>Instant health information</li>
                <li className="mb-2"><i className="bi bi-check-circle me-2"></i>Symptom education</li>
                <li className="mb-2"><i className="bi bi-check-circle me-2"></i>Doctor recommendations</li>
                <li className="mb-2"><i className="bi bi-check-circle me-2"></i>Health tips and wellness advice</li>
              </ul>
              <Link to="/chatbot" className="btn btn-light rounded-pill px-4">
                Try MediBot <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
            <div className="col-lg-6 text-center">
              <div className="bg-white bg-opacity-10 rounded-4 p-5 backdrop-blur">
                <div className="bg-white rounded-4 p-4 shadow-lg mb-3">
                  <div className="d-flex gap-2 mb-3">
                    <div className="bg-primary rounded-circle p-2">
                      <i className="bi bi-robot text-white"></i>
                    </div>
                    <div className="flex-1">
                      <small className="text-muted">MediBot</small>
                      <div className="bg-light rounded-3 p-2 small">
                        Hello! How can I help you with your health today?
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-2 justify-content-end">
                    <div className="flex-1 text-end">
                      <small className="text-muted">You</small>
                      <div className="bg-primary text-white rounded-3 p-2 small d-inline-block">
                        What are common symptoms of diabetes?
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Testimonials
            </span>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-subtitle">Real stories from our satisfied patients</p>
          </div>

          <div className="row g-4">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="col-md-4">
                <div className="card card-custom h-100 p-4">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="rounded-circle"
                      style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                    />
                    <div>
                      <h6 className="fw-bold mb-0">{testimonial.name}</h6>
                      <small className="text-muted">{testimonial.role}</small>
                    </div>
                  </div>
                  <div className="mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill text-warning"></i>
                    ))}
                  </div>
                  <p className="text-muted fst-italic">"{testimonial.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Health Tips Section */}
      <section className="section" style={{ background: 'var(--light-blue)' }}>
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Health Tips
            </span>
            <h2 className="section-title">Daily Health Tips</h2>
            <p className="section-subtitle">Simple tips for a healthier lifestyle</p>
          </div>

          <div className="row g-4">
            {healthTips.map(tip => (
              <div key={tip.id} className="col-md-6 col-lg-4">
                <div className="card card-custom h-100 p-4 hover-lift">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                      <i className={`bi ${tip.icon} text-primary fs-4`}></i>
                    </div>
                    <span className="badge bg-light text-dark rounded-pill">{tip.category}</span>
                  </div>
                  <h5 className="fw-bold mb-2">{tip.title}</h5>
                  <p className="text-muted mb-0">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Health Blog
            </span>
            <h2 className="section-title">Latest Health Articles</h2>
            <p className="section-subtitle">Stay informed with our health articles</p>
          </div>

          <div className="row g-4">
            {blogPosts.map(post => (
              <div key={post.id} className="col-md-6 col-lg-3">
                <div className="card card-custom h-100 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="card-img-top"
                    style={{ height: '180px', objectFit: 'cover' }}
                  />
                  <div className="card-body p-4">
                    <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill mb-2">{post.category}</span>
                    <h6 className="fw-bold mb-2">{post.title}</h6>
                    <p className="text-muted small mb-3">{post.excerpt}</p>
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">{post.readTime}</small>
                      <small className="text-muted">{post.date}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/blog" className="btn btn-primary-custom">
              Read All Articles <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ background: 'var(--light-blue)' }}>
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              FAQ
            </span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Find answers to common questions</p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              {faqs.map(faq => (
                <div key={faq.id} className="card card-custom mb-3 overflow-hidden">
                  <div
                    className="card-header bg-transparent border-0 p-4 cursor-pointer"
                    onClick={() => toggleFaq(faq.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="d-flex justify-content-between align-items-center">
                      <h6 className="fw-bold mb-0">{faq.question}</h6>
                      <i className={`bi bi-chevron-${activeFaq === faq.id ? 'up' : 'down'}`}></i>
                    </div>
                  </div>
                  {activeFaq === faq.id && (
                    <div className="card-body pt-0 px-4 pb-4">
                      <p className="text-muted mb-0">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section animated-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 className="text-white fw-bold mb-3">Subscribe to Our Newsletter</h2>
              <p className="text-white-50 mb-4">
                Get the latest health tips, articles, and updates delivered to your inbox
              </p>
              <form onSubmit={handleNewsletter} className="d-flex gap-2 justify-content-center flex-wrap">
                <input
                  type="email"
                  className="form-control form-control-custom"
                  style={{ maxWidth: '350px' }}
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-light rounded-pill px-4">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-5 reveal">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Contact Us
            </span>
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">We're here to help you</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card card-custom text-center p-4 h-100">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                  <i className="bi bi-telephone text-primary fs-3"></i>
                </div>
                <h5 className="fw-bold mb-2">Call Us</h5>
                <p className="text-muted mb-0">+91 98765 43210</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card card-custom text-center p-4 h-100">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                  <i className="bi bi-envelope text-primary fs-3"></i>
                </div>
                <h5 className="fw-bold mb-2">Email Us</h5>
                <p className="text-muted mb-0">info@smartcare.com</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card card-custom text-center p-4 h-100">
                <div className="bg-primary bg-opacity-10 rounded-3 p-3 d-inline-block mb-3">
                  <i className="bi bi-geo-alt text-primary fs-3"></i>
                </div>
                <h5 className="fw-bold mb-2">Visit Us</h5>
                <p className="text-muted mb-0">Mumbai, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default Home;
