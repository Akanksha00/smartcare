import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const HealthCharts = ({ healthData }) => {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(23, 43, 77, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  const heartRateData = {
    labels: healthData.weeklyTrends.labels,
    datasets: [
      {
        label: 'Heart Rate (bpm)',
        data: healthData.weeklyTrends.heartRate,
        borderColor: '#FF1744',
        backgroundColor: 'rgba(255, 23, 68, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#FF1744',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5
      }
    ]
  };

  const bloodPressureData = {
    labels: healthData.weeklyTrends.labels,
    datasets: [
      {
        label: 'Systolic',
        data: healthData.weeklyTrends.bloodPressure,
        borderColor: '#1565C0',
        backgroundColor: 'rgba(21, 101, 192, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Diastolic',
        data: healthData.weeklyTrends.bloodPressure.map(bp => bp - 40),
        borderColor: '#00BCD4',
        backgroundColor: 'rgba(0, 188, 212, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const bloodGlucoseData = {
    labels: healthData.weeklyTrends.labels,
    datasets: [
      {
        label: 'Blood Glucose (mg/dL)',
        data: healthData.weeklyTrends.bloodGlucose,
        backgroundColor: 'rgba(0, 200, 83, 0.6)',
        borderColor: '#00C853',
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  const weightData = {
    labels: healthData.weeklyTrends.labels,
    datasets: [
      {
        label: 'Weight (kg)',
        data: healthData.weeklyTrends.weight,
        borderColor: '#7C4DFF',
        backgroundColor: 'rgba(124, 77, 255, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#7C4DFF',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5
      }
    ]
  };

  const healthScoreData = {
    labels: ['Heart Health', 'Blood Pressure', 'Blood Sugar', 'Weight', 'Sleep', 'Stress'],
    datasets: [
      {
        data: [85, 90, 88, 82, 75, 70],
        backgroundColor: [
          'rgba(255, 23, 68, 0.8)',
          'rgba(21, 101, 192, 0.8)',
          'rgba(0, 200, 83, 0.8)',
          'rgba(124, 77, 255, 0.8)',
          'rgba(0, 188, 212, 0.8)',
          'rgba(255, 171, 0, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          usePointStyle: true,
          padding: 15
        }
      }
    },
    cutout: '70%'
  };

  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Heart Rate Trend</h5>
            <i className="bi bi-heart-pulse text-danger fs-4"></i>
          </div>
          <div style={{ height: '250px' }}>
            <Line data={heartRateData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Blood Pressure</h5>
            <i className="bi bi-activity text-primary fs-4"></i>
          </div>
          <div style={{ height: '250px' }}>
            <Line data={bloodPressureData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Blood Glucose</h5>
            <i className="bi bi-droplet-fill text-success fs-4"></i>
          </div>
          <div style={{ height: '250px' }}>
            <Bar data={bloodGlucoseData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Weight Tracking</h5>
            <i className="bi bi-person-standing text-info fs-4"></i>
          </div>
          <div style={{ height: '250px' }}>
            <Line data={weightData} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="col-lg-4">
        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Overall Health Score</h5>
            <i className="bi bi-pie-chart-fill text-purple fs-4"></i>
          </div>
          <div style={{ height: '250px' }}>
            <Doughnut data={healthScoreData} options={doughnutOptions} />
          </div>
        </div>
      </div>

      <div className="col-lg-8">
        <div className="dashboard-card">
          <div className="card-header-custom">
            <h5 className="card-title-custom">Monthly Overview</h5>
            <i className="bi bi-calendar3 text-warning fs-4"></i>
          </div>
          <div style={{ height: '250px' }}>
            <Bar data={bloodGlucoseData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthCharts;
