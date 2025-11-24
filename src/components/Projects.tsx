import React from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../data/cv-data';
import Section from './Section';

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Featured Projects">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {cvData.projects?.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{
              background: 'var(--bg-card)',
              padding: '2rem',
              borderRadius: '1rem',
              borderTop: '4px solid var(--accent)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem', fontWeight: 600 }}>
                {project.name}
              </h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                {project.description}
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: '0.8rem',
                    padding: '0.3rem 0.8rem',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '1rem',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;
