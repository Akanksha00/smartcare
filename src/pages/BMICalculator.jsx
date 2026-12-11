import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/global.css';

const BMICalculator = ({ theme, toggleTheme, language, setLanguage }) => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBMI] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    const weightInKg = parseFloat(weight);
    const heightInM = parseFloat(height) / 100;
    
    if (weightInKg > 0 && heightInM > 0) {
      const bmiValue = (weightInKg / (heightInM * heightInM)).toFixed(1);
      setBMI(bmiValue);
      
      if (bmiValue < 18.5) setCategory('Underweight');
      else if (bmiValue < 25) setCategory('Normal weight');
      else if (bmiValue < 30) setCategory('Overweight');
      else setCategory('Obese');
    }
  };

  const getCategoryColor = (cat) => {
    if (cat === 'Underweight') return 'warning';
    if (cat === 'Normal weight') return 'success';
    if (cat === 'Overweight') return 'warning';
    return 'danger';
  };

  return (
    <div className="min-vh-100 d-flex flex-column">
      <Navbar theme={theme} toggleTheme={toggleTheme} language={language} setLanguage={setLanguage} />
      
      <div className="flex-1 py-5" style={{ background: 'var(--light-blue)', paddingTop: '80px' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill px-4 py-2 mb-3">
              Health Tools
            </span>
            <h2 className="section-title">BMI Calculator</h2>
            <p className="section-subtitle">Calculate your Body Mass Index</p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-6">
              <div className="card card-custom p-4">
                <form onSubmit={calculateBMI}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold">Weight (kg)</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="Enter your weight"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Height (cm)</label>
                    <input
                      type="number"
                      className="form-control form-control-custom"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="Enter your height"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary-custom w-100">
                    Calculate BMI
                  </button>
                </form>

                {bmi && (
                  <div className="mt-4 p-4 bg-light rounded-3 text-center">
                    <h3 className="display-4 fw-bold gradient-text">{bmi}</h3>
                    <p className="text-muted">Your BMI</p>
                    <span className={`badge bg-${getCategoryColor(category)} rounded-pill px-4 py-2 fs-5`}>
                      {category}
                    </span>
                  </div>
                )}

                <div className="mt-4">
                  <h6 className="fw-bold mb-3">BMI Categories:</h6>
                  <ul className="list-unstyled">
                    <li className="mb-2"><span className="badge bg-warning me-2">Underweight</span> BMI &lt; 18.5</li>
                    <li className="mb-2"><span className="badge bg-success me-2">Normal</span> BMI 18.5 - 24.9</li>
                    <li className="mb-2"><span className="badge bg-warning me-2">Overweight</span> BMI 25 - 29.9</li>
                    <li><span className="badge bg-danger me-2">Obese</span> BMI ≥ 30</li>
                  </ul>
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

export default BMICalculator;
