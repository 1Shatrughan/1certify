import Web3 from 'web3';

let web3;

export const getWeb3 = async () => {
  if (window.ethereum) {
    web3 = new Web3(window.ethereum);
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
    } catch (error) {
      throw new Error('User denied account access');
    }
  } else if (window.web3) {
    web3 = new Web3(window.web3.currentProvider);
  } else {
    throw new Error('No Ethereum browser detected');
  }
  return web3;
};

export const getAccount = async () => {
  const web3 = await getWeb3();
  const accounts = await web3.eth.getAccounts();
  return accounts[0];
};