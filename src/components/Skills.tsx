import React from 'react';
import { motion } from 'framer-motion';
import { cvData, type Skill } from '../data/cv-data';
import Section from './Section';

const Skills: React.FC = () => {
  const categories: Record<string, Skill[]> = cvData.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <Section id="skills" title="Technical Skills">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {Object.entries(categories).map(([category, skills], index) => (
          <motion.div
            key={category}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{
              background: 'var(--bg-card)',
              padding: '2rem',
              borderRadius: '1rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}
          >
            <h3 style={{ 
              fontSize: '1.2rem', 
              marginBottom: '1.5rem', 
              color: 'var(--primary-color)',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              paddingBottom: '0.5rem'
            }}>
              {category}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              {skills.map((skill) => (
                <motion.span
                  key={skill.name}
                  whileHover={{ scale: 1.05, backgroundColor: 'var(--primary-color)' }}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'rgba(59, 130, 246, 0.1)',
                    color: 'var(--text-primary)',
                    borderRadius: '2rem',
                    fontSize: '0.9rem',
                    cursor: 'default',
                    border: '1px solid rgba(59, 130, 246, 0.2)',
                    transition: 'all 0.3s'
                  }}
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
