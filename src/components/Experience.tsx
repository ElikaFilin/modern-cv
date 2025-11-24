import React from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../data/cv-data';
import Section from './Section';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Professional Experience">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {cvData.experience.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{
              background: 'var(--bg-card)',
              padding: '2rem',
              borderRadius: '1rem',
              borderLeft: '4px solid var(--primary-color)'
            }}
          >
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              flexWrap: 'wrap',
              marginBottom: '1rem',
              alignItems: 'baseline'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{exp.role}</h3>
              <span style={{ color: 'var(--primary-color)', fontWeight: 500 }}>{exp.period}</span>
            </div>
            <h4 style={{ 
              fontSize: '1.2rem', 
              color: 'var(--text-secondary)', 
              marginBottom: '1.5rem' 
            }}>
              {exp.company}
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {exp.description.map((item, i) => (
                <li key={i} style={{ 
                  display: 'flex', 
                  gap: '0.8rem', 
                  color: 'var(--text-secondary)' 
                }}>
                  <span style={{ color: 'var(--secondary-color)', minWidth: '20px' }}>▹</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;
