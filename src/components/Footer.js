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
            <button type="button" className="social-link" aria-label="LinkedIn">🔗</button>
            <button type="button" className="social-link" aria-label="Dribbble">🎯</button>
            <button type="button" className="social-link" aria-label="Behance">🎨</button>
            <button type="button" className="social-link" aria-label="Twitter">🐦</button>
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