import React, { createContext, useContext, useState, useEffect } from 'react';
import Web3 from 'web3';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState('0');
  const [isConnected, setIsConnected] = useState(false);
  const [web3, setWeb3] = useState(null);
  const [walletType, setWalletType] = useState(null);
  const [chainId, setChainId] = useState(null);

  // Check if wallet is already connected on component mount
  useEffect(() => {
    checkWalletConnection();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const checkWalletConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          const web3Instance = new Web3(window.ethereum);
          setWeb3(web3Instance);
          setAccount(accounts[0]);
          setIsConnected(true);
          await getBalance(accounts[0]);
          await getChainId();
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const connectWallet = async (walletType) => {
    try {
      let web3Instance;
      
      switch (walletType) {
        case 'metamask':
          if (!window.ethereum) {
            throw new Error('MetaMask is not installed');
          }
          web3Instance = new Web3(window.ethereum);
          break;
        case 'walletconnect':
          // For WalletConnect, we'll use a simple implementation
          if (!window.ethereum) {
            throw new Error('WalletConnect requires a Web3 provider');
          }
          web3Instance = new Web3(window.ethereum);
          break;
        case 'trust':
          if (!window.ethereum) {
            throw new Error('Trust Wallet is not installed');
          }
          web3Instance = new Web3(window.ethereum);
          break;
        case 'coinbase':
          if (!window.ethereum) {
            throw new Error('Coinbase Wallet is not installed');
          }
          web3Instance = new Web3(window.ethereum);
          break;
        default:
          throw new Error('Unsupported wallet type');
      }

      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      });
      
      if (accounts.length > 0) {
        setWeb3(web3Instance);
        setAccount(accounts[0]);
        setIsConnected(true);
        setWalletType(walletType);
        await getBalance(accounts[0]);
        await getChainId();
        
        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        window.ethereum.on('chainChanged', handleChainChanged);
        
        return { success: true, account: accounts[0] };
      }
    } catch (error) {
      console.error('Error connecting wallet:', error);
      return { success: false, error: error.message };
    }
  };

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      disconnectWallet();
    } else {
      setAccount(accounts[0]);
      getBalance(accounts[0]);
    }
  };

  const handleChainChanged = (chainId) => {
    setChainId(chainId);
    window.location.reload(); // Reload to ensure proper chain handling
  };

  const getBalance = async (accountAddress) => {
    if (web3 && accountAddress) {
      try {
        const balance = await web3.eth.getBalance(accountAddress);
        const balanceInEth = web3.utils.fromWei(balance, 'ether');
        setBalance(parseFloat(balanceInEth).toFixed(4));
      } catch (error) {
        console.error('Error getting balance:', error);
      }
    }
  };

  const getChainId = async () => {
    if (web3) {
      try {
        const chainId = await web3.eth.getChainId();
        setChainId(chainId);
      } catch (error) {
        console.error('Error getting chain ID:', error);
      }
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setBalance('0');
    setIsConnected(false);
    setWeb3(null);
    setWalletType(null);
    setChainId(null);
    
    // Remove event listeners
    if (window.ethereum) {
      window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum.removeListener('chainChanged', handleChainChanged);
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const value = {
    account,
    balance,
    isConnected,
    web3,
    walletType,
    chainId,
    connectWallet,
    disconnectWallet,
    formatAddress,
    getBalance
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};
