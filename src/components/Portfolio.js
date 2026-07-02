import React from 'react';
import './Portfolio.css';

const Portfolio = () => {
  const projects = [
    {
      title: 'Merry Christmas Design',
      category: 'Greeting Design',
      image: '🎄',
      description: 'Holiday greeting card design with creative typography',
    },
    {
      title: 'Airline Branding',
      category: 'Brand Identity',
      image: '✈️',
      description: 'Jazeera Airlines - Complete brand identity and design system',
    },
    {
      title: 'Cargo Management',
      category: 'Corporate Design',
      image: '📦',
      description: 'Leisure Cargo - Corporate branding and marketing materials',
    },
    {
      title: 'Diwali Greeting',
      category: 'Festival Design',
      image: '🪔',
      description: 'Festival greeting card design with traditional elements',
    },
    {
      title: 'Flight Schedules',
      category: 'Typography Design',
      image: '📋',
      description: 'Informational design for airline flight schedules',
    },
    {
      title: 'Logo Design',
      category: 'Logo Design',
      image: '⭐',
      description: 'Various logo designs for different brands and companies',
    },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <h2 className="section-title">My Portfolio</h2>
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div className="portfolio-item" key={index}>
              <div className="portfolio-image">
                <span className="portfolio-icon">{project.image}</span>
                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </div>
              <div className="portfolio-info">
                <h3>{project.title}</h3>
                <span className="portfolio-category">{project.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;