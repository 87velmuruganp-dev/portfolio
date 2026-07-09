import React from 'react';
import './Experience.js';

const Experience = () => {
  const experiences = [
      {
      year: '2023 - 2026',
      position: 'Graphic Designer',
      company: 'Pukal Technologies',
      location: 'Madurai',
      description: 'Product Design and UI/UX design for web and mobile applications, creating visually appealing interfaces and user experiences.',
    },
    {
      year: '2022 - 2023',
      position: 'Graphic Designer',
      company: 'Madurai Famous Jigarthanda Company',
      location: 'Madurai',
      description: 'Creating visual designs for brand identity, social media, and marketing materials.',
    },
    {
      year: '2021 - 2022',
      position: 'Graphic Designer',
      company: 'Canopus Exchange Pvt Ltd',
      location: 'Madurai',
      description: 'Designing marketing collateral, brand assets, and digital content for financial services.',
    },
    {
      year: '2016 - 2020',
      position: 'Graphic Designer',
      company: 'Came Cargo Accounting Management Company',
      location: 'Madurai',
      description: 'Working on cargo and logistics branding, creating promotional materials and visual communications.',
    },
    {
      year: '2015 - 2016',
      position: 'Graphic Designer',
      company: 'Osiz Technology IT Company',
      location: 'Madurai',
      description: 'Designing web interfaces, social media graphics, and digital marketing materials.',
    },
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <div className="timeline-date">{exp.year}</div>
                <h3>{exp.position}</h3>
                <h4>{exp.company}</h4>
                <p className="location">{exp.location}</p>
                <p className="description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;