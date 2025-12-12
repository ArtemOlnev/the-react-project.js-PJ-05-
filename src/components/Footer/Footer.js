import React from 'react';
import './Footer.css';

const Footer = ({ activeTasks = 0, finishedTasks = 0 }) => {
  const currentYear = new Date().getFullYear();
  const userName = 'Артем';

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-stats">
          <div className="stat active-tasks">
            <span className="stat-label">Active tasks:</span>
            <span className="stat-value">{activeTasks}</span>
          </div>
          <div className="stat finished-tasks">
            <span className="stat-label">Finished tasks:</span>
            <span className="stat-value">{finishedTasks}</span>
          </div>
        </div>
        <div className="footer-copyright">
          Kanban board by {userName}, {currentYear}
        </div>
      </div>
    </footer>
  );
};

export default Footer;