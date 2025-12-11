import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ account, connectWallet }) => {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <h2>Certificate Management System</h2>
      </div>
      <nav style={styles.nav}>
        <Link to="/" style={styles.navLink}>Home</Link>
        <Link to="/issue-certificate" style={styles.navLink}>Issue Certificate</Link>
        <Link to="/register-institution" style={styles.navLink}>Register Institution</Link>
        <Link to="/verify" style={styles.navLink}>Verify</Link>
        <Link to="/institutions" style={styles.navLink}>Institutions</Link>
      </nav>
      <div style={styles.wallet}>
        {account ? (
          <span style={styles.account}>
            Connected: {account.slice(0, 6)}...{account.slice(-4)}
          </span>
        ) : (
          <button onClick={connectWallet} style={styles.connectButton}>
            Connect Wallet
          </button>
        )}
      </div>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    backgroundColor: '#2c3e50',
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  logo: {
    flex: 1,
  },
  nav: {
    flex: 2,
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
  },
  navLink: {
    color: 'white',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
  },
  wallet: {
    flex: 1,
    display: 'flex',
    justifyContent: 'flex-end',
  },
  account: {
    backgroundColor: '#27ae60',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  connectButton: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
};

export default Header;