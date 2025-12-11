import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Web3 from 'web3';
import Header from './components/Header';
import Home from './pages/Home';
import IssueCertificate from './pages/IssueCertificate';
import RegisterInstitution from './pages/RegisterInstitution';
import Verify from './pages/Verify';
import RegisteredInstitutions from './pages/RegisteredInstitutions';
import CertificateManagement from './contracts/CertificateManagement.json';
import './App.css';

const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS;

function App() {
  const [account, setAccount] = useState('');
  const [contract, setContract] = useState(null);
  const [web3, setWeb3] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlockchainData();
  }, []);

  const loadBlockchainData = async () => {
    try {
      if (window.ethereum) {
        const web3Instance = new Web3(window.ethereum);
        setWeb3(web3Instance);

        const accounts = await web3Instance.eth.getAccounts();
        setAccount(accounts[0]);

        const contractInstance = new web3Instance.eth.Contract(
          CertificateManagement.abi,
          CONTRACT_ADDRESS
        );
        setContract(contractInstance);

        // Listen for account changes
        window.ethereum.on('accountsChanged', (accounts) => {
          setAccount(accounts[0]);
        });

        // Listen for chain changes
        window.ethereum.on('chainChanged', (chainId) => {
          window.location.reload();
        });
      } else {
        alert('Please install MetaMask!');
      }
    } catch (error) {
      console.error('Error loading blockchain data:', error);
    } finally {
      setLoading(false);
    }
  };

  const connectWallet = async () => {
    try {
      if (window.ethereum) {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        await loadBlockchainData();
      } else {
        alert('Please install MetaMask!');
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
    }
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.loading}>Loading Certificate Management System...</div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Header account={account} connectWallet={connectWallet} />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/issue-certificate" 
              element={<IssueCertificate contract={contract} account={account} />} 
            />
            <Route 
              path="/register-institution" 
              element={<RegisterInstitution contract={contract} account={account} />} 
            />
            <Route 
              path="/verify" 
              element={<Verify contract={contract} />} 
            />
            <Route 
              path="/institutions" 
              element={<RegisteredInstitutions contract={contract} />} 
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

const styles = {
  loadingContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f8f9fa',
  },
  loading: {
    fontSize: '1.5rem',
    color: '#6c757d',
  },
};

export default App;