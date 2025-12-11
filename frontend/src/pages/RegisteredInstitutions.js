import React, { useState, useEffect } from 'react';

const RegisteredInstitutions = ({ contract }) => {
  const [institutions, setInstitutions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInstitutions();
  }, []);

  const loadInstitutions = async () => {
    try {
      // Note: In a real application, you'd need to track institution addresses
      // This is a simplified version - you might want to implement an event listener
      // or maintain a separate list of registered institutions
      
      setInstitutions([]);
    } catch (error) {
      console.error('Error loading institutions:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(Number(timestamp) * 1000).toLocaleDateString();
  };

  return (
    <div style={styles.container}>
      <h2>Registered Institutions</h2>
      
      {loading ? (
        <div style={styles.loading}>Loading institutions...</div>
      ) : institutions.length === 0 ? (
        <div style={styles.empty}>
          <p>No institutions registered yet.</p>
          <p>Institutions will appear here once they are registered by the contract owner.</p>
        </div>
      ) : (
        <div style={styles.institutionsList}>
          {institutions.map((institution, index) => (
            <div key={index} style={styles.institutionCard}>
              <h3>{institution.name}</h3>
              <div style={styles.institutionDetails}>
                <p><strong>Address:</strong> {institution.address}</p>
                <p><strong>Email:</strong> {institution.email}</p>
                <p><strong>Accreditation ID:</strong> {institution.accreditationId}</p>
                <p><strong>Country:</strong> {institution.country}</p>
                <p><strong>Registered:</strong> {formatDate(institution.registrationDate)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '800px',
    margin: '0 auto',
  },
  loading: {
    textAlign: 'center',
    padding: '2rem',
    fontSize: '1.1rem',
  },
  empty: {
    textAlign: 'center',
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  institutionsList: {
    display: 'grid',
    gap: '1rem',
  },
  institutionCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  institutionDetails: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '0.5rem',
  },
};

export default RegisteredInstitutions;