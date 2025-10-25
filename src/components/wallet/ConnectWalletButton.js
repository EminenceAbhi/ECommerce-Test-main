import React, { useState } from 'react';
import { useWallet } from './WalletContext';
import WalletSelectionModal from './WalletSelectionModal';
import WalletAccountModal from './WalletAccountModal';

const ConnectWalletButton = () => {
  const { isConnected, account, formatAddress } = useWallet();
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);

  const handleConnectClick = () => {
    if (isConnected) {
      setShowAccountModal(true);
    } else {
      setShowWalletModal(true);
    }
  };

  const handleCloseWalletModal = () => {
    setShowWalletModal(false);
  };

  const handleCloseAccountModal = () => {
    setShowAccountModal(false);
  };

  return (
    <>
      <button
        onClick={handleConnectClick}
        className={`
          flex items-center px-4 py-2 rounded-lg font-medium transition-colors
          ${isConnected 
            ? 'bg-green-100 text-green-800 hover:bg-green-200 border border-green-300' 
            : 'bg-blue-600 text-white hover:bg-blue-700'
          }
        `}
        title={isConnected ? 'View wallet details' : 'Connect wallet'}
      >
        {isConnected ? (
          <>
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            <span className="text-sm">{formatAddress(account)}</span>
          </>
        ) : (
          <>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Connect Wallet
          </>
        )}
      </button>

      <WalletSelectionModal 
        isOpen={showWalletModal} 
        onClose={handleCloseWalletModal} 
      />
      
      <WalletAccountModal 
        isOpen={showAccountModal} 
        onClose={handleCloseAccountModal} 
      />
    </>
  );
};

export default ConnectWalletButton;
