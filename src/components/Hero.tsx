import React from 'react';
import { motion } from 'framer-motion';
import { cvData } from '../data/cv-data';
import { FaLinkedin, FaTelegram, FaEnvelope, FaPhone } from 'react-icons/fa';
import '../styles/main.scss';

const Hero: React.FC = () => {
  const { personal } = cvData;

  return (
    <section id="home" className="hero" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      paddingTop: '80px'
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        textAlign: 'center',
        gap: '2rem'
      }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid var(--primary-color)',
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
          }}
        >
          <img 
            src={personal.photo} 
            alt={personal.name} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 style={{ 
            fontSize: '3.5rem', 
            fontWeight: 800, 
            marginBottom: '0.5rem',
            background: 'linear-gradient(to right, #fff, #94a3b8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {personal.name}
          </h1>
          <h2 style={{ 
            fontSize: '1.5rem', 
            color: 'var(--primary-color)', 
            marginBottom: '1.5rem' 
          }}>
            {personal.title}
          </h2>
          <p style={{ 
            maxWidth: '600px', 
            margin: '0 auto 2rem', 
            color: 'var(--text-secondary)',
            fontSize: '1.1rem'
          }}>
            {personal.about}
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <SocialLink href={`mailto:${personal.email}`} icon={<FaEnvelope />} />
            <SocialLink href={personal.linkedin} icon={<FaLinkedin />} />
            <SocialLink href={`https://t.me/${personal.telegram.replace('@', '')}`} icon={<FaTelegram />} />
            <SocialLink href={`tel:${personal.phone}`} icon={<FaPhone />} />
          </div>

          <motion.a
            href={cvData.resumeUrl}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'inline-block',
              marginTop: '2.5rem',
              padding: '0.8rem 2rem',
              background: 'var(--primary-color)',
              color: 'white',
              borderRadius: '2rem',
              fontWeight: 600,
              boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.39)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Download CV
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode }> = ({ href, icon }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, color: 'var(--primary-color)' }}
    style={{ 
      fontSize: '1.5rem', 
      color: 'var(--text-primary)',
      transition: 'color 0.3s'
    }}
  >
    {icon}
  </motion.a>
);

export default Hero;
