import React, { useState } from 'react';

const RegisterInstitution = ({ contract, account }) => {
  const [formData, setFormData] = useState({
    institutionAddress: '',
    name: '',
    email: '',
    accreditationId: '',
    country: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Check if caller is contract owner
      const owner = await contract.methods.owner().call();
      if (account.toLowerCase() !== owner.toLowerCase()) {
        setMessage('Error: Only contract owner can register institutions');
        setLoading(false);
        return;
      }

      await contract.methods.registerInstitution(
        formData.institutionAddress,
        formData.name,
        formData.email,
        formData.accreditationId,
        formData.country
      ).send({ from: account });

      setMessage('Institution registered successfully!');
      setFormData({
        institutionAddress: '',
        name: '',
        email: '',
        accreditationId: '',
        country: ''
      });
    } catch (error) {
      console.error('Error registering institution:', error);
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Register Institution</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label>Institution Ethereum Address:</label>
          <input
            type="text"
            name="institutionAddress"
            value={formData.institutionAddress}
            onChange={handleInputChange}
            required
            style={styles.input}
            placeholder="0x..."
          />
        </div>

        <div style={styles.formGroup}>
          <label>Institution Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Accreditation ID:</label>
          <input
            type="text"
            name="accreditationId"
            value={formData.accreditationId}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Country:</label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={styles.button}
        >
          {loading ? 'Registering...' : 'Register Institution'}
        </button>

        {message && (
          <div style={styles.message}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  form: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  formGroup: {
    marginBottom: '1.5rem',
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '1rem',
  },
  button: {
    width: '100%',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '1rem',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  message: {
    marginTop: '1rem',
    padding: '1rem',
    borderRadius: '4px',
    backgroundColor: '#d4edda',
    color: '#155724',
    border: '1px solid #c3e6cb',
  },
};

export default RegisterInstitution;