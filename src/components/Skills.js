import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'Adobe Photoshop', level: 90, icon: '🎨' },
    { name: 'Adobe Illustrator', level: 85, icon: '✏️' },
    { name: 'CorelDraw', level: 80, icon: '🖌️' },
    { name: 'Figma', level: 75, icon: '🖥️' },
    { name: 'Shineline 3D', level: 70, icon: '📐' },
    { name: 'Web Design', level: 75, icon: '🌐' },
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <div className="skill-bar">
                <div className="skill-progress" style={{ width: `${skill.level}%` }}>
                  <span>{skill.level}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;