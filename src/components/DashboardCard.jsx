import React from 'react';
import '../styles/global.css';

const DashboardCard = ({ icon, iconBg, value, label, trend, trendValue, onClick }) => {
  const iconColors = {
    blue: 'linear-gradient(135deg, #1565C0, #00BCD4)',
    green: 'linear-gradient(135deg, #00C853, #00A896)',
    orange: 'linear-gradient(135deg, #FFAB00, #FF6D00)',
    red: 'linear-gradient(135deg, #FF1744, #D50000)',
    purple: 'linear-gradient(135deg, #7C4DFF, #651FFF)',
    cyan: 'linear-gradient(135deg, #00BCD4, #00E5FF)'
  };

  const iconBackground = iconBg || iconColors.blue;

  return (
    <div 
      className="stat-card hover-lift cursor-pointer"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div 
        className="stat-icon"
        style={{ background: iconBackground }}
      >
        <i className={`bi ${icon}`}></i>
      </div>
      <div className="stat-value count-up">{value}</div>
      <div className="stat-label">{label}</div>
      {trend && (
        <div className={`stat-trend ${trend}`}>
          <i className={`bi bi-arrow-${trend === 'up' ? 'up' : 'down'}-circle-fill`}></i>
          <span>{trendValue}</span>
        </div>
      )}
    </div>
  );
};

export default DashboardCard;
