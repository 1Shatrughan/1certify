import React, { useState } from 'react';

const Verify = ({ contract }) => {
  const [studentAddress, setStudentAddress] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setVerificationResult(null);
    setCertificates([]);

    try {
      // Verify certificate
      const result = await contract.methods.verifyCertificate(studentAddress).call();
      
      setVerificationResult(result);

      // Get detailed certificate information
      if (result.hasCertificates) {
        const certs = await contract.methods.getStudentCertificates(studentAddress).call();
        setCertificates(certs);
      }
    } catch (error) {
      console.error('Error verifying certificate:', error);
      setVerificationResult({
        hasCertificates: false,
        certificateCount: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(Number(timestamp) * 1000).toLocaleDateString();
  };

  return (
    <div style={styles.container}>
      <h2>Verify Certificate</h2>
      
      <form onSubmit={handleVerify} style={styles.form}>
        <div style={styles.formGroup}>
          <label>Enter Student Blockchain Address:</label>
          <input
            type="text"
            value={studentAddress}
            onChange={(e) => setStudentAddress(e.target.value)}
            required
            style={styles.input}
            placeholder="0x..."
          />
        </div>
        
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Verifying...' : 'Verify Certificate'}
        </button>
      </form>

      {verificationResult && (
        <div style={styles.result}>
          <h3>Verification Result</h3>
          <div style={styles.verificationStatus}>
            {verificationResult.hasCertificates ? (
              <div style={styles.valid}>
                <h4>✅ Certificates Found</h4>
                <p>Number of certificates: {verificationResult.certificateCount}</p>
              </div>
            ) : (
              <div style={styles.invalid}>
                <h4>❌ No Certificates Found</h4>
                <p>No certificates issued to this address</p>
              </div>
            )}
          </div>

          {certificates.length > 0 && (
            <div style={styles.certificates}>
              <h4>Certificate Details:</h4>
              {certificates.map((cert, index) => (
                <div key={index} style={styles.certificateCard}>
                  <h5>Certificate #{index + 1}</h5>
                  <div style={styles.certificateDetails}>
                    <p><strong>Student Name:</strong> {cert.studentName}</p>
                    <p><strong>Student ID:</strong> {cert.studentId}</p>
                    <p><strong>Course/Program:</strong> {cert.courseProgram}</p>
                    <p><strong>Grade:</strong> {cert.grade}</p>
                    <p><strong>Issue Date:</strong> {formatDate(cert.issueDate)}</p>
                    <p><strong>Institution:</strong> {cert.institutionAddress}</p>
                    <p><strong>Certificate Hash:</strong> 
                      <a 
                        href={`${process.env.REACT_APP_PINATA_GATEWAY}/ipfs/${cert.certificateHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.ipfsLink}
                      >
                        View on IPFS
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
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
  form: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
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
  result: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  },
  verificationStatus: {
    marginBottom: '2rem',
  },
  valid: {
    backgroundColor: '#d4edda',
    padding: '1rem',
    borderRadius: '4px',
    border: '1px solid #c3e6cb',
  },
  invalid: {
    backgroundColor: '#f8d7da',
    padding: '1rem',
    borderRadius: '4px',
    border: '1px solid #f5c6cb',
  },
  certificates: {
    marginTop: '2rem',
  },
  certificateCard: {
    backgroundColor: '#f8f9fa',
    padding: '1.5rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #dee2e6',
  },
  certificateDetails: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '0.5rem',
  },
  ipfsLink: {
    color: '#3498db',
    textDecoration: 'none',
    marginLeft: '0.5rem',
  },
};

export default Verify;