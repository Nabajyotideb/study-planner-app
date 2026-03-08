import React from 'react';
import { Target, CheckCircle, Clock } from 'lucide-react';

const Dashboard = ({ total, completed, pending }) => {
  return (
    <div className="dashboard animate-slide-in" style={{ animationDelay: '0.1s' }}>
      <div className="stat-card">
        <div className="stat-icon" style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent-primary)' }}>
          <Target size={24} />
        </div>
        <div className="stat-details">
          <h3>Total Tasks</h3>
          <p>{total}</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon" style={{ backgroundColor: 'var(--success-light)', color: 'var(--success)' }}>
          <CheckCircle size={24} />
        </div>
        <div className="stat-details">
          <h3>Completed</h3>
          <p>{completed}</p>
        </div>
      </div>
      
      <div className="stat-card">
        <div className="stat-icon" style={{ backgroundColor: 'var(--warning-light)', color: 'var(--warning)' }}>
          <Clock size={24} />
        </div>
        <div className="stat-details">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
