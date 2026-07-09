import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>Creative Graphic Designer with 12+ Years Experience</h3>
            <p>
              I am P. VelMurugan, a passionate Graphic Designer based in Madurai, India.
              With over 12+ years of professional experience, I have worked with diverse
              companies across various industries, creating visually compelling designs
              that drive results.
            </p>
            <p>
              My expertise spans across Adobe Photoshop, Illustrator, CorelDraw, and
              Figma. I specialize in branding, visual communication, and digital design,
              helping businesses establish strong visual identities.
            </p>
            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-label">Date of Birth</span>
                <span className="info-value">08 / 05 / 1987</span>
              </div>
              <div className="info-item">
                <span className="info-label">Nationality</span>
                <span className="info-value">Indian</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">Madurai, India</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">87velmurugan.p@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone</span>
                <span className="info-value">+91 95853 30254</span>
              </div>
              <div className="info-item">
                <span className="info-label">Marital Status</span>
                <span className="info-value">Married</span>
              </div>
            </div>
          </div>
          <div className="about-education">
            <h3>Education</h3>
            <div className="education-item">
              <div className="education-year">2003 - 2004</div>
              <div className="education-details">
                <h4>X - Standard</h4>
                <p>Holy Angels, Kanagavel Colony</p>
              </div>
            </div>
            <div className="education-item">
              <div className="education-year">2004 - 2006</div>
              <div className="education-details">
                <h4>XII - Standard</h4>
                <p>Holy Angels, Kanagavel Colony</p>
              </div>
            </div>
            <div className="education-item">
              <div className="education-year">2006 - 2009</div>
              <div className="education-details">
                <h4>B.Com</h4>
                <p>Saraswati Narayan College, Perungudi, Madurai</p>
              </div>
            </div>
            <div className="education-item">
              <div className="education-year">2015</div>
              <div className="education-details">
                <h4>Diploma in Web Designing</h4>
                <p>Agastyaa Group of Institution, Madurai</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;