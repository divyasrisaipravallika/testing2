import React from 'react';
import { motion } from 'framer-motion';

const skills = ['React', 'JavaScript', 'CSS', 'Node.js', 'MongoDB', 'Python', 'Git']; // Customize based on reference

const Skills = () => {
  return (
    <section id="skills">
      <div className="container" data-aos="fade-right">
        <h2>Skills</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="card"
              whileHover={{ scale: 1.05, rotate: 2 }}
              style={{ padding: '10px 20px' }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;