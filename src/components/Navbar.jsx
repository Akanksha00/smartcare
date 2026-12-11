import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { translations } from '../data/translations';
import '../styles/global.css';

const Navbar = ({ theme, toggleTheme, language, setLanguage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Don't show theme toggle and auth buttons on login/register pages
  const hideAuthElements = location.pathname === '/login' || location.pathname === '/register';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'home', path: '/' },
    { key: 'about', path: '/about' },
    { key: 'services', path: '/services' },
    { key: 'doctors', path: '/doctors' },
    { key: 'chatbot', path: '/chatbot' },
    { key: 'contact', path: '/contact' }
  ];

  const t = translations[language] || translations.en;

  return (
    <nav className={`navbar navbar-expand-lg navbar-custom fixed-top ${scrolled ? 'shadow' : ''}`} style={{ padding: '10px 0' }}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="d-flex align-items-center justify-content-center bg-primary rounded-circle" style={{ width: '35px', height: '35px' }}>
            <i className="bi bi-heart-pulse text-white fs-5"></i>
          </div>
          <span className="fw-bold fs-5 gradient-text">SmartCare</span>
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <Link
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                >
                  {t[link.name.toLowerCase().replace(' ', '')] || link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="d-flex align-items-center gap-3">
            <select
              className="language-selector form-select form-select-sm"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', width: '70px' }}
            >
              <option value="en">EN</option>
              <option value="hi">HI</option>
              <option value="mr">MR</option>
            </select>

            {!hideAuthElements && (
              <div
                className="theme-toggle"
                onClick={toggleTheme}
                title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                style={{ width: '44px', height: '24px' }}
              >
                <i className={`bi ${theme === 'light' ? 'bi-sun' : 'bi-moon'}`} style={{ position: 'absolute', top: '50%', left: theme === 'light' ? '4px' : '24px', transform: 'translateY(-50%)', fontSize: '12px', color: theme === 'light' ? '#666' : '#fff' }}></i>
              </div>
            )}

            {!hideAuthElements && (
              <div className="d-flex gap-2">
                <Link to="/login" className="btn btn-outline-primary rounded-pill px-3 py-1" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '0.85rem', borderColor: 'var(--medical-blue)', color: 'var(--medical-blue)' }}>
                  {t.login}
                </Link>
                <Link to="/register" className="btn btn-primary rounded-pill px-3 py-1" onClick={() => setMobileMenuOpen(false)} style={{ fontSize: '0.85rem', background: 'var(--gradient-primary)' }}>
                  {t.register}
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
