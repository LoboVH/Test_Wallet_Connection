import React, { useState } from 'react';
import { useWallet } from '../context/WalletContext';
import WalletModal from './WalletModal';
import { Wallet as WalletIcon } from 'lucide-react';

const ConnectWalletButton: React.FC = () => {
  const { isConnected, account } = useWallet();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const shortenAddress = (addr: string | null) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleClick = () => {
    if (!isConnected) {
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
          isConnected
            ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
            : 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:from-blue-700 hover:to-emerald-600 shadow-lg hover:shadow-xl transform hover:scale-105'
        }`}
      >
        <WalletIcon className="w-4 h-4" />
        <span className="hidden sm:block">
          {isConnected ? shortenAddress(account) : 'Connect Wallet'}
        </span>
      </button>
      <WalletModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default ConnectWalletButton;