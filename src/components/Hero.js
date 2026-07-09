import React from 'react';
import './Hero.css';
import vel from "../images/vel.jpeg";
const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">Welcome to my Portfolio</div>
          <h1 className="hero-title">
            I'm <span className="highlight">P. VelMurugan</span>
          </h1>
          <h2 className="hero-subtitle">Graphic Designer</h2>
          <p className="hero-description">
            Creative graphic designer with 8+ years of experience in visual communication,
            branding, and digital design. Passionate about creating impactful designs
            that tell compelling stories.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Hire Me</a>
            <a href="#portfolio" className="btn btn-secondary">View Portfolio</a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">12+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
             <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Designes Completed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-wrapper">
            <div className="hero-image-placeholder">
  <img src={vel} alt="Profile" className="hero-profile-img" />
</div>
          </div>
        </div>
          
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;