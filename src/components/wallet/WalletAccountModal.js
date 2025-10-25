import React, { useState } from 'react';
import { useWallet } from './WalletContext';

const WalletAccountModal = ({ isOpen, onClose }) => {
  const { account, balance, walletType, disconnectWallet, formatAddress, getBalance } = useWallet();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefreshBalance = async () => {
    setIsRefreshing(true);
    try {
      await getBalance(account);
    } catch (error) {
      console.error('Error refreshing balance:', error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleDisconnect = () => {
    disconnectWallet();
    onClose();
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
    alert('Address copied to clipboard!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-800">Wallet Account</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-4">
          {/* Wallet Type */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Wallet Type:</span>
            <span className="text-sm font-semibold text-gray-800 capitalize">
              {walletType || 'Unknown'}
            </span>
          </div>
          
          {/* Account Address */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Account Address:</span>
              <button
                onClick={() => copyToClipboard(account)}
                className="text-blue-600 hover:text-blue-800 text-sm"
              >
                Copy
              </button>
            </div>
            <div className="font-mono text-sm text-gray-800 break-all">
              {formatAddress(account)}
            </div>
          </div>
          
          {/* Balance */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Balance:</span>
              <button
                onClick={handleRefreshBalance}
                disabled={isRefreshing}
                className="text-blue-600 hover:text-blue-800 text-sm disabled:opacity-50"
              >
                {isRefreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
            <div className="flex items-center">
              <span className="text-lg font-bold text-gray-800">{balance}</span>
              <span className="ml-2 text-sm text-gray-600">ETH</span>
            </div>
          </div>
          
          {/* Network Info */}
          <div className="p-3 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-600">Network:</span>
            <div className="text-sm text-gray-800 mt-1">
              Ethereum Mainnet
            </div>
          </div>
        </div>
        
        {/* Disconnect Button */}
        <div className="mt-6">
          <button
            onClick={handleDisconnect}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Disconnect Wallet
          </button>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            Your wallet is securely connected to this application
          </p>
        </div>
      </div>
    </div>
  );
};

export default WalletAccountModal;
