import { FC, useState } from 'react';
import { useWallet } from '../context/WalletContext';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WalletModal: FC<WalletModalProps> = ({ isOpen, onClose }) => {
  const { connectWallet, account, error, resetError } = useWallet();
  const [connecting, setConnecting] = useState(false);

  if (!isOpen) return null;

  const handleConnect = async () => {
    setConnecting(true);
    resetError();
    await connectWallet();
    setConnecting(false);
  };

  const shortenAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4 text-center">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Connect Wallet</h2>
        {!account && !error && (
          <>
            <p className="mb-4 text-gray-600">Select a wallet:</p>
            <button 
              onClick={handleConnect} 
              disabled={connecting}
              className={`w-full py-2 px-4 rounded-md font-medium transition-all duration-300 mb-4 ${
                connecting 
                  ? 'bg-gray-300 text-gray-700 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:from-blue-700 hover:to-emerald-600 shadow-md hover:shadow-lg transform hover:scale-105'
              }`}
            >
              {connecting ? 'Connecting...' : 'MetaMask'}
            </button>
          </>
        )}
        {error && (
          <p className="text-red-500 mb-4">{error}</p>
        )}
        {account && (
          <p className="text-emerald-600 mb-4 font-medium">Connected: {shortenAddress(account)}</p>
        )}
        <button 
          onClick={onClose}
          className="text-blue-600 hover:text-blue-800 font-medium underline"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default WalletModal;