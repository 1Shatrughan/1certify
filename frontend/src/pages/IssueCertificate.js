import React, { useState } from 'react';
import { uploadToPinata } from '../utils/pinata';

const IssueCertificate = ({ contract, account }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    courseProgram: '',
    grade: '',
    certificateFile: null,
    studentAddress: ''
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

  const handleFileChange = (e) => {
    setFormData(prev => ({
      ...prev,
      certificateFile: e.target.files[0]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Check if institution is registered
      const isRegistered = await contract.methods.registeredInstitutions(account).call();
      if (!isRegistered) {
        setMessage('Error: Your institution is not registered');
        setLoading(false);
        return;
      }

      // Upload certificate file to IPFS
      let certificateHash;
      if (formData.certificateFile) {
        certificateHash = await uploadToPinata(formData.certificateFile);
      } else {
        // Create JSON metadata for certificate
        const certificateData = {
          studentName: formData.studentName,
          studentId: formData.studentId,
          courseProgram: formData.courseProgram,
          grade: formData.grade,
          issueDate: new Date().toISOString(),
          institution: account
        };
        certificateHash = await pinJSONToIPFS(certificateData);
      }

      // Issue certificate on blockchain
      await contract.methods.issueCertificate(
        formData.studentName,
        formData.studentId,
        formData.courseProgram,
        formData.grade,
        certificateHash,
        formData.studentAddress
      ).send({ from: account });

      setMessage('Certificate issued successfully!');
      setFormData({
        studentName: '',
        studentId: '',
        courseProgram: '',
        grade: '',
        certificateFile: null,
        studentAddress: ''
      });
    } catch (error) {
      console.error('Error issuing certificate:', error);
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Issue Certificate</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
          <label>Student Name:</label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Student ID:</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Course/Program:</label>
          <input
            type="text"
            name="courseProgram"
            value={formData.courseProgram}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Grade:</label>
          <input
            type="text"
            name="grade"
            value={formData.grade}
            onChange={handleInputChange}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.formGroup}>
          <label>Student Blockchain Address:</label>
          <input
            type="text"
            name="studentAddress"
            value={formData.studentAddress}
            onChange={handleInputChange}
            required
            style={styles.input}
            placeholder="0x..."
          />
        </div>

        <div style={styles.formGroup}>
          <label>Certificate File (Optional):</label>
          <input
            type="file"
            onChange={handleFileChange}
            style={styles.input}
            accept=".pdf,.jpg,.jpeg,.png"
          />
          <small>Upload PDF or image file. If not provided, certificate data will be stored as JSON.</small>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={styles.button}
        >
          {loading ? 'Issuing Certificate...' : 'Issue Certificate'}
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
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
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

export default IssueCertificate;