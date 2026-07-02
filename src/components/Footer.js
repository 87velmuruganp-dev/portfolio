import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-text">P.</span>
            <span className="logo-highlight">V</span>
            <span className="logo-text">elMurugan</span>
          </div>
          <div className="footer-social">
            <a href="#" className="social-link" aria-label="LinkedIn">🔗</a>
            <a href="#" className="social-link" aria-label="Dribbble">🎯</a>
            <a href="#" className="social-link" aria-label="Behance">🎨</a>
            <a href="#" className="social-link" aria-label="Twitter">🐦</a>
          </div>
          <p className="footer-copy">
            &copy; {currentYear} P. VelMurugan. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;