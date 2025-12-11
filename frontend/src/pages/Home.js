import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Blockchain Certificate Management System</h1>
        <p style={styles.subtitle}>
          Secure, transparent, and verifiable digital certificates on the blockchain
        </p>
        
        <div style={styles.features}>
          <div style={styles.featureCard}>
            <h3>Issue Certificates</h3>
            <p>Registered institutions can issue tamper-proof certificates to students</p>
            <Link to="/issue-certificate" style={styles.featureLink}>Get Started</Link>
          </div>
          
          <div style={styles.featureCard}>
            <h3>Verify Certificates</h3>
            <p>Instantly verify the authenticity of any certificate using blockchain</p>
            <Link to="/verify" style={styles.featureLink}>Verify Now</Link>
          </div>
          
          <div style={styles.featureCard}>
            <h3>Manage Institutions</h3>
            <p>Register and manage educational institutions on the platform</p>
            <Link to="/register-institution" style={styles.featureLink}>Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  hero: {
    textAlign: 'center',
    padding: '4rem 0',
  },
  title: {
    fontSize: '3rem',
    marginBottom: '1rem',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginBottom: '3rem',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '3rem',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  featureLink: {
    display: 'inline-block',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    textDecoration: 'none',
    marginTop: '1rem',
  },
};

export default Home;